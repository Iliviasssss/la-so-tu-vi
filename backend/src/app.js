// Các đường dẫn API. Tách khỏi server.js để bài kiểm tra chạy được mà không cần SQL Server.
import { timingSafeEqual } from 'node:crypto'
import express from 'express'
import { bankReady, createOrder, orderStatus, receivePayment } from './orders.js'
import { PLANS } from './plans.js'
import { checkPassword } from './password.js'
import { limiter } from './limit.js'
import { newToken, tokenHash } from './sessions.js'

const DAY = 24 * 60 * 60 * 1000

const sameText = (a, b) => {
  const [x, y] = [Buffer.from(String(a)), Buffer.from(String(b))]
  return x.length === y.length && timingSafeEqual(x, y)
}

export function createApp({ store, vip, origins = [], limit = limiter(), bank = {}, webhookKey = '', orderMinutes = 15, orderLimit = limiter({ max: 10 }) }) {
  const app = express()
  app.disable('x-powered-by')
  app.use(express.json({ limit: '2kb' }))

  // Chỉ cho các trang web đã khai báo gọi tới
  app.use((req, res, next) => {
    const origin = req.get('origin')
    if (origin && origins.includes(origin)) {
      res.set({ 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET, POST', Vary: 'Origin' })
    }
    if (req.method === 'OPTIONS') return res.sendStatus(204)
    next()
  })

  const bearer = (req) => /^Bearer ([0-9a-f]{64})$/.exec(req.get('authorization') || '')?.[1]

  app.get('/', (req, res) => res.type('text').send('Máy chủ Lá số Tử Vi đang chạy. Xem tình trạng tại /api/health'))

  app.get('/api/health', async (req, res) => {
    try {
      await store.ping()
      res.json({ ok: true, db: true })
    } catch {
      res.status(503).json({ ok: false, db: false })
    }
  })

  // Nhập mật khẩu VIP. Đúng thì trả về mã phiên để trình duyệt giữ.
  app.post('/api/vip/unlock', async (req, res) => {
    const who = req.ip
    const wait = limit.blocked(who)
    if (wait) return res.status(429).json({ error: 'too_many', retryAfter: wait })
    if (!checkPassword(req.body?.password, vip.salt, vip.hash)) {
      limit.fail(who)
      return res.status(401).json({ error: 'wrong_password' })
    }
    limit.reset(who)
    const token = newToken()
    const expiresAt = new Date(Date.now() + vip.days * DAY)
    await store.create(tokenHash(token), expiresAt, req.get('user-agent'))
    res.json({ token, expiresAt })
  })

  // Trình duyệt hỏi mã phiên còn hiệu lực không
  app.get('/api/vip/me', async (req, res) => {
    const token = bearer(req)
    const row = token && await store.find(tokenHash(token))
    if (!row) return res.status(401).json({ vip: false })
    res.json({ vip: true, expiresAt: row.expiresAt })
  })

  // Khóa VIP lại trên máy này
  app.post('/api/vip/lock', async (req, res) => {
    const token = bearer(req)
    if (token) await store.remove(tokenHash(token))
    res.json({ ok: true })
  })

  // Toàn bộ dữ liệu nội dung của trang, đọc từ SQL Server mỗi lần trang mở
  app.get('/api/noi-dung', async (req, res) => {
    const data = await store.content()
    if (!data) return res.status(503).json({ error: 'no_content' })
    res.set('Cache-Control', 'no-store').json(data)
  })

  // Các gói VIP và tài khoản nhận tiền đã khai báo chưa
  app.get('/api/plans', (req, res) => {
    res.json({ ready: bankReady(bank), minutes: orderMinutes, plans: PLANS.map(({ key, name, amount, days }) => ({ key, name, amount, days })) })
  })

  // Tạo đơn nạp VIP và mã QR chuyển khoản
  app.post('/api/orders', async (req, res) => {
    const who = req.ip
    const wait = orderLimit.blocked(who)
    if (wait) return res.status(429).json({ error: 'too_many', retryAfter: wait })
    const r = await createOrder(store, { planKey: req.body?.plan, bank, minutes: orderMinutes })
    if (r.error === 'bad_plan') return res.status(400).json(r)
    if (r.error === 'no_bank') return res.status(503).json(r)
    orderLimit.fail(who)
    res.status(201).json(r)
  })

  // Trình duyệt hỏi đơn đã nhận tiền chưa, kèm mã phiên nhận lúc tạo đơn
  app.get('/api/orders/:code', async (req, res) => {
    const r = await orderStatus(store, String(req.params.code).toUpperCase(), bearer(req))
    if (!r) return res.status(404).json({ error: 'not_found' })
    res.json(r)
  })

  // Dịch vụ báo tiền vào (theo mẫu của SePay) gọi tới mỗi khi tài khoản có giao dịch
  app.post('/api/payments/webhook', async (req, res) => {
    const key = /^Apikey (.+)$/i.exec(req.get('authorization') || '')?.[1]
    if (!webhookKey || !key || !sameText(key, webhookKey)) return res.status(401).json({ success: false })
    const t = req.body || {}
    const amount = Number(t.transferAmount)
    if (t.transferType !== 'in' || !Number.isInteger(amount) || amount <= 0 || t.id == null) return res.json({ success: true, result: 'ignored' })
    const r = await receivePayment(store, { ref: `sepay-${t.id}`, amount, content: `${t.code || ''} ${t.content || ''}` })
    res.json({ success: true, ...r })
  })

  app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }))
  // Lỗi không lường trước: ghi lại trên máy chủ, không lộ chi tiết ra ngoài
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') return res.status(400).json({ error: 'bad_request' })
    console.error(err)
    res.status(500).json({ error: 'server_error' })
  })
  return app
}

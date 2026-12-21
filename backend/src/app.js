// Các đường dẫn API. Tách khỏi server.js để bài kiểm tra chạy được mà không cần SQL Server.
import express from 'express'
import { checkPassword } from './password.js'
import { limiter } from './limit.js'
import { newToken, tokenHash } from './sessions.js'

const DAY = 24 * 60 * 60 * 1000

export function createApp({ store, vip, origins = [], limit = limiter() }) {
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

  app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }))
  // Lỗi không lường trước: ghi lại trên máy chủ, không lộ chi tiết ra ngoài
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') return res.status(400).json({ error: 'bad_request' })
    console.error(err)
    res.status(500).json({ error: 'server_error' })
  })
  return app
}

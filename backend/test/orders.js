import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createApp } from '../src/app.js'
import { limiter } from '../src/limit.js'
import { findCode, receivePayment } from '../src/orders.js'
import { memoryStore } from '../src/sessions.js'
import { crc16, vietQrPayload } from '../src/vietqr.js'

const bank = { bin: '970436', account: '0123456789', owner: 'NGUYEN VAN A', name: 'Vietcombank' }
const KEY = 'khoa-bi-mat-thu'
const store = memoryStore()
let server, base
const call = (path, { body, token, auth } = {}) => fetch(base + path, {
  method: body ? 'POST' : 'GET',
  headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...(auth && { Authorization: auth }) },
  body: body && JSON.stringify(body),
})
const hook = (t, auth = `Apikey ${KEY}`) => call('/api/payments/webhook', { body: { transferType: 'in', ...t }, auth })

before(async () => {
  server = createApp({ store, vip: { salt: 's', hash: '', days: 30 }, bank, webhookKey: KEY, orderMinutes: 15, orderLimit: limiter({ max: 50 }) }).listen(0)
  await new Promise((r) => server.once('listening', r))
  base = `http://127.0.0.1:${server.address().port}`
})
after(() => server.close())

test('mã QR đúng chuẩn VietQR', () => {
  assert.equal(crc16('123456789'), '29B1')
  const p = vietQrPayload({ bin: '970436', account: '0123456789', amount: 49000, content: 'TUVIABC234' })
  assert.match(p, /^000201010212/)
  assert.ok(p.includes('0006970436011001234567890208QRIBFTTA'))
  assert.ok(p.includes('540549000') && p.includes('0810TUVIABC234'))
  assert.equal(p.slice(-4), crc16(p.slice(0, -4)))
})

test('tìm mã đơn trong nội dung chuyển khoản', () => {
  assert.equal(findCode('MBVCB.123. TUVI8K2PQ7 . CT tu 0123'), 'TUVI8K2PQ7')
  assert.equal(findCode('tuvi8k2pq7'), 'TUVI8K2PQ7')
  assert.equal(findCode('chuyen tien an trua'), null)
})

test('tạo đơn, chuyển khoản, VIP tự mở', async () => {
  const plans = await (await call('/api/plans')).json()
  assert.equal(plans.ready, true)
  assert.ok(plans.plans.length >= 1)

  const res = await call('/api/orders', { body: { plan: 'thang' } })
  assert.equal(res.status, 201)
  const o = await res.json()
  assert.match(o.code, /^TUVI[A-Z2-9]{6}$/)
  assert.match(o.qr, /^<svg/)
  assert.equal(o.amount, plans.plans.find((p) => p.key === 'thang').amount)

  // Chưa trả tiền: còn chờ, VIP chưa mở; người không giữ mã phiên không xem được đơn
  assert.equal((await (await call(`/api/orders/${o.code}`, { token: o.token })).json()).status, 'pending')
  assert.equal((await call(`/api/orders/${o.code}`)).status, 404)
  assert.equal((await call('/api/vip/me', { token: o.token })).status, 401)

  // Sai khóa bí mật thì không nhận
  assert.equal((await hook({ id: 1, transferAmount: o.amount, content: o.code }, 'Apikey sai')).status, 401)
  // Thiếu tiền thì chưa mở
  assert.equal((await (await hook({ id: 2, transferAmount: o.amount - 1000, content: `CK ${o.code}` })).json()).result, 'too_little')
  // Đủ tiền thì mở, báo trùng thì bỏ qua
  assert.equal((await (await hook({ id: 3, transferAmount: o.amount, content: `MBVCB ${o.code} chuyen tien` })).json()).result, 'paid')
  assert.equal((await (await hook({ id: 3, transferAmount: o.amount, content: o.code })).json()).result, 'duplicate')
  assert.equal((await (await hook({ id: 4, transferAmount: o.amount, content: o.code })).json()).result, 'already_paid')

  assert.equal((await (await call(`/api/orders/${o.code}`, { token: o.token })).json()).status, 'paid')
  const me = await (await call('/api/vip/me', { token: o.token })).json()
  assert.equal(me.vip, true)
  assert.ok(new Date(me.expiresAt) > new Date(Date.now() + 29 * 86400000))
})

test('gói lạ, tiền ra và chưa khai báo ngân hàng', async () => {
  assert.equal((await call('/api/orders', { body: { plan: 'khong-co' } })).status, 400)
  assert.equal((await (await hook({ id: 9, transferType: 'out', transferAmount: 5000, content: 'x' })).json()).result, 'ignored')
  assert.equal((await (await hook({ id: 10, transferAmount: 5000, content: 'khong co ma' })).json()).result, 'no_order')
  const r = await receivePayment(store, { ref: 'tay-1', amount: 1, content: 'TUVIZZZZZZ' })
  assert.equal(r.result, 'no_order')

  const bare = createApp({ store: memoryStore(), vip: {}, bank: {} }).listen(0)
  await new Promise((r) => bare.once('listening', r))
  const url = `http://127.0.0.1:${bare.address().port}`
  assert.equal((await (await fetch(url + '/api/plans')).json()).ready, false)
  assert.equal((await fetch(url + '/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"plan":"thang"}' })).status, 503)
  // Chưa đặt khóa bí mật thì đường báo tiền tắt
  assert.equal((await fetch(url + '/api/payments/webhook', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Apikey ' }, body: '{}' })).status, 401)
  bare.close()
})

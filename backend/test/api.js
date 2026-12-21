import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createApp } from '../src/app.js'
import { limiter } from '../src/limit.js'
import { checkPassword, hashPassword } from '../src/password.js'
import { memoryStore } from '../src/sessions.js'
import { hashPassword as browserHash } from '../../src/lib/vip.js'

const salt = 'muoi-thu'
const vip = { salt, hash: hashPassword('Mật Khẩu Thử', salt), days: 30 }
const store = memoryStore()
let server, base
const call = (path, { body, token, method = body ? 'POST' : 'GET' } = {}) => fetch(base + path, {
  method,
  headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
  body: body && JSON.stringify(body),
})

before(async () => {
  server = createApp({ store, vip, origins: ['http://localhost:5183'], limit: limiter({ max: 3 }) }).listen(0)
  await new Promise((r) => server.once('listening', r))
  base = `http://127.0.0.1:${server.address().port}`
})
after(() => server.close())

test('mã băm giống hệt bản trên trình duyệt', async () => {
  assert.equal(hashPassword(' mật khẩu thử ', salt), await browserHash('Mật Khẩu Thử', salt))
  assert.equal(checkPassword('', salt, vip.hash), false)
  assert.equal(checkPassword({}, salt, vip.hash), false)
  assert.equal(checkPassword('mật khẩu thử', '', ''), false)
})

test('máy chủ báo tình trạng', async () => {
  assert.deepEqual(await (await call('/api/health')).json(), { ok: true, db: true })
})

test('mở khóa, kiểm tra rồi khóa lại', async () => {
  const wrong = await call('/api/vip/unlock', { body: { password: 'sai' } })
  assert.equal(wrong.status, 401)
  const ok = await call('/api/vip/unlock', { body: { password: 'mật khẩu thử' } })
  assert.equal(ok.status, 200)
  const { token, expiresAt } = await ok.json()
  assert.match(token, /^[0-9a-f]{64}$/)
  assert.ok(new Date(expiresAt) > new Date(Date.now() + 29 * 86400000))
  // Cơ sở dữ liệu không giữ mã gốc
  assert.equal([...store.rows.keys()].includes(token), false)

  assert.equal((await (await call('/api/vip/me', { token })).json()).vip, true)
  assert.equal((await call('/api/vip/me')).status, 401)
  assert.equal((await call('/api/vip/me', { token: 'a'.repeat(64) })).status, 401)

  await call('/api/vip/lock', { body: {}, token })
  assert.equal((await call('/api/vip/me', { token })).status, 401)
})

test('đoán sai nhiều lần thì bị chặn một lúc', async () => {
  for (let i = 0; i < 3; i++) assert.equal((await call('/api/vip/unlock', { body: { password: 'x' + i } })).status, 401)
  const res = await call('/api/vip/unlock', { body: { password: 'mật khẩu thử' } })
  assert.equal(res.status, 429)
  assert.ok((await res.json()).retryAfter > 0)
})

test('chỉ trang đã khai báo được gọi, dữ liệu lạ bị từ chối', async () => {
  const good = await fetch(base + '/api/health', { headers: { Origin: 'http://localhost:5183' } })
  assert.equal(good.headers.get('access-control-allow-origin'), 'http://localhost:5183')
  const bad = await fetch(base + '/api/health', { headers: { Origin: 'https://la.example' } })
  assert.equal(bad.headers.get('access-control-allow-origin'), null)
  const junk = await fetch(base + '/api/vip/unlock', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{oops' })
  assert.equal(junk.status, 400)
  assert.equal((await call('/api/khong-co')).status, 404)
})

test('trả dữ liệu nội dung, chưa nạp thì báo 503', async () => {
  assert.equal((await call('/api/noi-dung')).status, 503)
  store.content = async () => ({ tables: { Sao: [{ Ten: 'Tử Vi' }] }, groups: [], loiGiai: [] })
  const res = await call('/api/noi-dung')
  assert.equal(res.status, 200)
  assert.equal((await res.json()).tables.Sao[0].Ten, 'Tử Vi')
  store.content = async () => null
})

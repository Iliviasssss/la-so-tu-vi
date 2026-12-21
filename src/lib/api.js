// Gọi backend. Không khai báo VITE_API_URL thì trang chạy một mình, không có backend.
export const API = import.meta.env.VITE_API_URL || ''

const TOKEN = 'tuvi-vip-token'
export const savedToken = () => { try { return localStorage.getItem(TOKEN) || '' } catch { return '' } }
export const saveToken = (t) => { try { t ? localStorage.setItem(TOKEN, t) : localStorage.removeItem(TOKEN) } catch { /* trình duyệt chặn lưu */ } }

async function call(path, { body, token } = {}) {
  const res = await fetch(API + path, {
    method: body ? 'POST' : 'GET',
    headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  return { status: res.status, data }
}

// Kết quả: { ok: true } hoặc { error: 'wrong' | 'wait' | 'offline', minutes }
export async function unlockVip(password) {
  try {
    const { status, data } = await call('/vip/unlock', { body: { password } })
    if (status === 200 && data.token) { saveToken(data.token); return { ok: true } }
    if (status === 429) return { error: 'wait', minutes: Math.ceil((data.retryAfter || 600) / 60) }
    if (status === 401) return { error: 'wrong' }
    return { error: 'offline' }
  } catch {
    return { error: 'offline' }
  }
}

// true: còn VIP, false: hết hạn hoặc đã khóa, null: chưa hỏi được máy chủ
export async function checkVip() {
  const token = savedToken()
  if (!token) return false
  try {
    const { status } = await call('/vip/me', { token })
    if (status === 200) return true
    if (status === 401) { saveToken(''); return false }
    return null
  } catch {
    return null
  }
}

export async function lockVip() {
  const token = savedToken()
  saveToken('')
  if (token) await call('/vip/lock', { body: {}, token }).catch(() => {})
}

// Nạp VIP bằng mã QR
export async function getPlans() {
  try {
    const { status, data } = await call('/plans')
    return status === 200 ? data : null
  } catch {
    return null
  }
}
export async function createOrder(plan) {
  try {
    const { status, data } = await call('/orders', { body: { plan } })
    if (status === 201) return data
    if (status === 429) return { error: 'wait', minutes: Math.ceil((data.retryAfter || 600) / 60) }
    return { error: status === 503 ? 'no_bank' : 'offline' }
  } catch {
    return { error: 'offline' }
  }
}
// 'pending' | 'paid' | 'expired', hoặc null khi chưa hỏi được
export async function orderStatus(code, token) {
  try {
    const { status, data } = await call(`/orders/${encodeURIComponent(code)}`, { token })
    return status === 200 ? data.status : null
  } catch {
    return null
  }
}

// Đơn đang chờ tiền, giữ lại để đóng hộp rồi mở lại vẫn thấy mã QR cũ
const ORDER = 'tuvi-don'
export const savedOrder = () => {
  try {
    const o = JSON.parse(localStorage.getItem(ORDER) || 'null')
    return o && Date.now() - new Date(o.expiresAt) < 24 * 60 * 60 * 1000 ? o : null
  } catch {
    return null
  }
}
export const saveOrder = (o) => { try { o ? localStorage.setItem(ORDER, JSON.stringify(o)) : localStorage.removeItem(ORDER) } catch { /* trình duyệt chặn lưu */ } }

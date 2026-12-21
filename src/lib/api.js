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

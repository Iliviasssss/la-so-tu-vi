// Khóa VIP bản thử: kiểm tra mật khẩu ngay trên trình duyệt.
// Người rành kỹ thuật vẫn vượt qua được. Khi nhận tiền thật phải kiểm tra trên máy chủ.
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')

export async function hashPassword(pass, salt) {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode(pass.normalize('NFC').trim().toLowerCase()), 'PBKDF2', false, ['deriveBits'])
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 200000 }, key, 256))
}

const STORE = 'tuvi-vip'
// Lưu mã băm, nên đổi mật khẩu thì máy đã mở trước đó bị khóa lại
export const isUnlocked = (key) => { try { return localStorage.getItem(STORE) === key } catch { return false } }
export const remember = (key) => { try { key ? localStorage.setItem(STORE, key) : localStorage.removeItem(STORE) } catch { /* trình duyệt chặn lưu thì chỉ mở trong lần xem này */ } }

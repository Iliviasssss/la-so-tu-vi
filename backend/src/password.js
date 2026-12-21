// Băm mật khẩu giống hệt bản trên trình duyệt (src/lib/vip.js của frontend),
// nên mã băm cũ trong src/data/vipKey.js dùng lại được.
import { pbkdf2Sync, randomBytes, timingSafeEqual } from 'node:crypto'

export const hashPassword = (pass, salt) =>
  pbkdf2Sync(String(pass).normalize('NFC').trim().toLowerCase(), salt, 200000, 32, 'sha256').toString('hex')

export const newSalt = () => randomBytes(16).toString('hex')

export function checkPassword(pass, salt, hash) {
  if (!salt || !hash || typeof pass !== 'string' || !pass.trim() || pass.length > 200) return false
  const a = Buffer.from(hashPassword(pass, salt), 'hex')
  const b = Buffer.from(hash, 'hex')
  return a.length === b.length && timingSafeEqual(a, b)
}

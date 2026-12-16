import { HOURS } from './canchi.js'
import { isValidSolar } from './lunar.js'

// Tên được mã hóa thành chữ không dấu để ứng dụng chat không làm hỏng khi gửi link
const encodeName = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
function decodeName(s) {
  try {
    const raw = atob(s.replace(/-/g, '+').replace(/_/g, '/'))
    return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(raw, (c) => c.charCodeAt(0)))
  } catch {
    return ''
  }
}
export const cleanName = (s) => s.normalize('NFC').trim().slice(0, 60)

// Dữ liệu lá số nằm sau dấu # nên không gửi lên máy chủ khi mở link
export function parseHash(hash) {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?')
  const q = new URLSearchParams(query)
  const [year, month, day] = (q.get('ngay') || '').split('-').map(Number)
  const calendar = q.get('lich') === 'am' ? 'lunar' : 'solar'
  const hour = Number(q.get('gio') ?? NaN)
  const okDate = year >= 1900 && year <= 2100 && (calendar === 'lunar' || isValidSolar(day, month, year))
  // "ten" là dạng link cũ, vẫn đọc được
  const name = cleanName(q.has('n') ? decodeName(q.get('n')) : q.get('ten') || '')
  const input = okDate && HOURS[hour]
    ? { name, gender: q.get('gt') === 'nu' ? 'nu' : 'nam', calendar, day, month, year, leap: q.get('nhuan') === '1', hour }
    : null
  return { page: path === 'lich' ? 'lich' : 'la-so', input, date: okDate ? { day, month, year } : null, hadQuery: !!query }
}

export function chartHash(i) {
  const q = new URLSearchParams()
  if (i.name) q.set('n', encodeName(i.name))
  q.set('gt', i.gender)
  q.set('ngay', `${i.year}-${i.month}-${i.day}`)
  q.set('gio', i.hour)
  if (i.calendar === 'lunar') q.set('lich', 'am')
  if (i.leap) q.set('nhuan', '1')
  return `#/la-so?${q}`
}

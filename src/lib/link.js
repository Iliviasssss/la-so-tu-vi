import { HOURS } from './canchi.js'
import { isValidSolar, lunarToSolar } from './lunar.js'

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

// Đọc một người từ link, p là tiền tố khi link chứa hai người
function readPerson(q, p = '') {
  const get = (k) => q.get(p + k)
  const [year, month, day] = (get('ngay') || '').split('-').map(Number)
  const calendar = get('lich') === 'am' ? 'lunar' : 'solar'
  // "x" là không rõ giờ sinh, chỉ dùng khi xem hợp tuổi
  const hour = p && get('gio') === 'x' ? -1 : Number(get('gio') ?? NaN)
  const okDate = year >= 1900 && year <= 2100 && (calendar === 'lunar' ? lunarToSolar(day, month, year, get('nhuan') === '1') !== null : isValidSolar(day, month, year))
  // "ten" là dạng link cũ, vẫn đọc được
  const name = cleanName(q.has(p + 'n') ? decodeName(get('n')) : get('ten') || '')
  const input = okDate && (hour === -1 || HOURS[hour])
    ? { name, gender: get('gt') === 'nu' ? 'nu' : 'nam', calendar, day, month, year, leap: get('nhuan') === '1', hour }
    : null
  return { input, date: okDate ? { day, month, year } : null }
}

function writePerson(q, i, p = '') {
  if (i.name) q.set(p + 'n', encodeName(i.name))
  q.set(p + 'gt', i.gender)
  q.set(p + 'ngay', `${i.year}-${i.month}-${i.day}`)
  q.set(p + 'gio', i.hour === -1 ? 'x' : i.hour)
  if (i.calendar === 'lunar') q.set(p + 'lich', 'am')
  if (i.leap) q.set(p + 'nhuan', '1')
}

// Dữ liệu lá số nằm sau dấu # nên không gửi lên máy chủ khi mở link
export function parseHash(hash) {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?')
  const q = new URLSearchParams(query)
  if (path === 'hop-tuoi') {
    const kind = ['doi', 'viec', 'nha'].includes(q.get('kieu')) ? q.get('kieu') : 'doi'
    return { page: 'hop-tuoi', a: readPerson(q, 'a_').input, b: readPerson(q, 'b_').input, kind }
  }
  return { page: path === 'lich' ? 'lich' : 'la-so', ...readPerson(q), hadQuery: !!query }
}

export function chartHash(i) {
  const q = new URLSearchParams()
  writePerson(q, i)
  return `#/la-so?${q}`
}

export function matchHash(a, b, kind) {
  const q = new URLSearchParams({ kieu: kind })
  writePerson(q, a, 'a_')
  writePerson(q, b, 'b_')
  return `#/hop-tuoi?${q}`
}

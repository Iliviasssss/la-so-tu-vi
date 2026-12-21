import { sunLongitude } from './lunar.js'

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
export const CHI_HANH = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy']

export const mod = (n, m) => ((n % m) + m) % m

export const NAP_AM = [
  'Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa',
  'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc', 'Tuyền Trung Thủy', 'Ốc Thượng Thổ',
  'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc',
  'Bích Thượng Thổ', 'Kim Bạch Kim', 'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Trạch Thổ', 'Thoa Xuyến Kim',
  'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy',
]

export const cycleIndex = (can, chi) => mod(6 * can - 5 * chi, 60)
export const napAm = (can, chi) => NAP_AM[cycleIndex(can, chi) >> 1]
export const hanhOf = (nap) => nap.split(' ').pop()

const pack = (can, chi) => ({ can, chi, name: `${CAN[can]} ${CHI[chi]}` })
export const yearCC = (y) => pack(mod(y + 6, 10), mod(y + 8, 12))
export const monthCC = (m, y) => pack(mod(y * 12 + m + 3, 10), mod(m + 1, 12))
export const dayCC = (jd) => pack(mod(jd + 9, 10), mod(jd + 1, 12))
export const hourCC = (dayCan, chi) => pack(mod(dayCan * 2 + chi, 10), chi)

const HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy']
// Quan hệ của a đối với b
export function relation(a, b) {
  switch (mod(HANH.indexOf(b) - HANH.indexOf(a), 5)) {
    case 0: return 'same'
    case 1: return 'generates' // a sinh b
    case 2: return 'controls' // a khắc b
    case 3: return 'controlled' // b khắc a
    default: return 'generated' // b sinh a
  }
}

// 13 lựa chọn giờ sinh. Giờ Tý khuya (23h) tính sang ngày hôm sau.
const p2 = (n) => String(n).padStart(2, '0')
export const HOURS = [
  { id: 0, chi: 0, label: 'Giờ Tý (00h - 01h)' },
  ...CHI.slice(1).map((c, i) => ({ id: i + 1, chi: i + 1, label: `Giờ ${c} (${p2(2 * i + 1)}h - ${p2(2 * i + 3)}h)` })),
  { id: 12, chi: 0, label: 'Giờ Tý khuya (23h - 24h, tính sang ngày sau)' },
]

export const TIET = [
  'Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng', 'Hạ chí', 'Tiểu thử', 'Đại thử',
  'Lập thu', 'Xử thử', 'Bạch lộ', 'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết',
  'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập',
]
// Tiết khí tính đến hết ngày (0h hôm sau), nên ngày chuyển tiết thuộc tiết mới
export const tietKhi = (jd) => TIET[Math.floor(sunLongitude(jd + 1) / 15)]
export const tietMonthChi = (jd) => mod(Math.floor((sunLongitude(jd + 1) + 45) / 30) + 2, 12)

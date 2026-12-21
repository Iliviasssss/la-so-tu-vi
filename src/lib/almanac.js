import { CAN, CHI, dayCC, hourCC, mod, monthCC, napAm, tietKhi, tietMonthChi, yearCC } from './canchi.js'
import { jdFromDate, jdToDate, solarToLunar } from './lunar.js'

export const THAN = [
  ['Thanh Long', 1], ['Minh Đường', 1], ['Thiên Hình', 0], ['Chu Tước', 0], ['Kim Quỹ', 1], ['Bảo Quang', 1],
  ['Bạch Hổ', 0], ['Ngọc Đường', 1], ['Thiên Lao', 0], ['Huyền Vũ', 0], ['Tư Mệnh', 1], ['Câu Trần', 0],
]
// Thần trực ngày theo chi tháng, hoặc trực giờ theo chi ngày
const godOf = (baseChi, chi) => THAN[mod(chi - (mod(baseChi - 2, 12) % 6) * 2, 12)]

export const ACTIVITIES = ['Cưới hỏi', 'Khai trương', 'Động thổ', 'Nhập trạch', 'Xuất hành', 'Ký kết', 'Cầu tài', 'An táng', 'Chữa bệnh', 'Tế lễ']

// Thập nhị trực: [tên, việc nên, việc kiêng]
export const TRUC = [
  ['Kiến', ['Xuất hành', 'Tế lễ', 'Cầu tài'], ['Động thổ', 'An táng', 'Khai trương']],
  ['Trừ', ['Chữa bệnh', 'Tế lễ'], ['Cưới hỏi', 'Xuất hành', 'Ký kết']],
  ['Mãn', ['Tế lễ', 'Cầu tài', 'Khai trương'], ['An táng', 'Chữa bệnh', 'Động thổ']],
  ['Bình', ['Cưới hỏi', 'Nhập trạch', 'Ký kết'], ['Chữa bệnh']],
  ['Định', ['Cưới hỏi', 'Động thổ', 'Ký kết', 'Nhập trạch'], ['Xuất hành', 'Chữa bệnh']],
  ['Chấp', ['Động thổ', 'Tế lễ'], ['Xuất hành', 'Nhập trạch', 'Khai trương']],
  ['Phá', ['Chữa bệnh'], ['Cưới hỏi', 'Khai trương', 'Động thổ', 'Ký kết', 'Nhập trạch']],
  ['Nguy', ['Tế lễ'], ['Xuất hành', 'Khai trương', 'Động thổ']],
  ['Thành', ['Cưới hỏi', 'Khai trương', 'Nhập trạch', 'Xuất hành', 'Ký kết', 'Động thổ'], ['An táng']],
  ['Thu', ['Cầu tài', 'Ký kết'], ['An táng', 'Xuất hành', 'Chữa bệnh']],
  ['Khai', ['Khai trương', 'Cưới hỏi', 'Xuất hành', 'Nhập trạch', 'Cầu tài'], ['An táng', 'Động thổ']],
  ['Bế', ['An táng'], ['Khai trương', 'Xuất hành', 'Chữa bệnh', 'Cưới hỏi']],
]

export const TU = ['Giác', 'Cang', 'Đê', 'Phòng', 'Tâm', 'Vĩ', 'Cơ', 'Đẩu', 'Ngưu', 'Nữ', 'Hư', 'Nguy', 'Thất', 'Bích', 'Khuê', 'Lâu', 'Vị', 'Mão', 'Tất', 'Chủy', 'Sâm', 'Tỉnh', 'Quỷ', 'Liễu', 'Tinh', 'Trương', 'Dực', 'Chẩn']

export const HY_THAN = ['Đông Bắc', 'Tây Bắc', 'Tây Nam', 'Nam', 'Đông Nam']
export const TAI_THAN = ['Đông Nam', 'Đông Nam', 'Đông', 'Đông', 'Bắc', 'Nam', 'Tây Nam', 'Tây Nam', 'Tây', 'Tây Bắc']

export const DUONG_CONG = ['13/1', '11/2', '9/3', '7/4', '5/5', '3/6', '1/7', '29/7', '27/8', '25/9', '23/10', '21/11', '19/12']
export const LE_AM = { '1/1': 'Tết Nguyên đán', '2/1': 'Mùng 2 Tết', '3/1': 'Mùng 3 Tết', '15/1': 'Rằm tháng Giêng', '3/3': 'Tết Hàn thực', '10/3': 'Giỗ Tổ Hùng Vương', '15/4': 'Lễ Phật đản', '5/5': 'Tết Đoan ngọ', '7/7': 'Thất tịch', '15/7': 'Vu lan', '15/8': 'Tết Trung thu', '9/9': 'Tết Trùng cửu', '23/12': 'Ông Công ông Táo' }
export const LE_DUONG = { '1/1': 'Tết Dương lịch', '14/2': 'Lễ tình nhân', '8/3': 'Quốc tế Phụ nữ', '30/4': 'Ngày Giải phóng miền Nam', '1/5': 'Quốc tế Lao động', '1/6': 'Quốc tế Thiếu nhi', '2/9': 'Quốc khánh', '20/10': 'Phụ nữ Việt Nam', '20/11': 'Nhà giáo Việt Nam', '24/12': 'Đêm Giáng sinh', '25/12': 'Giáng sinh' }

export const WEEKDAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật']

const isTet = (jd) => {
  const d = jdToDate(jd)
  const l = solarToLunar(d.day, d.month, d.year)
  return l.day === 1 && l.month === 1
}
const p2 = (n) => String(n).padStart(2, '0')

export function dayInfo(day, month, year) {
  const lunar = solarToLunar(day, month, year)
  const { jd } = lunar
  const cc = dayCC(jd)
  const mcc = monthCC(lunar.month, lunar.year)
  const [god, good] = godOf(mcc.chi, cc.chi)
  const [truc, nen, ky] = TRUC[mod(cc.chi - tietMonthChi(jd), 12)]
  const lk = `${lunar.day}/${lunar.month}`

  const warnings = []
  if ([3, 7, 13, 18, 22, 27].includes(lunar.day)) warnings.push('Tam nương')
  if ([5, 14, 23].includes(lunar.day)) warnings.push('Nguyệt kỵ')
  if (!lunar.leap && DUONG_CONG.includes(lk)) warnings.push('Dương công kỵ nhật')

  const holidays = [LE_DUONG[`${day}/${month}`], !lunar.leap && LE_AM[lk], isTet(jd + 1) && 'Giao thừa'].filter(Boolean)
  const xungChi = mod(cc.chi + 6, 12)

  return {
    day, month, year, jd, lunar, weekday: mod(jd, 7), cc, monthCC: mcc, yearCC: yearCC(lunar.year),
    napAm: napAm(cc.can, cc.chi), god, good: !!good, truc, nen, ky, warnings, holidays,
    tu: TU[mod(jd + 11, 28)], tietKhi: tietKhi(jd),
    hyThan: HY_THAN[cc.can % 5], taiThan: TAI_THAN[cc.can],
    xungChi, xung: [4, 6].map((o) => `${CAN[mod(cc.can + o, 10)]} ${CHI[xungChi]}`),
    hours: CHI.map((_, i) => {
      const [g, ok] = godOf(cc.chi, i)
      return { chi: i, name: hourCC(cc.can, i).name, god: g, good: !!ok, range: i === 0 ? '23h - 01h' : `${p2(2 * i - 1)}h - ${p2(2 * i + 1)}h` }
    }),
  }
}

// Ngày hợp một việc: hoàng đạo, trực cho phép, không phạm ngày kỵ
export const suits = (info, activity) => info.good && info.nen.includes(activity) && info.warnings.length === 0

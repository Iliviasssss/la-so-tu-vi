import { CAN, CHI, CHI_HANH, HOURS, cycleIndex, dayCC, hanhOf, hourCC, mod, monthCC, napAm, relation, yearCC } from './canchi.js'
import { jdFromDate, jdToDate, lunarToSolar, solarToLunar } from './lunar.js'
import { BRIGHT, HOA_NAMES, TU_HOA, starInfo } from '../data/stars.js'

export const PALACES = [
  'Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc',
  'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ',
]
export const SHORT = ['Mệnh', 'Phụ', 'Phúc', 'Điền', 'Quan', 'Nô', 'Di', 'Tật', 'Tài', 'Tử', 'Phối', 'Huynh']
const CUC = { Thủy: [2, 'Thủy nhị cục'], Mộc: [3, 'Mộc tam cục'], Kim: [4, 'Kim tứ cục'], Thổ: [5, 'Thổ ngũ cục'], Hỏa: [6, 'Hỏa lục cục'] }

// Nhóm tam hợp theo chi năm: 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
const trine = (chi) => chi % 4
const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]
const MA = [2, 11, 8, 5]
const BAC_SI = ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ']
const THAI_TUE = ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù']
const TRANG_SINH = ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng']
const MENH_CHU = ['Tham Lang', 'Cự Môn', 'Lộc Tồn', 'Văn Khúc', 'Liêm Trinh', 'Vũ Khúc', 'Phá Quân', 'Vũ Khúc', 'Liêm Trinh', 'Văn Khúc', 'Lộc Tồn', 'Cự Môn']
const THAN_CHU = ['Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ', 'Hỏa Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ']

const KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3]
const VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5]
const DAO_HOA = [9, 6, 3, 0]
const KIEP_SAT = [5, 2, 11, 8]

// Cân lượng (xương) theo Viên Thiên Cang, đơn vị chỉ
const CAN_NAM = [
  12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 7, 9, 12, 10, 7,
  15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 6,
]
const CAN_THANG = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5]
const CAN_NGAY = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6]
const CAN_GIO = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6]

// Chuẩn hóa dữ liệu nhập thành ngày dương và ngày âm dùng để an sao
export function resolveBirth({ calendar, day, month, year, leap, hour }) {
  const solar = calendar === 'lunar' ? lunarToSolar(day, month, year, !!leap) : { day, month, year }
  if (!solar) return null
  let jd = jdFromDate(solar.day, solar.month, solar.year)
  if (hour === 12) jd += 1
  const s = jdToDate(jd)
  return { solar, lunar: solarToLunar(s.day, s.month, s.year), jd }
}

export function buildChart(input) {
  const birth = resolveBirth(input)
  if (!birth) return null
  const { lunar, jd } = birth
  const h = HOURS[input.hour].chi
  const d = lunar.day
  // Tháng nhuận: nửa đầu thuộc tháng đó, từ ngày 16 tính sang tháng sau
  const m = lunar.leap && d > 15 ? (lunar.month % 12) + 1 : lunar.month
  const year = yearCC(lunar.year)
  const { can: c, chi: y } = year
  const male = input.gender === 'nam'
  const yang = c % 2 === 0
  const dir = yang === male ? 1 : -1

  const menh = mod(2 + m - 1 - h, 12)
  const than = mod(2 + m - 1 + h, 12)
  const canDan = mod((c % 5) * 2 + 2, 10)
  const palaceCan = (i) => mod(canDan + mod(i - 2, 12), 10)

  const cucNap = napAm(palaceCan(menh), menh)
  const [cuc, cucName] = CUC[hanhOf(cucNap)]

  const palaces = CHI.map((chi, i) => {
    const order = mod(i - menh, 12)
    const step = mod(dir * (i - menh), 12)
    return {
      index: i, chi, can: palaceCan(i), canChi: `${CAN[palaceCan(i)]} ${chi}`, hanh: CHI_HANH[i],
      order, name: PALACES[order], isThan: i === than,
      majors: [], minors: [], trangSinh: '', tuan: false, triet: false,
      ageFrom: cuc + step * 10, ageTo: cuc + step * 10 + 9,
    }
  })

  const where = {}
  const put = (name, pos) => {
    const i = mod(pos, 12)
    where[name] = i
    const info = starInfo(name)
    const star = { name, hanh: info.hanh, kind: info.kind, bright: (BRIGHT[name]?.[i] || '').trim(), hoa: [] }
    palaces[i][info.kind === 'chinh' ? 'majors' : 'minors'].push(star)
  }

  // 14 chính tinh
  const x = mod(-d, cuc)
  const tv = mod(2 + (d + x) / cuc - 1 + (x % 2 === 0 ? x : -x), 12)
  const tp = mod(4 - tv, 12)
  Object.entries({ 'Tử Vi': 0, 'Thiên Cơ': -1, 'Thái Dương': -3, 'Vũ Khúc': -4, 'Thiên Đồng': -5, 'Liêm Trinh': -8 }).forEach(([n, o]) => put(n, tv + o))
  Object.entries({ 'Thiên Phủ': 0, 'Thái Âm': 1, 'Tham Lang': 2, 'Cự Môn': 3, 'Thiên Tướng': 4, 'Thiên Lương': 5, 'Thất Sát': 6, 'Phá Quân': 10 }).forEach(([n, o]) => put(n, tp + o))

  // Theo can năm
  const loc = LOC_TON[c]
  put('Lộc Tồn', loc)
  put('Kình Dương', loc + 1)
  put('Đà La', loc - 1)
  put('Quốc Ấn', loc + 8)
  put('Đường Phù', loc + 5)
  put('Văn Tinh', loc + 3)
  put('Thiên Khôi', KHOI[c])
  put('Thiên Việt', VIET[c])
  put('Thiên Quan', [7, 4, 5, 2, 3, 9, 11, 9, 10, 6][c])
  put('Thiên Phúc', [9, 8, 0, 11, 3, 2, 6, 5, 6, 5][c])
  put('Lưu Hà', [9, 10, 7, 4, 5, 6, 8, 3, 11, 2][c])
  put('Thiên Trù', [5, 6, 0, 5, 6, 8, 2, 6, 9, 10][c])
  BAC_SI.forEach((n, i) => put(n, loc + dir * i))

  // Theo giờ, tháng, ngày
  const ta = 4 + m - 1
  const huu = 10 - (m - 1)
  const xuong = 10 - h
  const khuc = 4 + h
  put('Tả Phù', ta)
  put('Hữu Bật', huu)
  put('Văn Xương', xuong)
  put('Văn Khúc', khuc)
  put('Tam Thai', ta + d - 1)
  put('Bát Tọa', huu - (d - 1))
  put('Ân Quang', xuong + d - 2)
  put('Thiên Quý', khuc - d + 2)
  put('Địa Kiếp', 11 + h)
  put('Địa Không', 11 - h)
  put('Thai Phụ', khuc + 2)
  put('Phong Cáo', khuc - 2)
  put('Thiên Hình', 9 + m - 1)
  put('Thiên Riêu', 1 + m - 1)
  put('Thiên Y', 1 + m - 1)
  put('Thiên Giải', 8 + m - 1)
  put('Địa Giải', 7 + m - 1)

  // Theo chi năm
  const g = trine(y)
  THAI_TUE.forEach((n, i) => put(n, y + i))
  put('Thiên Không', y + 1)
  put('Hỏa Tinh', [2, 3, 1, 9][g] + dir * h)
  put('Linh Tinh', [10, 10, 3, 10][g] - dir * h)
  put('Thiên Mã', MA[g])
  put('Đào Hoa', DAO_HOA[g])
  put('Hoa Cái', [4, 1, 10, 7][g])
  put('Kiếp Sát', KIEP_SAT[g])
  put('Phá Toái', [5, 1, 9][y % 3])
  put('Long Trì', 4 + y)
  put('Phượng Các', 10 - y)
  put('Giải Thần', 10 - y)
  put('Thiên Khốc', 6 - y)
  put('Thiên Hư', 6 + y)
  put('Thiên Đức', 9 + y)
  put('Nguyệt Đức', 5 + y)
  put('Hồng Loan', 3 - y)
  put('Thiên Hỷ', 9 - y)
  const season = Math.floor(mod(y - 2, 12) / 3)
  put('Cô Thần', [5, 8, 11, 2][season])
  put('Quả Tú', [1, 4, 7, 10][season])
  put('Thiên Tài', menh + y)
  put('Thiên Thọ', than + y)
  put('Đẩu Quân', y - (m - 1) + h)

  // Cố định
  put('Thiên Thương', menh + 5)
  put('Thiên Sứ', menh + 7)
  put('Thiên La', 4)
  put('Địa Võng', 10)

  // Vòng Tràng Sinh
  const ts = { 2: 8, 3: 11, 4: 5, 5: 8, 6: 2 }[cuc]
  TRANG_SINH.forEach((n, i) => { palaces[mod(ts + dir * i, 12)].trangSinh = n })

  // Tuần, Triệt
  const tuan = mod(y - c + 10, 12)
  const triet = [8, 6, 4, 2, 0][c % 5]
  ;[tuan, tuan + 1].forEach((i) => { palaces[mod(i, 12)].tuan = true })
  ;[triet, triet + 1].forEach((i) => { palaces[mod(i, 12)].triet = true })

  // Tứ hóa năm sinh
  const hoa = TU_HOA[c].map((star, i) => {
    const p = palaces[where[star]]
    ;[...p.majors, ...p.minors].find((s) => s.name === star).hoa.push(HOA_NAMES[i])
    return { hoa: HOA_NAMES[i], star, palace: where[star] }
  })

  const napMenh = napAm(c, y)
  const day = dayCC(jd)
  return {
    canLuong: CAN_NAM[cycleIndex(c, y)] + CAN_THANG[lunar.month - 1] + CAN_NGAY[d - 1] + CAN_GIO[h],
    // Cung có can trùng can năm sinh, xét từ cung Tý
    laiNhan: palaces.find((p) => p.can === c).name,
    month: m, hourChi: h,
    input, birth, palaces, where, hoa, menh, than, dir, cuc, cucName, cucHanh: hanhOf(cucNap),
    napMenh, menhHanh: hanhOf(napMenh),
    amDuong: `${yang ? 'Dương' : 'Âm'} ${male ? 'Nam' : 'Nữ'}`,
    thuanLy: (menh % 2 === 0) === yang,
    menhCuc: relation(hanhOf(napMenh), hanhOf(cucNap)),
    menhChu: MENH_CHU[y], thanChu: THAN_CHU[y],
    pillars: { year, month: monthCC(lunar.month, lunar.year), day, hour: hourCC(day.can, h) },
  }
}

// Phi hóa: can của cung phát tứ hóa tới cung chứa sao tương ứng
export function flyingHoa(chart, index) {
  return TU_HOA[chart.palaces[index].can].map((star, i) => ({ hoa: HOA_NAMES[i], star, from: index, to: chart.where[star] }))
}

export const related = (i) => ({ tamHop: [mod(i + 4, 12), mod(i + 8, 12)], xung: mod(i + 6, 12), giap: [mod(i - 1, 12), mod(i + 1, 12)] })

// Lưu niên đại vận: năm đầu ở cung gốc, năm thứ hai ở cung xung chiếu, năm thứ ba lùi một cung,
// năm thứ tư trở lại cung xung chiếu rồi mỗi năm tiến một cung theo chiều đại vận
export function luuDaiVan(palace, k, dir) {
  if (k === 0) return palace
  return mod(palace + 6 + dir * (k === 1 ? 0 : k === 2 ? -1 : k - 3), 12)
}

// Đại vận, tiểu vận và các sao lưu của một năm âm lịch
export function yearLuck(chart, viewYear) {
  const cc = yearCC(viewYear)
  const y0 = chart.pillars.year.chi
  const start = [10, 7, 4, 1][trine(y0)]
  const male = chart.input.gender === 'nam'
  const age = viewYear - chart.birth.lunar.year + 1
  const loc = LOC_TON[cc.can]
  const at = (n) => mod(n, 12)
  const step = male ? 1 : -1
  const daiVan = chart.palaces.findIndex((p) => age >= p.ageFrom && age <= p.ageTo)
  const luuDai = daiVan < 0 ? -1 : luuDaiVan(daiVan, age - chart.palaces[daiVan].ageFrom, chart.dir)
  const tieuVan = at(start + step * (cc.chi - y0))
  // Tháng giêng: từ cung tiểu vận đếm nghịch đến tháng sinh, rồi đếm thuận đến giờ sinh
  const thangGieng = at(tieuVan - (chart.month - 1) + chart.hourChi)
  const g = trine(cc.chi)
  return {
    year: viewYear, cc, age, daiVan, tieuVan,
    // Với từng cung: tháng hạn, cung đại vận, cung lưu niên đại vận và chi năm tiểu vận đi qua
    cells: chart.palaces.map((p, i) => ({
      month: at(i - thangGieng) + 1,
      dv: daiVan < 0 ? '' : SHORT[at(i - daiVan)],
      ln: luuDai < 0 ? '' : SHORT[at(i - luuDai)],
      tieu: CHI[at(y0 + step * (i - start))],
    })),
    thaiTue: cc.chi,
    stars: {
      'L. Thái Tuế': cc.chi, 'L. Lộc Tồn': loc, 'L. Kình Dương': at(loc + 1), 'L. Đà La': at(loc - 1),
      'L. Văn Xương': at(loc + 3), 'L. Văn Khúc': at(11 - loc), 'L. Thiên Khôi': KHOI[cc.can], 'L. Thiên Việt': VIET[cc.can],
      'L. Hồng Loan': at(3 - cc.chi), 'L. Đào Hoa': DAO_HOA[g], 'L. Kiếp Sát': KIEP_SAT[g],
      'L. Thiên Mã': MA[g], 'L. Tang Môn': at(cc.chi + 2), 'L. Bạch Hổ': at(cc.chi + 8),
      'L. Thiên Khốc': at(6 - cc.chi), 'L. Thiên Hư': at(6 + cc.chi),
    },
    hoa: TU_HOA[cc.can].map((star, i) => ({ hoa: HOA_NAMES[i], star, palace: chart.where[star] })),
  }
}

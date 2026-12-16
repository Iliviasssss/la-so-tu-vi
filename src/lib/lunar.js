// Âm lịch Việt Nam (múi giờ +7), theo thuật toán thiên văn của Hồ Ngọc Đức.
const TZ = 7
const PI = Math.PI
const INT = Math.floor

export function jdFromDate(dd, mm, yy) {
  const a = INT((14 - mm) / 12)
  const y = yy + 4800 - a
  const m = mm + 12 * a - 3
  return dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045
}

export function jdToDate(jd) {
  const a = jd + 32044
  const b = INT((4 * a + 3) / 146097)
  const c = a - INT((b * 146097) / 4)
  const d = INT((4 * c + 3) / 1461)
  const e = c - INT((1461 * d) / 4)
  const m = INT((5 * e + 2) / 153)
  return {
    day: e - INT((153 * m + 2) / 5) + 1,
    month: m + 3 - 12 * INT(m / 10),
    year: b * 100 + d - 4800 + INT(m / 10),
  }
}

// Thời điểm sóc thứ k tính từ 1/1/1900
function newMoon(k) {
  const T = k / 1236.85
  const T2 = T * T
  const T3 = T2 * T
  const dr = PI / 180
  let jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3
  jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr)
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M)
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr)
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr)
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr))
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M))
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr))
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M))
  const deltat =
    T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2
  return jd1 + C1 - deltat
}

const newMoonDay = (k) => INT(newMoon(k) + 0.5 + TZ / 24)

// Kinh độ mặt trời (độ) lúc 0h giờ Việt Nam của ngày Julius jdn
export function sunLongitude(jdn) {
  const T = (jdn - 2451545.5 - TZ / 24) / 36525
  const T2 = T * T
  const dr = PI / 180
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M)
  DL += (0.019993 - 0.000101 * T) * Math.sin(2 * dr * M) + 0.00029 * Math.sin(3 * dr * M)
  // hiệu chỉnh chương động và quang sai để có kinh độ biểu kiến
  const omega = (125.04 - 1934.136 * T) * dr
  const L = L0 + DL - 0.00569 - 0.00478 * Math.sin(omega)
  return ((L % 360) + 360) % 360
}

const sunSector = (jdn) => INT(sunLongitude(jdn) / 30)

function lunarMonth11(yy) {
  const off = jdFromDate(31, 12, yy) - 2415021
  const k = INT(off / 29.530588853)
  const nm = newMoonDay(k)
  return sunSector(nm) >= 9 ? newMoonDay(k - 1) : nm
}

function leapMonthOffset(a11) {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5)
  let i = 1
  let last
  let arc = sunSector(newMoonDay(k + i))
  do {
    last = arc
    i++
    arc = sunSector(newMoonDay(k + i))
  } while (arc !== last && i < 14)
  return i - 1
}

export function solarToLunar(dd, mm, yy) {
  const dayNumber = jdFromDate(dd, mm, yy)
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853)
  let monthStart = newMoonDay(k + 1)
  if (monthStart > dayNumber) monthStart = newMoonDay(k)
  let a11 = lunarMonth11(yy)
  let b11 = a11
  let year
  if (a11 >= monthStart) {
    year = yy
    a11 = lunarMonth11(yy - 1)
  } else {
    year = yy + 1
    b11 = lunarMonth11(yy + 1)
  }
  const day = dayNumber - monthStart + 1
  const diff = INT((monthStart - a11) / 29)
  let leap = false
  let month = diff + 11
  if (b11 - a11 > 365) {
    const leapDiff = leapMonthOffset(a11)
    if (diff >= leapDiff) {
      month = diff + 10
      if (diff === leapDiff) leap = true
    }
  }
  if (month > 12) month -= 12
  if (month >= 11 && diff < 4) year -= 1
  return { day, month, year, leap, jd: dayNumber }
}

// Trả về null khi ngày âm lịch không tồn tại
export function lunarToSolar(day, month, year, leap = false) {
  const a11 = month < 11 ? lunarMonth11(year - 1) : lunarMonth11(year)
  const b11 = month < 11 ? lunarMonth11(year) : lunarMonth11(year + 1)
  const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853)
  let off = month - 11
  if (off < 0) off += 12
  if (b11 - a11 > 365) {
    const leapOff = leapMonthOffset(a11)
    if (leap || off >= leapOff) off += 1
  }
  const res = jdToDate(newMoonDay(k + off) + day - 1)
  const back = solarToLunar(res.day, res.month, res.year)
  if (back.day !== day || back.month !== month || back.year !== year || back.leap !== leap) return null
  return res
}

// Tháng nhuận của năm âm lịch, 0 nếu không nhuận
export function leapMonthOf(year) {
  for (let m = 1; m <= 12; m++) if (lunarToSolar(1, m, year, true)) return m
  return 0
}

export function isValidSolar(d, m, y) {
  if (![d, m, y].every(Number.isInteger)) return false
  const r = jdToDate(jdFromDate(d, m, y))
  return r.day === d && r.month === m && r.year === y
}

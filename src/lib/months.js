import { monthCC } from './canchi.js'
import { related, yearLuck } from './chart.js'
import { jdFromDate, jdToDate, leapMonthOf, lunarToSolar } from './lunar.js'
import { WEEKDAYS, dayInfo } from './almanac.js'
import { TONE_CUTS, palaceScore } from './reading.js'
import { TU_HOA } from '../data/stars.js'
import { AREA, CHILD_AREA } from '../data/plain.js'
import { CHILD_DEED, GOOD_DEED } from '../data/kindness.js'
import { CHILD_GAIN, CHILD_MONTH, CHILD_WATCH, MONTH_AT, MONTH_GAIN, MONTH_WATCH } from '../data/months.js'

const TONES = { good: 'Thuận lợi', mid: 'Cân bằng', hard: 'Nhiều thử thách' }
const jdOf = (d) => jdFromDate(d.day, d.month, d.year)

// Tính theo tuổi mụ, trễ hơn một năm để chắc chắn đã đủ 18
export const isChild = (chart, year) => year - chart.birth.lunar.year < 18

// Mức thuận của tháng: điểm của cung tháng đi qua, cộng trừ theo Lộc và Kỵ của can tháng
export function monthTones(chart, year) {
  const { cells } = yearLuck(chart, year)
  return Array.from({ length: 12 }, (_, k) => {
    const month = k + 1
    const palace = cells.findIndex((c) => c.month === month)
    const cc = monthCC(month, year)
    const [loc, , , ky] = TU_HOA[cc.can].map((s) => chart.where[s])
    const r = related(palace)
    const near = (i) => (i === palace ? 2 : i === r.xung ? 1 : r.tamHop.includes(i) ? 0.6 : 0)
    const score = palaceScore(chart, palace) + near(loc) - near(ky)
    const key = score >= TONE_CUTS.good ? 'good' : score <= TONE_CUTS.hard ? 'hard' : 'mid'
    return { month, palace, cc, loc, ky, score, tone: { key, label: TONES[key] } }
  })
}

// Ngày dương đầu và cuối của tháng âm. Tháng nhuận gộp vào tháng chính.
export function monthRange(month, year) {
  const from = lunarToSolar(1, month, year)
  const next = month === 12 ? lunarToSolar(1, 1, year + 1) : lunarToSolar(1, month + 1, year)
  return { from, to: jdToDate(jdOf(next) - 1), leap: leapMonthOf(year) === month }
}

const BEST = ['Thành', 'Khai', 'Định', 'Mãn', 'Bình', 'Thu']
// Ngày hoàng đạo, không phạm ngày kỵ, không xung tuổi. Và những ngày xung tuổi.
export function monthDays(chart, month, year) {
  const { from, to } = monthRange(month, year)
  const good = []
  const clash = []
  for (let jd = jdOf(from); jd <= jdOf(to); jd++) {
    const d = jdToDate(jd)
    const i = dayInfo(d.day, d.month, d.year)
    const day = { ...d, weekday: WEEKDAYS[i.weekday], rank: BEST.indexOf(i.truc) }
    if (i.xungChi === chart.pillars.year.chi) clash.push(day)
    else if (i.good && !i.warnings.length && day.rank >= 0) good.push(day)
  }
  const best = [...good].sort((a, b) => a.rank - b.rank).slice(0, 4)
  return { good: good.filter((d) => best.includes(d)), clash }
}

export function readMonth(chart, year, month, all = monthTones(chart, year)) {
  const m = all[month - 1]
  const name = (i) => chart.palaces[i].name
  const child = isChild(chart, year)
  const pick = (base, kid, i) => (child && kid[name(i)]) || base[name(i)]
  const [focus, ...advice] = pick(MONTH_AT, CHILD_MONTH, m.palace)
  return {
    ...m, ...monthRange(month, year), area: pick(AREA, CHILD_AREA, m.palace), focus,
    advice: advice[{ good: 0, mid: 1, hard: 2 }[m.tone.key]],
    gain: { area: pick(AREA, CHILD_AREA, m.loc), text: pick(MONTH_GAIN, CHILD_GAIN, m.loc) },
    watch: { area: pick(AREA, CHILD_AREA, m.ky), text: pick(MONTH_WATCH, CHILD_WATCH, m.ky) },
    days: monthDays(chart, month, year),
    // Tháng khó thì gợi ý một việc thiện hợp với mặt cần để ý
    deed: m.tone.key === 'hard' ? pick(GOOD_DEED, CHILD_DEED, m.ky) : null,
  }
}

// Tháng âm hiện tại nếu đang xem năm nay, ngược lại là tháng giêng
export function currentMonth(lunarToday, year) {
  return lunarToday.year === year ? lunarToday.month : 1
}

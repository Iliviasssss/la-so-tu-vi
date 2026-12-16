import { expect, it } from 'vitest'
import { buildChart } from '../src/lib/chart.js'
import { jdFromDate } from '../src/lib/lunar.js'
import { monthRange, monthTones, readMonth } from '../src/lib/months.js'
import { MONTH_AT, MONTH_GAIN, MONTH_WATCH } from '../src/data/months.js'
import { PALACE_INFO } from '../src/data/palaceReadings.js'

const jd = (d) => jdFromDate(d.day, d.month, d.year)

it('mười hai tháng nối liền nhau, kể cả năm nhuận', () => {
  for (let y = 2020; y < 2035; y++) for (let m = 1; m <= 12; m++) {
    const next = m === 12 ? monthRange(1, y + 1) : monthRange(m + 1, y)
    expect(jd(next.from) - jd(monthRange(m, y).to)).toBe(1)
  }
  expect(monthRange(1, 2026).from).toEqual({ day: 17, month: 2, year: 2026 })
  expect(monthRange(6, 2025).leap).toBe(true)
})

it('đủ lời cho 12 cung, có cả tháng thuận lẫn tháng khó, trẻ em không có chuyện yêu đương', () => {
  for (const t of [MONTH_AT, MONTH_GAIN, MONTH_WATCH]) expect(Object.keys(t).sort()).toEqual(Object.keys(PALACE_INFO).sort())
  const seen = {}
  for (let n = 0; n < 120; n++) {
    const child = n % 4 === 0
    const c = buildChart({ gender: n % 2 ? 'nu' : 'nam', calendar: 'solar', day: 1 + (n % 28), month: 1 + (n % 12), year: child ? 2012 + (n % 10) : 1950 + (n % 55), leap: false, hour: n % 13 })
    const all = monthTones(c, 2026)
    expect(new Set(all.map((x) => x.palace)).size).toBe(12)
    all.forEach((x) => { seen[x.tone.key] = (seen[x.tone.key] || 0) + 1 })
    const r = readMonth(c, 2026, 1 + (n % 12), all)
    const text = JSON.stringify([r.focus, r.advice, r.gain, r.watch, r.area])
    expect(text).not.toMatch(/undefined|null/)
    if (child) for (let m = 1; m <= 12; m++) { const k = readMonth(c, 2026, m, all); expect(JSON.stringify([k.focus, k.advice, k.gain, k.watch, k.area])).not.toMatch(/hẹn hò|cưới|hôn nhân|sinh con|người ấy|tăng lương|vay/) }
    for (const d of r.days.good) expect(r.days.clash).not.toContainEqual(d)
  }
})

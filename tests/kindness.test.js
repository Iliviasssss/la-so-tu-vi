import { expect, it } from 'vitest'
import { buildChart } from '../src/lib/chart.js'
import { goodDeeds, readPlain, yearHan } from '../src/lib/plain.js'
import { readMonth } from '../src/lib/months.js'
import { CHILD_DEED, GOOD_DEED } from '../src/data/kindness.js'
import { AREA, TONE_LINE } from '../src/data/plain.js'

it('năm tuổi và năm thiên khắc địa xung', () => {
  expect(yearHan(1990, 2002)).toBe('tuoi')
  expect(yearHan(1990, 1990)).toBe(null)
  // Canh Ngọ 1990 gặp Giáp Tý 1984 hoặc 2044: xung cả can lẫn chi
  expect(yearHan(1990, 2044)).toBe('xung')
  expect(yearHan(1990, 2032)).toBe(null)
})

it('việc thiện có cho mọi mặt, không có lời đáng sợ', () => {
  expect(Object.keys(GOOD_DEED).sort()).toEqual(Object.keys(AREA).sort())
  expect(Object.keys(CHILD_DEED).every((k) => k in AREA)).toBe(true)
  expect(goodDeeds(['Tật Ách', 'Tật Ách'], false)).toHaveLength(1)
  const scary = /chết|tử vong|lao tù|tù tội|ly hôn|góa|khắc cha|khắc mẹ|bùa|cúng sao|phóng sinh/i
  const all = JSON.stringify([GOOD_DEED, CHILD_DEED, TONE_LINE])
  expect(all).not.toMatch(scary)
})

it('lá số nào cũng có việc thiện cho năm và cho tháng khó', () => {
  for (let y = 1960; y < 2015; y += 3) {
    const chart = buildChart({ name: '', gender: y % 2 ? 'nam' : 'nu', calendar: 'solar', day: 1 + (y % 27), month: 1 + (y % 12), year: y, leap: false, hour: y % 12 })
    for (const year of [2026, 2027]) {
      const r = readPlain(chart, year)
      expect(r.year.deeds.length).toBeGreaterThan(0)
      expect(r.year.deeds.every(Boolean)).toBe(true)
      for (let m = 1; m <= 12; m++) {
        const x = readMonth(chart, year, m)
        if (x.tone.key === 'hard') expect(x.deed).toBeTruthy()
        else expect(x.deed).toBe(null)
      }
    }
  }
})

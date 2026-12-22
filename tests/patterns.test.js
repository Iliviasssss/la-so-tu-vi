import { expect, it } from 'vitest'
import { buildChart } from '../src/lib/chart.js'
import { readPatterns } from '../src/lib/patterns.js'
import { PATTERN } from '../src/data/patterns.js'

const seen = {}
const charts = []
for (let y = 1950; y < 2010; y++) for (let m = 1; m <= 12; m++) for (const [d, h] of [[3, 1], [9, 4], [15, 7], [22, 10], [27, 5], [12, 0]]) {
  charts.push(buildChart({ gender: (y + m) % 2 ? 'nam' : 'nu', calendar: 'lunar', day: d, month: m, year: y, leap: false, hour: (h + y) % 12 }))
}
const lists = charts.map(readPatterns)
lists.forEach((l, i) => l.forEach((p) => (seen[p.key] ??= []).push(i)))

it('mọi cách cục đều có thể gặp, không cách nào quá phổ biến', () => {
  expect(Object.keys(PATTERN).filter((k) => !seen[k])).toEqual([])
  for (const [k, v] of Object.entries(seen)) expect(v.length / charts.length, k).toBeLessThan(0.45)
  expect(Math.max(...lists.map((l) => l.length))).toBeLessThan(13)
})

it('đúng vị trí sao', () => {
  const first = (k) => charts[seen[k][0]]
  let c = first('nhatLe')
  expect([c.menh, c.where['Thái Dương']]).toEqual([6, 6])
  c = first('minhChau')
  expect([c.menh, c.where['Thái Dương'], c.where['Thái Âm'], c.palaces[c.menh].majors.length]).toEqual([7, 3, 11, 0])
  c = first('nguyetKhucThe')
  expect(c.palaces[c.where['Văn Khúc']].name).toBe('Phu Thê')
  // cách của mặt trăng sáng và mặt trăng khuất không đi cùng nhau
  for (const l of lists) {
    const k = l.map((p) => p.key)
    expect(k.includes('nhatNguyetMinh') && k.includes('nhatNguyetTang')).toBe(false)
    expect(new Set(l.map((p) => p.key + p.palace)).size).toBe(l.length)
  }
})

it('lời nhẹ nhàng', () => {
  expect(JSON.stringify(PATTERN)).not.toMatch(/chết|yểu|tù|bần|tiện|dâm|ăn mày|tai nạn|góa|ly hôn/i)
})

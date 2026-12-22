import { expect, it } from 'vitest'
import { buildChart, PALACES } from '../src/lib/chart.js'
import { readFlying } from '../src/lib/flying.js'
import { FLY, FLY_LABEL, FLY_NOTE, FLY_SOURCE } from '../src/data/flying.js'
import { STAR_INFO } from '../src/data/stars.js'

const charts = []
for (let y = 1950; y < 2010; y++) for (let m = 1; m <= 12; m++) for (const [d, h] of [[3, 1], [9, 4], [15, 7], [22, 10], [27, 5], [12, 0]]) {
  charts.push(buildChart({ gender: (y + m) % 2 ? 'nam' : 'nu', calendar: 'lunar', day: d, month: m, year: y, leap: false, hour: (h + y) % 12 }))
}

it('mỗi nguồn và mỗi hóa có đủ lời cho 12 cung, không trùng nhau', () => {
  const texts = []
  for (const [k, byHoa] of Object.entries(FLY)) {
    expect(Object.keys(byHoa)).toEqual(Object.keys(FLY_LABEL[k]))
    for (const o of Object.values(byHoa)) {
      expect(Object.keys(o).sort()).toEqual([...PALACES].sort())
      texts.push(...Object.values(o))
    }
  }
  expect(texts).toHaveLength(96)
  expect(new Set(texts).size).toBe(96)
})

it('lời nào cũng có thể gặp, căn cứ đúng cung thật của sao', () => {
  const seen = new Set()
  let both = 0
  for (const c of charts) for (const g of readFlying(c)) {
    if (g.note) both++
    for (const x of g.items) {
      seen.add(x.text)
      const star = x.basis.split(' hóa ')[0]
      const p = c.palaces.find((q) => q.name === x.to)
      expect([...p.majors, ...p.minors].some((s) => s.name === star), x.basis).toBe(true)
    }
  }
  expect(seen.size).toBe(96)
  expect(both).toBeGreaterThan(0)
})

it('một lá số biết trước: nam 10/5/1990 giờ Mão', () => {
  // Mệnh ở Mậu Dần: Tham Lang hóa Lộc ở Dậu (Tật Ách), Thiên Cơ hóa Kỵ ở Thân (Thiên Di)
  const c = buildChart({ gender: 'nam', calendar: 'solar', day: 10, month: 5, year: 1990, leap: false, hour: 3 })
  const menh = readFlying(c).find((g) => g.key === 'menh')
  expect(menh.from).toBe('Cung Mệnh có can Mậu')
  expect(menh.items.map((x) => [x.hoa, x.to])).toEqual([['Lộc', 'Tật Ách'], ['Quyền', 'Thiên Di'], ['Khoa', 'Nô Bộc'], ['Kỵ', 'Thiên Di']])
})

it('trẻ em không có phần này, lời nhẹ nhàng và không có tên sao', () => {
  expect(readFlying(charts[0], true)).toEqual([])
  const shown = JSON.stringify([
    ...Object.values(FLY).flatMap((o) => Object.values(o).flatMap(Object.values)), // tên cung ở khóa không hiện ra
    ...Object.values(FLY_LABEL).flatMap(Object.values), FLY_NOTE.both, ...Object.values(FLY_SOURCE).map((s) => s.title),
  ])
  expect(shown).not.toMatch(/chết|yểu|tù|bệnh|đào hoa|háo sắc|phá sản|nghèo/i)
  for (const n of Object.keys(STAR_INFO)) expect(shown.includes(n), n).toBe(false)
})

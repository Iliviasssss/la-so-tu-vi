import { expect, it } from 'vitest'
import { buildChart } from '../src/lib/chart.js'
import { readCautions, readTalents } from '../src/lib/talents.js'
import { TALENT, TALENT_GROUP } from '../src/data/talents.js'
import { CAUTION, CAUTION_NOTE, CAUTION_SIGN } from '../src/data/cautions.js'
import { STAR_INFO } from '../src/data/stars.js'

const charts = []
for (let y = 1950; y < 2010; y++) for (let m = 1; m <= 12; m++) for (const [d, h] of [[3, 1], [9, 4], [15, 7], [22, 10], [27, 5], [12, 0]]) {
  charts.push(buildChart({ gender: (y + m) % 2 ? 'nam' : 'nu', calendar: 'lunar', day: d, month: m, year: y, leap: false, hour: (h + y) % 12 }))
}
const talents = charts.map((c) => readTalents(c))
const cautions = charts.map((c) => readCautions(c))
const count = {}
const hit = (k) => (count[k] = (count[k] || 0) + 1)
talents.forEach((l) => l.forEach((g) => g.items.forEach((x) => hit(`${g.key}.${x.key}`))))
cautions.forEach((l) => l.forEach((c) => c.signs.forEach((s) => hit(s))))

it('mọi lời đều có thể gặp, không lời nào quá phổ biến', () => {
  const keys = [
    ...Object.entries(TALENT).flatMap(([g, o]) => Object.keys(o).map((k) => `${g}.${k}`)),
    ...Object.values(CAUTION_SIGN).flatMap((o) => Object.values(o)),
  ]
  expect(keys.filter((k) => !count[k])).toEqual([])
  for (const [k, n] of Object.entries(count)) expect(n / charts.length, k).toBeLessThan(0.45)
})

it('lá số nào cũng có vài nhóm năng khiếu và đủ bốn mục chuẩn bị', () => {
  expect(Object.keys(TALENT)).toEqual(Object.keys(TALENT_GROUP))
  expect(Math.min(...talents.map((l) => l.length))).toBeGreaterThan(0)
  expect(talents.filter((l) => l.length >= 3).length / charts.length).toBeGreaterThan(0.99)
  for (const l of cautions) expect(l.map((c) => c.key)).toEqual(['liem', 'duyen', 'khoe', 'nghen'])
})

it('căn cứ đúng cung thật của sao', () => {
  charts.slice(0, 400).forEach((c, i) => {
    for (const b of [...talents[i].flatMap((g) => g.items), ...cautions[i]].flatMap((x) => x.basis)) {
      const [star, palace] = b.split(' ở cung ')
      const p = c.palaces.find((x) => x.name === palace)
      const ok = star === 'Tuần' ? p.tuan : star === 'Triệt' ? p.triet
        : [...p.majors, ...p.minors].some((s) => s.name === star || s.hoa.some((h) => `Hóa ${h}` === star))
      expect(ok, b).toBe(true)
    }
  })
})

it('nam và nữ cùng vị trí sao thì nhận cùng lời nhắc tình duyên', () => {
  const of = (c) => readCautions(c).find((x) => x.key === 'duyen')
  const inPhu = (c) => { const p = c.palaces.find((x) => x.name === 'Phu Thê'); return JSON.stringify([p.tuan, p.triet, [...p.majors, ...p.minors].map((s) => [s.name, s.hoa]).sort()]) }
  for (let y = 1960; y < 2000; y++) {
    const base = { calendar: 'lunar', day: 8, month: 5, year: y, leap: false, hour: y % 12 }
    const [a, b] = ['nam', 'nu'].map((gender) => buildChart({ ...base, gender }))
    if (inPhu(a) === inPhu(b)) expect(of(a)).toEqual(of(b))
  }
})

it('trẻ em chỉ thấy sức khỏe và an toàn, không có tiền bạc', () => {
  for (const c of charts.slice(0, 300)) {
    expect(readCautions(c, true).map((x) => x.key)).toEqual(['khoe', 'nghen'])
    expect(readTalents(c, true).map((g) => g.key)).not.toContain('money')
  }
})

it('lời nhắc nhẹ nhàng và không có tên sao', () => {
  const shown = JSON.stringify([TALENT, CAUTION_SIGN, Object.values(CAUTION).map(({ title, about, calm, todo }) => [title, about, calm, todo])])
  expect(shown).not.toMatch(/chết|yểu|tù tội|gian phi|đa phu|lăng loàn|dâm|sát phu|phá sản|khó nuôi/i)
  for (const n of Object.keys(STAR_INFO)) expect(shown.includes(n), n).toBe(false)
  expect(CAUTION_NOTE).toMatch(/không phải kết luận về bạn/)
})

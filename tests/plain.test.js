import { expect, it } from 'vitest'
import { buildChart } from '../src/lib/chart.js'
import { plainPalace, readPlain } from '../src/lib/plain.js'
import { ADVICE, AREA, FOCUS_AT, LUCK_AT, PLAIN_SELF, TONE_LINE, TOPIC_STAR } from '../src/data/plain.js'
import { MAJOR_AT, PALACE_INFO } from '../src/data/palaceReadings.js'

it('đủ nội dung cho 14 chính tinh và 12 cung', () => {
  const stars = Object.keys(MAJOR_AT).sort()
  for (const t of [PLAIN_SELF, ...Object.values(TOPIC_STAR)]) expect(Object.keys(t).sort()).toEqual(stars)
  for (const t of [TONE_LINE, { ...ADVICE, ...TOPIC_STAR }, AREA, FOCUS_AT, LUCK_AT]) expect(Object.keys(t).sort()).toEqual(Object.keys(PALACE_INFO).sort())
})

it('lời giải nghĩa không có chỗ trống và không lẫn thuật ngữ', () => {
  const jargon = /undefined|null|NaN|Sao sáng|Sao tối|sao sáng|sao tối|chính tinh|phụ tinh|điền sản|[Cc]ung |đại vận|tiểu vận|Hóa |[Hh]ãm|[Mm]iếu|tam hợp|(Hỏa|Linh|Văn) Tinh|Kho ở/
  for (let n = 0; n < 600; n++) {
    const chart = buildChart({ gender: n % 2 ? 'nu' : 'nam', calendar: 'solar', day: 1 + (n % 28), month: 1 + (n % 12), year: 1950 + (n % 70), leap: false, hour: n % 13 })
    const r = readPlain(chart, 2026)
    const texts = []
    const walk = (v, k) => {
      if (typeof v === 'string' && k !== 'key') texts.push(v)
      else if (v && typeof v === 'object') for (const [a, b] of Object.entries(v)) if (a !== 'palace') walk(b, a)
      if (v === undefined) texts.push('undefined')
    }
    walk(r)
    chart.palaces.forEach((p) => walk(plainPalace(chart, p.index)))
    for (const t of texts) expect(t, t).not.toMatch(jargon)
    expect(new Set(r.keys.map((k) => k.title)).size).toBe(3)
    expect(r.year.easy.filter((m) => r.year.hard.includes(m))).toEqual([])
  }
})

it('mỗi chính tinh đều có điều cần giữ về sức khỏe', () => {
  for (const [s, t] of Object.entries(MAJOR_AT)) expect(t[7], s).toMatch(/Chú ý [^.]+\./)
})

it('lá số trẻ em không nói chuyện nhà đất, hôn nhân, làm ăn', () => {
  for (let n = 0; n < 200; n++) {
    const r = readPlain(buildChart({ gender: n % 2 ? 'nu' : 'nam', calendar: 'solar', day: 1 + (n % 28), month: 1 + (n % 12), year: 2010 + (n % 15), leap: false, hour: n % 13 }), 2026)
    expect(r.child).toBe(true)
    expect(JSON.stringify([r.keys, r.year])).not.toMatch(/nhà đất|[Nn]hà đất|hôn nhân|người thương|kiếm tiền|cộng tác|làm ăn/)
  }
})

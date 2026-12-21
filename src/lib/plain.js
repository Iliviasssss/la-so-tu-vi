import { mod, yearCC } from './canchi.js'
import { yearLuck } from './chart.js'
import { isChild, monthTones } from './months.js'
import { palaceScore, palaceTone } from './reading.js'
import { CHILD_DEED, CHILD_HAN, GOOD_DEED, YEAR_HAN } from '../data/kindness.js'
import { MAJOR_AT } from '../data/palaceReadings.js'
import { MAJOR_PROFILE } from '../data/stars.js'
import { ADVICE, AREA, CHILD_AREA, CHILD_FOCUS, CHILD_LUCK, FOCUS_AT, LUCK_AT, PLAIN_AT, PLAIN_BORROWED, PLAIN_SELF, STAGE_TONE, TONE_LINE, TOPIC_STAR, YEAR_TONE } from '../data/plain.js'

const LEVEL = { good: 0, mid: 1, hard: 2 }
const RANK = 'MVĐBH'
export const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} và ${a.at(-1)}`)

// Chính tinh của cung, mượn cung đối diện nếu trống, sao sáng hơn đứng trước
function leads(chart, i) {
  const own = chart.palaces[i].majors
  const src = own.length ? own : chart.palaces[mod(i + 6, 12)].majors
  return [...src].sort((a, b) => RANK.indexOf(a.bright) - RANK.indexOf(b.bright))
}
const palaceOf = (chart, name) => chart.palaces.find((p) => p.name === name)
const sayAt = (s, order) => {
  const alt = PLAIN_AT[s.name]?.[order]
  return alt ? alt[s.bright === 'H' ? 1 : 0] : MAJOR_AT[s.name][order]
}

// Một cung bằng lời thường
export function plainPalace(chart, i) {
  const p = chart.palaces[i]
  const stars = leads(chart, i)
  const tone = palaceTone(chart, i)
  const toneLine = TONE_LINE[p.name][LEVEL[tone.key]]
  const topic = TOPIC_STAR[p.name]
  const says = stars.map((s) => sayAt(s, p.order))
  if (p.name === 'Mệnh') {
    return { palace: p, tone, headline: PLAIN_SELF[stars[0].name][1], text: [toneLine, ...says], dos: stars.map((s) => PLAIN_SELF[s.name][3]), avoids: [] }
  }
  if (topic) {
    // Công việc kể thêm nghề hợp. Tiền bạc, tình cảm chỉ thêm nét của sao thứ hai để khỏi lặp lời khuyên
    const more = p.name === 'Quan Lộc' ? says.map((x, k) => (k ? x.replace(/^Hợp /, 'Cũng hợp ') : x)) : stars.slice(1).map((s) => topic[s.name][0])
    return { palace: p, tone, headline: topic[stars[0].name][0], text: [toneLine, ...more], dos: stars.map((s) => topic[s.name][1]), avoids: stars.map((s) => topic[s.name][2]) }
  }
  if (p.name === 'Tật Ách') {
    const parts = says.map((x) => x.match(/Chú ý ([^.]+)\./)?.[1]).filter(Boolean)
    return { palace: p, tone, headline: toneLine, text: [`Nên để ý hơn đến ${parts.join('; ngoài ra là ')}.`], dos: [ADVICE[p.name][0]], avoids: [ADVICE[p.name][1]] }
  }
  return { palace: p, tone, headline: toneLine, text: says, dos: [ADVICE[p.name][0]], avoids: [ADVICE[p.name][1]] }
}

function self(chart) {
  const stars = leads(chart, chart.menh)
  const info = stars.map((s) => PLAIN_SELF[s.name])
  return {
    title: info.length > 1 ? `${info[0][0]} và ${info[1][0].toLowerCase()}` : info[0][0],
    lines: info.map((x) => x[1]),
    life: [...info.map((x) => x[2]), ...(chart.palaces[chart.menh].majors.length ? [] : [PLAIN_BORROWED])],
    good: stars.flatMap((s) => MAJOR_PROFILE[s.name].good),
    weak: stars.flatMap((s) => MAJOR_PROFILE[s.name].weak),
    tips: info.map((x) => x[3]),
  }
}

const ADULT = [['Quan Lộc', 'Công việc'], ['Tài Bạch', 'Tiền bạc'], ['Phu Thê', 'Tình cảm'], ['Tật Ách', 'Sức khỏe'], ['Điền Trạch', 'Nhà cửa'], ['Tử Tức', 'Con cái']]
const CHILD = [['Quan Lộc', 'Học hành và nghề sau này'], ['Phụ Mẫu', 'Cha mẹ'], ['Tật Ách', 'Sức khỏe'], ['Phúc Đức', 'Tinh thần'], ['Nô Bộc', 'Bạn bè'], ['Huynh Đệ', 'Anh chị em']]

// Năm tuổi, hoặc năm xung cả can lẫn chi với năm sinh
export function yearHan(birthYear, year) {
  if (year <= birthYear) return null
  const [b, y] = [yearCC(birthYear), yearCC(year)]
  if (b.chi === y.chi) return 'tuoi'
  // Can xung: Giáp Canh, Ất Tân, Bính Nhâm, Đinh Quý
  return mod(b.chi - y.chi, 12) === 6 && Math.abs(b.can - y.can) === 6 ? 'xung' : null
}
// Việc thiện hợp với những mặt cần để ý, không lặp
export function goodDeeds(names, child) {
  const deed = child ? { ...GOOD_DEED, ...CHILD_DEED } : GOOD_DEED
  return [...new Set(names.map((n) => deed[n]))]
}

export function readPlain(chart, year) {
  const luck = yearLuck(chart, year)
  const at = (i) => chart.palaces[i]
  const hoaAt = (h) => chart.palaces.find((p) => [...p.majors, ...p.minors].some((s) => s.hoa.includes(h)))
  const byScore = [...chart.palaces].sort((a, b) => palaceScore(chart, b.index) - palaceScore(chart, a.index))
  const loc = hoaAt('Lộc')
  const ky = hoaAt('Kỵ')
  const best = byScore.find((p) => p !== loc && p !== ky)

  const stage = luck.daiVan >= 0 ? at(luck.daiVan) : null
  const next = stage && chart.palaces.find((p) => p.ageFrom === stage.ageTo + 1)
  const tv = at(luck.tieuVan)
  const yearHoa = (h) => at(luck.hoa.find((x) => x.hoa === h).palace)
  const months = monthTones(chart, year).sort((a, b) => b.score - a.score).map((m) => m.month)
  const sorted = (a) => a.sort((x, y) => x - y)

  const child = isChild(chart, year)
  const han = yearHan(chart.birth.lunar.year, year)
  const area = child ? { ...AREA, ...CHILD_AREA } : AREA
  const luckAt = child ? { ...LUCK_AT, ...CHILD_LUCK } : LUCK_AT
  const focus = child ? { ...FOCUS_AT, ...CHILD_FOCUS } : FOCUS_AT

  return {
    child,
    self: self(chart),
    keys: [
      { title: 'Nơi dễ có lợi nhất', area: area[loc.name], text: luckAt[loc.name][0], index: loc.index, kind: 'good' },
      { title: 'Mặt mạnh nhất', area: area[best.name], text: child ? luckAt[best.name][0] : TONE_LINE[best.name][LEVEL[palaceTone(chart, best.index).key]], index: best.index, kind: 'good' },
      { title: 'Nơi cần để tâm nhất', area: area[ky.name], text: luckAt[ky.name][1], index: ky.index, kind: 'hard' },
    ],
    topics: (child ? CHILD : ADULT).map(([name, title]) => ({ title, ...plainPalace(chart, palaceOf(chart, name).index) })),
    stage: stage && {
      from: stage.ageFrom, to: stage.ageTo, area: area[stage.name], index: stage.index,
      tone: palaceTone(chart, stage.index),
      text: [focus[stage.name][0], STAGE_TONE[LEVEL[palaceTone(chart, stage.index).key]]],
      todo: focus[stage.name][1],
      next: next && { from: next.ageFrom, area: AREA[next.name] },
    },
    year: {
      year, age: luck.age, area: area[tv.name], index: tv.index,
      tone: palaceTone(chart, tv.index),
      text: [focus[tv.name][0], YEAR_TONE[LEVEL[palaceTone(chart, tv.index).key]]],
      todo: focus[tv.name][1],
      gain: area[yearHoa('Lộc').name],
      watch: area[yearHoa('Kỵ').name],
      easy: sorted(months.slice(0, 3)),
      hard: sorted(months.slice(-3)),
      han: han && { title: YEAR_HAN[han][0].replace('{year}', year), text: child ? CHILD_HAN[han] : YEAR_HAN[han][1] },
      deeds: goodDeeds([yearHoa('Kỵ').name, ...(palaceTone(chart, tv.index).key === 'hard' ? [tv.name] : []), ...(han ? ['Tật Ách'] : [])], child),
    },
  }
}

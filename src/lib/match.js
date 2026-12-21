import { CAN, CHI, hanhOf, mod, napAm, relation, yearCC } from './canchi.js'
import { buildChart, resolveBirth } from './chart.js'
import { plainPalace, readPlain } from './plain.js'
import { CAN_TEXT, CHI_TEXT, MENH_EASE, MENH_TEXT, PAIR_NOTE, PHI_TEXT, TEMPER, TEMPER_NAME, TEMPER_PAIR, TODO, VERDICTS } from '../data/match.js'

export const UNKNOWN_HOUR = -1

// Thìn, Ngọ, Dậu, Hợi gặp chính mình là tự hình
const TU_HINH = [4, 6, 9, 11]
// Lục hợp mà hai chi khắc nhau (Tý Sửu, Mão Tuất, Tỵ Thân): tốt lúc đầu, về sau dễ nhạt
const LUC_KHAC = ['0-1', '3-10', '5-8']
export function chiRelation(a, b) {
  if (a === b) return TU_HINH.includes(a) ? 'tu' : 'same'
  const sum = (a + b) % 12
  if (sum === 1) return LUC_KHAC.includes([a, b].sort((x, y) => x - y).join('-')) ? 'lucKhac' : 'luc'
  if (mod(a - b, 4) === 0) return 'tam'
  if (mod(a - b, 12) === 6) return 'xung'
  if (sum === 7) return 'hai'
  const key = [a, b].sort((x, y) => x - y).join('-')
  return ['0-3', '2-5', '2-8', '5-8', '1-10', '7-10', '1-7'].includes(key) ? 'hinh' : 'none'
}
export function canRelation(a, b) {
  const d = Math.abs(a - b)
  if (d === 5) return `hop${Math.min(a, b)}`
  // Giáp Canh, Ất Tân, Bính Nhâm, Đinh Quý
  return d === 6 ? 'xung' : 'none'
}

// Quái số theo năm âm lịch: 5 thành Khôn với nam, Cấn với nữ
const QUAI = { 1: 'Khảm', 2: 'Khôn', 3: 'Chấn', 4: 'Tốn', 6: 'Càn', 7: 'Đoài', 8: 'Cấn', 9: 'Ly' }
export function cungPhi(lunarYear, gender) {
  const n = mod((gender === 'nam' ? 11 : 4) + (gender === 'nam' ? -1 : 1) * lunarYear, 9) || 9
  return QUAI[n === 5 ? (gender === 'nam' ? 2 : 8) : n]
}
// Ba hào mỗi quái viết thành bit (hạ 4, trung 2, thượng 1), hào khác nhau quyết định du niên
const HAO = { Càn: 7, Đoài: 6, Ly: 5, Chấn: 4, Tốn: 3, Khảm: 2, Cấn: 1, Khôn: 0 }
const DU_NIEN = ['Phục Vị', 'Sinh Khí', 'Tuyệt Mệnh', 'Ngũ Quỷ', 'Họa Hại', 'Lục Sát', 'Thiên Y', 'Diên Niên']
export const duNien = (a, b) => DU_NIEN[HAO[a] ^ HAO[b]]

export function ageOn(solar, today) {
  const before = today.month < solar.month || (today.month === solar.month && today.day < solar.day)
  return today.year - solar.year - (before ? 1 : 0)
}

function person(input, fallback, today) {
  const known = input.hour !== UNKNOWN_HOUR
  const birth = resolveBirth({ ...input, hour: known ? input.hour : 0 })
  if (!birth) return null
  const cc = yearCC(birth.lunar.year)
  const nap = napAm(cc.can, cc.chi)
  const chart = known ? buildChart(input) : null
  return {
    input, name: input.name || fallback, solar: birth.solar, cc, nap, chart, animal: CHI[cc.chi],
    phi: cungPhi(birth.lunar.year, input.gender), age: ageOn(birth.solar, today),
  }
}

// Ngoại lệ của nạp âm: có mệnh không sợ, thậm chí mừng khi bị khắc
// [mệnh bị khắc, hành khắc nó, mệnh khắc nó mà vẫn thắng, 'not' = không sợ | 'glad' = mừng]
const EASE = [
  ['Hải Trung Kim', 'Hỏa', 'Tích Lịch Hỏa', 'not'], ['Sa Trung Kim', 'Hỏa', 'Tích Lịch Hỏa', 'not'],
  ['Kiếm Phong Kim', 'Hỏa', '', 'glad'],
  ['Đại Lâm Mộc', 'Kim', 'Kiếm Phong Kim', 'not'], ['Bình Địa Mộc', 'Kim', 'Kiếm Phong Kim', 'not'],
  ['Thiên Hà Thủy', 'Thổ', '', 'not'], ['Đại Hải Thủy', 'Thổ', '', 'not'],
  ['Thiên Thượng Hỏa', 'Thủy', '', 'not'], ['Tích Lịch Hỏa', 'Thủy', '', 'not'],
]
export function easeOf(hitter, victim) {
  const e = EASE.find(([v, h, beat]) => v === victim && h === hanhOf(hitter) && hitter !== beat)
  return e ? e[3] : null
}

const tagOf = (s) => (s > 0.4 ? { key: 'good', label: 'Hợp' } : s < -0.4 ? { key: 'hard', label: 'Cần để ý' } : { key: 'mid', label: 'Bình thường' })
const LIMIT = { doi: [4, 1.5, -1.5], viec: [3, 1, -1.5], nha: [3, 1, -1.5] }

function message(p, kind) {
  if (!p.chart) return null
  const at = (name) => plainPalace(p.chart, p.chart.palaces.find((x) => x.name === name).index)
  if (kind === 'doi') { const r = at('Phu Thê'); return { name: p.name, head: r.headline, text: r.dos[0] } }
  if (kind === 'viec') { const r = at('Quan Lộc'); return { name: p.name, head: r.headline, text: at('Tài Bạch').dos[0] } }
  const { self } = readPlain(p.chart, p.chart.birth.lunar.year + 30)
  return { name: p.name, head: self.lines[0], text: self.tips[0] }
}

export function readMatch(inputA, inputB, wanted, today) {
  const a = person(inputA, 'Người thứ nhất', today)
  const b = person(inputB, 'Người thứ hai', today)
  if (!a || !b) return null
  const minor = a.age < 18 || b.age < 18
  // Có người chưa đủ 18 tuổi thì không xem chuyện tình cảm hay hùn vốn
  const kind = minor ? 'nha' : wanted
  const say = (t) => t.replaceAll('{a}', a.name).replaceAll('{b}', b.name)

  const items = []
  const add = (title, [score, text], basis) => items.push({ title, score, text: say(text), basis, tone: tagOf(score) })
  const chiRel = chiRelation(a.cc.chi, b.cc.chi)
  const chi = CHI_TEXT[chiRel]
  add('Nhịp sống khi ở cạnh nhau', chi, `Tuổi ${a.animal} và tuổi ${b.animal}: ${chi[2]}.`)
  const canRel = canRelation(a.cc.can, b.cc.can)
  const can = CAN_TEXT[canRel]
  add('Suy nghĩ và cách quyết định', can, `Can ${CAN[a.cc.can]} và can ${CAN[b.cc.can]}: ${can[2]}.`)
  // Cả can lẫn chi cùng hợp, hoặc cùng xung
  const pair = canRel.startsWith('hop') && chiRel.startsWith('luc') ? 'hop' : canRel === 'xung' && chiRel === 'xung' ? 'xung' : null

  const rel = relation(hanhOf(a.nap), hanhOf(b.nap))
  const how = { generates: 'sinh cho', generated: 'được sinh bởi', same: 'cùng hành với', controls: 'khắc', controlled: 'bị khắc bởi' }[rel]
  const [hitter, victim] = rel === 'controls' ? [a, b] : rel === 'controlled' ? [b, a] : []
  const ease = hitter ? easeOf(hitter.nap, victim.nap) : null
  const eased = (t) => t.replaceAll('{v}', victim === a ? '{a}' : '{b}').replaceAll('{h}', victim === a ? '{b}' : '{a}').replaceAll('{n}', victim.nap)
  // Tuổi đã hợp cả can lẫn chi thì mệnh khắc không đáng lo; vài mệnh không sợ bị khắc
  const menh = pair === 'hop' && hitter ? [0, MENH_EASE.pair]
    : ease ? [ease === 'glad' ? 0.5 : 0, eased(MENH_EASE[ease])]
      : MENH_TEXT[rel]
  // Tuổi hợp mà mệnh lại sinh cho nhau: gốc vững
  const note = pair || (['luc', 'lucKhac', 'tam'].includes(chiRel) && rel.startsWith('generat') ? 'goc' : null)
  const why = pair === 'hop' && hitter ? ', nhưng tuổi hợp cả can lẫn chi'
    : ease ? `, nhưng ${victim.nap} ${ease === 'glad' ? 'mừng khi gặp' : 'không sợ'} hành ${hanhOf(hitter.nap)}` : ''
  add('Sự nâng đỡ lẫn nhau', menh, `Mệnh ${a.nap} ${how} mệnh ${b.nap}${why}.`)
  if (a.chart && b.chart) {
    const t = [a, b].map((p) => TEMPER[leadStar(p.chart)])
    const [score, text] = TEMPER_PAIR[[...t].sort().join('-')]
    add('Tính cách', [score, `${t[0] === t[1] ? `{a} và {b} đều ${TEMPER_NAME[t[0]]}.` : `{a} ${TEMPER_NAME[t[0]]}. {b} ${TEMPER_NAME[t[1]]}.`} ${text}`], `Sao chính: ${a.name} là ${leadStar(a.chart)}, ${b.name} là ${leadStar(b.chart)}.`)
  }
  if (kind === 'doi') {
    const d = duNien(a.phi, b.phi)
    add('Khi về chung một nhà', PHI_TEXT[d], `Cung phi ${a.phi} và cung phi ${b.phi}: ${d}.`)
  }

  // Hai lời nhắn giống hệt nhau thì gộp làm một
  let messages = [message(a, kind), message(b, kind)].filter(Boolean)
  if (messages.length === 2 && messages[0].head === messages[1].head && messages[0].text === messages[1].text) messages = [{ ...messages[0], name: `${a.name} và ${b.name}` }]

  const total = items.reduce((s, x) => s + x.score, 0)
  const [top, good, mid] = LIMIT[kind]
  const level = total >= top ? 'top' : total >= good ? 'good' : total >= mid ? 'mid' : 'low'
  const sorted = [...items].sort((x, y) => y.score - x.score)
  return {
    a, b, kind, minor, total, level, label: VERDICTS[level][0], line: VERDICTS[level][1][kind],
    items, best: sorted[0].score > 0.4 ? sorted[0] : null, care: sorted.at(-1).score < -0.4 ? sorted.at(-1) : null,
    messages, known: !!(a.chart && b.chart), todo: TODO[kind], pair: note && PAIR_NOTE[note],
  }
}

const RANK = 'MVĐBH'
function leadStar(chart) {
  const own = chart.palaces[chart.menh].majors
  const src = own.length ? own : chart.palaces[mod(chart.menh + 6, 12)].majors
  return [...src].sort((x, y) => RANK.indexOf(x.bright) - RANK.indexOf(y.bright))[0].name
}

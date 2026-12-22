// Đọc phi hóa của cung Mệnh, Quan Lộc, Tài Bạch. Lời văn ở data/flying.js.
import { FLY, FLY_LABEL, FLY_NOTE, FLY_SOURCE } from '../data/flying.js'
import { AREA } from '../data/plain.js'
import { CAN } from './canchi.js'
import { flyingHoa } from './chart.js'

// Người chưa đủ 18 tuổi không có phần này, vì lời nói về nghề, tiền và hôn nhân
export function readFlying(chart, child) {
  if (child) return []
  return Object.entries(FLY_SOURCE).map(([key, { palace, title }]) => {
    const from = chart.palaces.find((p) => p.name === palace)
    const all = flyingHoa(chart, from.index)
    const at = (hoa) => all.find((f) => f.hoa === hoa).to
    const items = all.filter((f) => FLY[key][f.hoa]).map((f) => {
      const to = chart.palaces[f.to].name
      return { hoa: f.hoa, to, label: FLY_LABEL[key][f.hoa], area: AREA[to], text: FLY[key][f.hoa][to], basis: `${f.star} hóa ${f.hoa} ở cung ${to}` }
    })
    return { key, title, items, note: at('Lộc') === at('Kỵ') ? FLY_NOTE.both : null, from: `Cung ${palace} có can ${CAN[from.can]}` }
  })
}

import { describe, expect, it } from 'vitest'
import { astro } from 'iztro'
import { Solar } from 'lunar-javascript'
import { buildChart } from '../src/lib/chart.js'
import { jdFromDate, jdToDate, leapMonthOf, lunarToSolar, solarToLunar } from '../src/lib/lunar.js'
import { dayInfo } from '../src/lib/almanac.js'
import { CHI, tietKhi } from '../src/lib/canchi.js'
import { palaceScore, readDecade, readOverview, readPalace, readYear } from '../src/lib/reading.js'

const l = (d, m, y) => { const r = solarToLunar(d, m, y); return [r.day, r.month, r.year, r.leap] }

describe('âm lịch', () => {
  it('khớp các ngày Tết đã biết, kể cả năm lệch với Trung Quốc', () => {
    expect(l(17, 2, 2007)).toEqual([1, 1, 2007, false]) // TQ: 18/2
    expect(l(29, 1, 1968)).toEqual([1, 1, 1968, false]) // TQ: 30/1
    expect(l(21, 1, 1985)).toEqual([1, 1, 1985, false]) // TQ: 20/2
    expect(l(10, 2, 2024)).toEqual([1, 1, 2024, false])
    expect(l(17, 2, 2026)).toEqual([1, 1, 2026, false])
  })
  it('tháng nhuận', () => {
    expect([2020, 2023, 2025, 2026].map(leapMonthOf)).toEqual([4, 2, 6, 0])
  })
  it('đổi xuôi ngược không mất ngày 1900-2100', () => {
    for (let jd = jdFromDate(1, 3, 1900); jd < jdFromDate(1, 1, 2100); jd += 7) {
      const s = jdToDate(jd)
      const a = solarToLunar(s.day, s.month, s.year)
      expect(lunarToSolar(a.day, a.month, a.year, a.leap)).toEqual(s)
    }
  })
})

describe('lịch vạn niên, đối chiếu lunar-javascript', () => {
  const XIU = '角亢氐房心尾箕斗牛女虚危室壁奎娄胃昴毕觜参井鬼柳星张翼轸'
  const TUS = ['Giác', 'Cang', 'Đê', 'Phòng', 'Tâm', 'Vĩ', 'Cơ', 'Đẩu', 'Ngưu', 'Nữ', 'Hư', 'Nguy', 'Thất', 'Bích', 'Khuê', 'Lâu', 'Vị', 'Mão', 'Tất', 'Chủy', 'Sâm', 'Tỉnh', 'Quỷ', 'Liễu', 'Tinh', 'Trương', 'Dực', 'Chẩn']
  const ZX = '建除满平定执破危成收开闭'
  const TR = ['Kiến', 'Trừ', 'Mãn', 'Bình', 'Định', 'Chấp', 'Phá', 'Nguy', 'Thành', 'Thu', 'Khai', 'Bế']
  const GOD = { 青龙: 'Thanh Long', 明堂: 'Minh Đường', 天刑: 'Thiên Hình', 朱雀: 'Chu Tước', 金匮: 'Kim Quỹ', 天德: 'Bảo Quang', 白虎: 'Bạch Hổ', 玉堂: 'Ngọc Đường', 天牢: 'Thiên Lao', 玄武: 'Huyền Vũ', 司命: 'Tư Mệnh', 勾陈: 'Câu Trần' }

  it('can chi ngày, trực, nhị thập bát tú, giờ hoàng đạo', () => {
    let trucDiff = 0
    let n = 0
    for (let jd = jdFromDate(1, 1, 2020); jd < jdFromDate(1, 1, 2032); jd++) {
      const s = jdToDate(jd)
      const r = Solar.fromYmd(s.year, s.month, s.day).getLunar()
      const i = dayInfo(s.day, s.month, s.year)
      expect(i.cc.chi).toBe(r.getDayZhiIndex())
      expect(i.cc.can).toBe(r.getDayGanIndex())
      expect(i.tu).toBe(TUS[XIU.indexOf(r.getXiu())])
      n++
      if (i.truc !== TR[ZX.indexOf(r.getZhiXing())]) trucDiff++
      if (jd % 13 === 0) r.getTimes().slice(0, 12).forEach((t, k) => expect(i.hours[k].god).toBe(GOD[t.getTianShen()]))
    }
    console.log('trực lệch', trucDiff, '/', n)
    expect(trucDiff).toBeLessThan(40) // ngày chuyển tiết có thể lệch vì múi giờ +7 và +8
  })
  it('Đông chí 2026', () => expect(tietKhi(jdFromDate(22, 12, 2026))).toBe('Đông chí'))
  it('Giao thừa', () => expect(dayInfo(16, 2, 2026).holidays).toContain('Giao thừa'))
})

const CN = {
  紫微: 'Tử Vi', 天机: 'Thiên Cơ', 太阳: 'Thái Dương', 武曲: 'Vũ Khúc', 天同: 'Thiên Đồng', 廉贞: 'Liêm Trinh', 天府: 'Thiên Phủ', 太阴: 'Thái Âm', 贪狼: 'Tham Lang', 巨门: 'Cự Môn', 天相: 'Thiên Tướng', 天梁: 'Thiên Lương', 七杀: 'Thất Sát', 破军: 'Phá Quân',
  左辅: 'Tả Phù', 右弼: 'Hữu Bật', 文昌: 'Văn Xương', 文曲: 'Văn Khúc', 禄存: 'Lộc Tồn', 天马: 'Thiên Mã', 擎羊: 'Kình Dương', 陀罗: 'Đà La', 地空: 'Địa Không', 地劫: 'Địa Kiếp',
  天魁: 'Thiên Khôi', 天钺: 'Thiên Việt', 火星: 'Hỏa Tinh', 铃星: 'Linh Tinh',
  红鸾: 'Hồng Loan', 天喜: 'Thiên Hỷ', 天姚: 'Thiên Riêu', 天刑: 'Thiên Hình', 三台: 'Tam Thai', 八座: 'Bát Tọa', 恩光: 'Ân Quang', 天贵: 'Thiên Quý', 龙池: 'Long Trì', 凤阁: 'Phượng Các', 天才: 'Thiên Tài', 天寿: 'Thiên Thọ', 台辅: 'Thai Phụ', 封诰: 'Phong Cáo', 孤辰: 'Cô Thần', 寡宿: 'Quả Tú', 破碎: 'Phá Toái', 华盖: 'Hoa Cái', 天哭: 'Thiên Khốc', 天虚: 'Thiên Hư', 天厨: 'Thiên Trù', 天官: 'Thiên Quan', 天福: 'Thiên Phúc', 天空: 'Thiên Không', 天德: 'Thiên Đức', 月德: 'Nguyệt Đức',
}
const CHI_CN = '子丑寅卯辰巳午未申酉戌亥'
// Phái Việt Nam an khác phái Trung Hoa ở các sao này
const SCHOOL_DIFF = ['Thiên Khôi', 'Thiên Việt', 'Hỏa Tinh', 'Linh Tinh', 'Thiên Quý', 'Thiên Trù']

describe('an sao, đối chiếu iztro', () => {
  it('chính tinh, cục, Mệnh Thân, đại vận và phụ tinh chung trên 400 lá số', { timeout: 60000 }, () => {
    const diff = {}
    let n = 0
    let seed = 7
    const rnd = (k) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * k) }
    while (n < 400) {
      const s = jdToDate(jdFromDate(1, 1, 1930) + rnd(34000))
      const hour = rnd(12)
      const gender = rnd(2) ? 'nam' : 'nu'
      const c = buildChart({ calendar: 'solar', ...s, hour, gender })
      const r = Solar.fromYmd(s.year, s.month, s.day).getLunar()
      // bỏ ngày lệch múi giờ và tháng nhuận
      if (c.birth.lunar.leap || r.getDay() !== c.birth.lunar.day || r.getMonth() !== c.birth.lunar.month) continue
      n++
      const z = astro.bySolar(`${s.year}-${s.month}-${s.day}`, hour, gender === 'nam' ? '男' : '女', true, 'zh-CN')
      expect(CHI_CN.indexOf(z.earthlyBranchOfSoulPalace)).toBe(c.menh)
      expect(CHI_CN.indexOf(z.earthlyBranchOfBodyPalace)).toBe(c.than)
      expect('..二三四五六'.indexOf(z.fiveElementsClass[1])).toBe(c.cuc)
      for (const p of z.palaces) {
        const i = CHI_CN.indexOf(p.earthlyBranch)
        expect(p.decadal.range[0]).toBe(c.palaces[i].ageFrom)
        for (const st of [...p.majorStars, ...p.minorStars, ...p.adjectiveStars]) {
          const vn = CN[st.name]
          if (vn && c.where[vn] !== i) diff[vn] = (diff[vn] || 0) + 1
        }
      }
    }
    console.log('khác biệt với iztro:', diff)
    for (const m of Object.values(CN)) if (!SCHOOL_DIFF.includes(m)) expect(diff[m] || 0, m).toBe(0)
  })

  it('luận giải không lỗi trên nhiều lá số', () => {
    const scores = []
    for (let k = 0; k < 400; k++) {
      const s = jdToDate(jdFromDate(1, 1, 1950) + k * 71)
      const c = buildChart({ calendar: 'solar', ...s, hour: k % 13, gender: k % 2 ? 'nam' : 'nu' })
      expect(c.palaces.flatMap((p) => p.majors)).toHaveLength(14)
      scores.push(...CHI.map((_, i) => palaceScore(c, i)))
      const texts = [readOverview(c), ...CHI.map((_, i) => readPalace(c, i)), ...CHI.map((_, i) => readDecade(c, i)), readYear(c, s.year + 30)]
      expect(JSON.stringify(texts)).not.toMatch(/undefined|NaN/)
    }
    scores.sort((a, b) => a - b)
    console.log('phân bố điểm cung p10..p90', [0.1, 0.25, 0.3, 0.5, 0.7, 0.75, 0.9].map((q) => scores[Math.floor(q * scores.length)].toFixed(2)))
  })
  it('giờ Tý khuya tính sang ngày sau', () => {
    const base = { calendar: 'solar', month: 5, year: 1990, gender: 'nam' }
    expect(buildChart({ ...base, day: 12, hour: 12 }).where).toEqual(buildChart({ ...base, day: 13, hour: 0 }).where)
  })
  it('một lá số mẫu', () => {
    const c = buildChart({ calendar: 'solar', day: 12, month: 5, year: 1990, hour: 4, gender: 'nam' })
    console.log('số sao', Object.keys(c.where).length, c.napMenh, c.cucName, Object.values(c.pillars).map((p) => p.name).join(' | '))
    expect(c.napMenh).toBe('Lộ Bàng Thổ')
    expect(c.pillars.year.name).toBe('Canh Ngọ')
  })
})

// Áp dữ liệu đọc từ SQL Server (qua backend, /api/noi-dung) vào các bảng dữ liệu của trang.
// Các bảng trong mã được thay ruột tại chỗ, nên mọi phần của trang dùng ngay dữ liệu mới.
import { CAN, NAP_AM } from './canchi.js'
import { PALACES } from './chart.js'
import * as almanac from './almanac.js'
import * as stars from '../data/stars.js'
import * as readings from '../data/palaceReadings.js'
import * as terms from '../data/terms.js'
import * as plain from '../data/plain.js'
import { replaceIn, unflatten } from './flat.js'

// Mọi tệp có thể có bộ câu chữ trong bảng LoiGiai, theo đường dẫn trong src
const MODULES = Object.fromEntries(
  Object.entries(import.meta.glob(['../data/*.js', '../lib/{reading,almanac,canchi}.js', '!../data/vipKey.js'], { eager: true }))
    .map(([path, mod]) => [`src/${path.replace(/^\.\.\//, '')}`, mod]),
)

const by = (rows, key) => Object.groupBy(rows, (r) => r[key])
const split = (s) => (s ? s.split(', ') : [])

// Các bảng có cột riêng: dựng lại đúng hình dạng trong mã
const TABLES = {
  Sao(rows) {
    replaceIn(stars.STAR_INFO, Object.fromEntries(rows.map((r) => [r.Ten, [r.Hanh, r.Nhom, r.YNghia]])))
    replaceIn(stars.YANG_STARS, rows.filter((r) => r.AmDuong === 'Dương').map((r) => r.Ten))
    replaceIn(stars.KEY_MINORS, rows.filter((r) => r.HienKhiGon && r.Nhom !== 'chinh').map((r) => r.Ten))
  },
  DoSangSao(rows) {
    replaceIn(stars.BRIGHT, Object.fromEntries(Object.entries(by(rows, 'Sao')).map(([sao, list]) => {
      const cells = Array(12).fill(' ')
      for (const r of list) cells[r.ThuTuCung] = r.Ma
      return [sao, cells.join('')]
    })))
  },
  TuHoa(rows) {
    replaceIn(stars.TU_HOA, CAN.map((can) => stars.HOA_NAMES.map((hoa) => rows.find((r) => r.Can === can && r.Hoa === hoa)?.Sao ?? '')))
  },
  Cung(rows) {
    replaceIn(readings.PALACE_INFO, Object.fromEntries(rows.map((r) => [r.Ten, r.YNghia])))
    replaceIn(plain.AREA, Object.fromEntries(rows.map((r) => [r.Ten, r.TenDoiThuong])))
    replaceIn(plain.CHILD_AREA, Object.fromEntries(rows.filter((r) => r.TenChoTreEm).map((r) => [r.Ten, r.TenChoTreEm])))
  },
  ChinhTinhTaiCung(rows) {
    const at = {}
    const alt = {}
    for (const r of rows) {
      const i = PALACES.indexOf(r.Cung)
      ;(at[r.Sao] ??= [])[i] = r.LoiGiai
      if (r.LoiThuongKhiSang) (alt[r.Sao] ??= {})[i] = [r.LoiThuongKhiSang, r.LoiThuongKhiToi]
    }
    replaceIn(readings.MAJOR_AT, at)
    replaceIn(plain.PLAIN_AT, alt)
  },
  LucThapHoaGiap(rows) {
    replaceIn(terms.NAP_AM_INFO, Object.fromEntries(NAP_AM.map((nap) => [nap, rows.find((r) => r.NapAm === nap)?.NghiaNapAm]).filter(([, v]) => v)))
  },
  TrangSinh(rows) {
    replaceIn(terms.TRANG_SINH_INFO, Object.fromEntries(rows.toSorted((a, b) => a.ThuTu - b.ThuTu).map((r) => [r.Ten, [r.GiaiDoan, r.AnhHuong]])))
  },
  TrucNgay(rows) {
    replaceIn(almanac.TRUC, rows.toSorted((a, b) => a.ThuTu - b.ThuTu).map((r) => [r.Ten, split(r.ViecNen), split(r.ViecKieng)]))
  },
  ThanTrucNgay(rows) {
    replaceIn(almanac.THAN, rows.toSorted((a, b) => a.ThuTu - b.ThuTu).map((r) => [r.Ten, r.HoangDao ? 1 : 0]))
  },
  NhiThapBatTu(rows) {
    replaceIn(almanac.TU, rows.toSorted((a, b) => a.ThuTu - b.ThuTu).map((r) => r.Ten))
  },
  NgayLe(rows) {
    replaceIn(almanac.LE_AM, Object.fromEntries(rows.filter((r) => r.Lich === 'Âm lịch').map((r) => [r.Ngay, r.Ten])))
    replaceIn(almanac.LE_DUONG, Object.fromEntries(rows.filter((r) => r.Lich === 'Dương lịch').map((r) => [r.Ngay, r.Ten])))
  },
  ThienCan(rows) {
    const list = rows.toSorted((a, b) => a.Id - b.Id)
    replaceIn(almanac.HY_THAN, list.slice(0, 5).map((r) => r.HuongHyThan))
    replaceIn(almanac.TAI_THAN, list.map((r) => r.HuongTaiThan))
  },
}

// data: { tables: {TenBang: dòng[]}, groups: NhomDuLieu[], loiGiai: LoiGiai[] }. Trả về số bộ đã áp.
export function applyContent({ tables = {}, groups = [], loiGiai = [] }) {
  let applied = 0
  for (const [name, rows] of Object.entries(tables)) {
    if (TABLES[name] && rows?.length) {
      TABLES[name](rows)
      applied++
    }
  }
  const rowsOf = by(loiGiai, 'Nhom')
  for (const g of groups) {
    const target = MODULES[g.Tep]?.[g.Ma]
    // Giá trị đơn (một chuỗi) không thay tại chỗ được, giữ bản trong mã
    if (!target || typeof target !== 'object' || !rowsOf[g.Ma]) continue
    replaceIn(target, unflatten(rowsOf[g.Ma], target))
    applied++
  }
  return applied
}

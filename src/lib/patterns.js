// Nhận ra cách cục từ vị trí các sao. Tên và lời giải thích ở data/patterns.js.
import { PATTERN } from '../data/patterns.js'
import { related } from './chart.js'

const TY = 0, SUU = 1, DAN = 2, MAO = 3, THIN = 4, NGO = 6, MUI = 7, THAN = 8, DAU = 9, TUAT = 10, HOI = 11
const MO = [SUU, THIN, MUI, TUAT]

// Trả về [{ key, name, palace, text }], palace là cung mà cách đó nói tới
export function readPatterns(chart) {
  const { where, menh, palaces } = chart
  const cung = Object.fromEntries(palaces.map((p) => [p.name, p.index]))
  const r = related(menh)
  const tamHop = [menh, ...r.tamHop]
  const chieu = [...tamHop, r.xung]
  const star = (n) => { const p = palaces[where[n]]; return [...p.majors, ...p.minors].find((s) => s.name === n) }
  // Mọi sao đều đóng tại cung i, hoặc trong nhóm cung ks
  const at = (i, ...names) => names.every((n) => where[n] === i)
  const within = (ks, ...names) => names.every((n) => ks.includes(where[n]))
  const sang = (n) => ['M', 'V', 'Đ'].includes(star(n).bright)
  const ham = (n) => star(n).bright === 'H'
  const hoaAt = (h) => palaces.findIndex((p) => [...p.majors, ...p.minors].some((s) => s.hoa.includes(h)))
  const empty = (i) => palaces[i].tuan || palaces[i].triet
  const opposite = (a, b) => Math.abs(where[a] - where[b]) === 6
  const M = (...names) => at(menh, ...names)
  const menhO = (...chis) => chis.includes(menh)

  const out = []
  const add = (key, ok, palace = 'Mệnh') => { if (ok) out.push({ key, name: PATTERN[key][0], palace, text: PATTERN[key][1] }) }

  add('tuPhuVuTuong', within(chieu, 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'))
  add('satPhaTham', within(tamHop, 'Thất Sát', 'Phá Quân', 'Tham Lang'))
  add('coNguyetDongLuong', within(chieu, 'Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'))
  add('cuNhat', M('Cự Môn', 'Thái Dương'))
  add('nhatNguyetDong', M('Thái Dương', 'Thái Âm'))
  add('tuPhuDong', M('Tử Vi', 'Thiên Phủ'))
  add('coLuong', M('Thiên Cơ', 'Thiên Lương'))
  add('vuTham', M('Vũ Khúc', 'Tham Lang'))

  add('nhatLe', M('Thái Dương') && menhO(NGO))
  if (where['Thái Dương'] === MAO) {
    add('nhatXuat', M('Thái Dương'))
    add('nhatXuat', at(cung['Quan Lộc'], 'Thái Dương'), 'Quan Lộc')
  }
  add('nguyetLang', M('Thái Âm') && menhO(HOI))
  add('thuyTrung', M('Thái Âm') && menhO(TY))
  add('nguyetSinh', where['Thái Âm'] === TY && at(cung['Điền Trạch'], 'Thái Âm'), 'Điền Trạch')
  const minhChau = menhO(MUI) && where['Thái Dương'] === MAO && where['Thái Âm'] === HOI
  const vcd = palaces[menh].majors.length === 0
  const haiSang = within(chieu, 'Thái Dương', 'Thái Âm')
  add('minhChau', minhChau)
  add('nhatNguyetMinh', !minhChau && haiSang && sang('Thái Dương') && sang('Thái Âm') && where['Thái Dương'] !== where['Thái Âm'])
  add('nhatNguyetGiap', within(r.giap, 'Thái Dương', 'Thái Âm') && where['Thái Dương'] !== where['Thái Âm'])
  const dien = cung['Điền Trạch']
  add('nhatNguyetChieuBich', MO.includes(dien) && within([dien, related(dien).xung], 'Thái Dương', 'Thái Âm'), 'Điền Trạch')
  add('nhatNguyetVCD', !minhChau && vcd && haiSang)
  add('nhatNguyetTang', within(chieu, 'Thái Dương', 'Thái Âm', 'Cự Môn') && ham('Thái Dương') && ham('Thái Âm'))
  add('nguyetDan', M('Thái Âm') && menhO(DAN))

  const quanThan = M('Tử Vi', 'Tả Phù', 'Hữu Bật') && within(chieu, 'Vũ Khúc', 'Thiên Tướng')
  add('quanThan', quanThan)
  add('phuBat', !quanThan && M('Tử Vi') && within(chieu, 'Tả Phù', 'Hữu Bật'))
  add('taHuuMo', menhO(...MO) && M('Tả Phù', 'Hữu Bật'))
  add('toaQuy', (M('Thiên Khôi') || M('Thiên Việt')) && opposite('Thiên Khôi', 'Thiên Việt'))
  add('tamHoa', ['Lộc', 'Quyền', 'Khoa'].every((h) => chieu.includes(hoaAt(h))))

  add('thatSat', M('Thất Sát') && menhO(DAN, THAN, TY, NGO))
  add('thamHoa', M('Tham Lang', 'Hỏa Tinh') && menhO(...MO))
  add('thamLinh', M('Tham Lang', 'Linh Tinh') && menhO(...MO))
  add('kinhMieu', M('Kình Dương') && menhO(...MO))
  add('thatSatQuan', at(cung['Quan Lộc'], 'Thất Sát') && ['M', 'V'].includes(star('Thất Sát').bright), 'Quan Lộc')
  add('nhatXuong', at(cung['Quan Lộc'], 'Thái Dương', 'Văn Xương') && sang('Thái Dương'), 'Quan Lộc')
  add('maLuong', M('Thiên Mã', 'Thiên Lương'))
  const maKhong = chieu.includes(where['Thiên Mã']) && empty(where['Thiên Mã'])
  const locMa = where['Lộc Tồn'] === where['Thiên Mã'] || hoaAt('Lộc') === where['Thiên Mã']
  add('locMaMenh', M('Thiên Mã') && locMa && !maKhong)
  add('thienMa', M('Thiên Mã') && !locMa && !maKhong && !M('Thiên Lương'))
  add('khocHu', M('Thiên Khốc', 'Thiên Hư') && menhO(TY, NGO))

  add('locMaDi', at(cung['Thiên Di'], 'Thiên Mã', 'Lộc Tồn') && !maKhong, 'Thiên Di')
  const tai = cung['Tài Bạch']
  const taiChieu = [tai, ...related(tai).tamHop, related(tai).xung]
  add('taiCuTai', ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc'].some((n) => at(tai, n)) && ['Khoa', 'Quyền'].every((h) => taiChieu.includes(hoaAt(h))), 'Tài Bạch')
  add('locTai', at(tai, 'Lộc Tồn'), 'Tài Bạch')
  add('locDien', at(dien, 'Lộc Tồn'), 'Điền Trạch')
  add('cuCoDien', at(dien, 'Cự Môn', 'Thiên Cơ'), 'Điền Trạch')
  add('songHao', menhO(MAO, DAU) && (M('Đại Hao') || M('Tiểu Hao')))
  add('locNo', at(cung['Nô Bộc'], 'Lộc Tồn') || hoaAt('Lộc') === cung['Nô Bộc'], 'Nô Bộc')
  add('nguyetKhucThe', at(cung['Phu Thê'], 'Thái Âm', 'Văn Khúc') && sang('Thái Âm'), 'Phu Thê')
  add('phuTat', at(cung['Tật Ách'], 'Thiên Phủ'), 'Tật Ách')

  add('tuTham', M('Tử Vi', 'Tham Lang'))
  add('cuMon', M('Cự Môn') && menhO(THIN, TUAT))
  add('kinhLuc', M('Kình Dương', 'Lực Sĩ'))
  add('maKhong', maKhong)
  add('locKhongKiep', (M('Lộc Tồn') || hoaAt('Lộc') === menh) && (M('Địa Không') || M('Địa Kiếp')))
  add('liemKhong', M('Liêm Trinh') && empty(menh))
  return out
}

import * as canchi from '../../src/lib/canchi.js'
import * as almanac from '../../src/lib/almanac.js'
import { PALACES, SHORT } from '../../src/lib/chart.js'
import * as stars from '../../src/data/stars.js'
import * as readings from '../../src/data/palaceReadings.js'
import * as terms from '../../src/data/terms.js'
import * as plain from '../../src/data/plain.js'
import { flatten } from '../../src/lib/flat.js'

export { flatten }

// Danh sách các bộ câu chữ của trang được đưa vào bảng NoiDung.LoiGiai, kèm mô tả.
// file: đường dẫn trong thư mục src của frontend. name: tên biến được export.
// Thuộc phần giao diện theo mệnh đang làm, chưa có thì bỏ qua
const OPTIONAL = ['data/themes.js', 'data/traits.js']

export const GROUPS = [
  // Giải nghĩa bằng lời thường (phần VIP)
  ['data/plain.js', 'PLAIN_SELF', 'Chính tinh ở Mệnh: biệt danh, câu tóm, đời thường, điều giúp đi xa'],
  ['data/plain.js', 'PLAIN_BORROWED', 'Câu cho người Mệnh không có chính tinh'],
  ['data/plain.js', 'TOPIC_STAR', 'Công việc, tiền bạc, tình cảm theo chính tinh: kết luận, nên, tránh'],
  ['data/plain.js', 'TONE_LINE', 'Mức thuận của từng cung: 0 thuận, 1 đan xen, 2 khó'],
  ['data/plain.js', 'ADVICE', 'Lời khuyên nên và tránh cho các cung không có bảng riêng theo sao'],
  ['data/plain.js', 'LUCK_AT', 'Nơi dễ có lợi nhất (0) và nơi cần để tâm nhất (1) theo cung'],
  ['data/plain.js', 'FOCUS_AT', 'Trọng tâm một giai đoạn theo cung: điều thường xảy ra, việc nên làm'],
  ['data/plain.js', 'STAGE_TONE', 'Câu nhận xét giai đoạn 10 năm: thuận, đan xen, khó'],
  ['data/plain.js', 'YEAR_TONE', 'Câu nhận xét một năm: thuận, đan xen, khó'],
  ['data/plain.js', 'CHILD_FOCUS', 'Trọng tâm giai đoạn cho người chưa đủ 18 tuổi'],
  ['data/plain.js', 'CHILD_LUCK', 'Nơi có lợi và nơi cần để tâm cho người chưa đủ 18 tuổi'],
  // Vận hạn từng tháng
  ['data/months.js', 'MONTH_AT', 'Vận tháng theo cung: chuyện chính, lời khuyên khi thuận, bình thường, khó'],
  ['data/months.js', 'MONTH_GAIN', 'Tin tốt trong tháng theo cung có Hóa Lộc'],
  ['data/months.js', 'MONTH_WATCH', 'Điều cần để ý trong tháng theo cung có Hóa Kỵ'],
  ['data/months.js', 'CHILD_MONTH', 'Vận tháng cho người chưa đủ 18 tuổi'],
  ['data/months.js', 'CHILD_GAIN', 'Tin tốt trong tháng cho người chưa đủ 18 tuổi'],
  ['data/months.js', 'CHILD_WATCH', 'Điều cần để ý trong tháng cho người chưa đủ 18 tuổi'],
  // Hợp tuổi
  ['data/match.js', 'KINDS', 'Các kiểu xem hợp tuổi'],
  ['data/match.js', 'CHI_TEXT', 'Quan hệ hai tuổi con giáp: điểm, lời thường, tên gọi trong nghề'],
  ['data/match.js', 'CAN_TEXT', 'Quan hệ hai thiên can: điểm, lời thường, tên gọi trong nghề'],
  ['data/match.js', 'MENH_TEXT', 'Ngũ hành bản mệnh hai người: điểm, lời thường'],
  ['data/match.js', 'MENH_EASE', 'Ngoại lệ nạp âm: mệnh không sợ hoặc mừng khi bị khắc'],
  ['data/match.js', 'PAIR_NOTE', 'Ghi chú thiên hợp địa hợp, thiên khắc địa xung, gốc vững'],
  ['data/match.js', 'PHI_TEXT', 'Cung phi bát trạch khi về chung một nhà: điểm, lời thường'],
  ['data/match.js', 'TEMPER', 'Kiểu tính cách theo chính tinh'],
  ['data/match.js', 'TEMPER_NAME', 'Tên bốn kiểu tính cách'],
  ['data/match.js', 'TEMPER_PAIR', 'Hai kiểu tính cách ghép đôi: điểm, lời thường'],
  ['data/match.js', 'VERDICTS', 'Kết luận hợp tuổi theo mức và theo kiểu xem'],
  ['data/match.js', 'TODO', 'Ba việc giúp hai người thuận hơn, theo kiểu xem'],
  // Việc thiện
  ['data/kindness.js', 'GOOD_DEED', 'Việc thiện nên làm theo cung cần để ý'],
  ['data/kindness.js', 'CHILD_DEED', 'Việc thiện cho người chưa đủ 18 tuổi'],
  ['data/kindness.js', 'KIND_NOTE', 'Câu nhắc dưới khung việc thiện'],
  ['data/kindness.js', 'YEAR_HAN', 'Năm tuổi và năm xung cả can lẫn chi: tiêu đề, lời nhắc'],
  ['data/kindness.js', 'CHILD_HAN', 'Lời nhắc năm hạn cho người chưa đủ 18 tuổi'],
  // Luận giải lá số
  ['data/stars.js', 'MAJOR_PROFILE', 'Hồ sơ chính tinh: nét cốt lõi, điểm mạnh, điểm yếu'],
  ['data/stars.js', 'HOA_NAMES', 'Tên tứ hóa'],
  ['data/stars.js', 'BRIGHT_LABEL', 'Tên các mức độ sáng của sao'],
  ['data/terms.js', 'SYMBOLS', 'Giải thích ký hiệu trong ô lá số'],
  ['data/traits.js', 'HANH_TRAIT', 'Nét tính cách theo hành của mệnh'],
  ['data/traits.js', 'STAR_TRAIT', 'Nét tính cách theo chính tinh ở Mệnh'],
  ['data/patterns.js', 'PATTERN', 'Cách cục trong lá số: 0 tên, 1 lời giải thích'],
  ['data/talents.js', 'TALENT_GROUP', 'Tên các nhóm năng khiếu'],
  ['data/talents.js', 'TALENT', 'Năng khiếu và sở trường: 0 nhãn, 1 lời giải thích'],
  ['data/cautions.js', 'CAUTION', 'Điều nên chuẩn bị trước: old sách xưa, now đời nay, calm khi không có dấu hiệu, todo việc nên làm'],
  ['data/cautions.js', 'CAUTION_SIGN', 'Lời nhắc riêng khi lá số có dấu hiệu'],
  ['lib/reading.js', 'SETS', 'Các cặp phụ tinh luận chung'],
  ['lib/reading.js', 'HOA_TEXT', 'Ý nghĩa tứ hóa trong luận giải'],
  ['lib/reading.js', 'MENH_CUC', 'Quan hệ Mệnh và Cục'],
  ['lib/reading.js', 'THAN_CU', 'Ý nghĩa cung an Thân'],
  ['lib/reading.js', 'THEME', 'Chủ đề của từng cung khi đại vận, tiểu vận đi qua'],
  ['lib/reading.js', 'TONE_TEXT', 'Câu nhận xét mức thuận của vận'],
  ['lib/reading.js', 'MINOR_W', 'Trọng số phụ tinh khi chấm điểm cung'],
  ['lib/reading.js', 'HOA_W', 'Trọng số tứ hóa khi chấm điểm cung'],
  ['lib/reading.js', 'BRIGHT_W', 'Trọng số độ sáng khi chấm điểm cung'],
  ['lib/reading.js', 'TONE_CUTS', 'Ngưỡng điểm để xếp thuận, đan xen, khó'],
  // Lịch vạn niên
  ['lib/almanac.js', 'ACTIVITIES', 'Các việc xem ngày trong lịch'],
  ['lib/almanac.js', 'DUONG_CONG', 'Ngày Dương Công kỵ theo tháng âm lịch'],
  ['lib/almanac.js', 'WEEKDAYS', 'Tên các ngày trong tuần'],
  // Giao diện và thông tin trang
  ['data/themes.js', 'THEMES', 'Giao diện theo mệnh nạp âm: thư mục tranh, màu, số đo'],
  ['data/site.js', 'SITE', 'Tên và địa chỉ trang'],
  ['data/sources.js', 'BOOK', 'Sách tham khảo'],
  ['data/sources.js', 'BOOK_TUVI', 'Sách tham khảo cho phần cách cục'],
  ['data/sources.js', 'BOOK_TONGHOP', 'Sách tham khảo cho phần năng khiếu và điều nên chuẩn bị'],
  // Phi hóa
  ['data/flying.js', 'FLY_SOURCE', 'Phi hóa: cung phát và tên mục'],
  ['data/flying.js', 'FLY_LABEL', 'Phi hóa: nhãn đứng trước tên lĩnh vực'],
  ['data/flying.js', 'FLY', 'Phi hóa: lời giải theo nguồn, hóa, cung nhận'],
  ['data/flying.js', 'FLY_NOTE', 'Phi hóa: lời khi Lộc và Kỵ cùng một cung'],
  ['data/sources.js', 'BOOK_HALAC', 'Sách tham khảo cho phần phi hóa'],
  // Trang so sánh sách
  ['data/books.js', 'BOOK_POINTS', 'So sánh sách: các ý chính'],
  ['data/books.js', 'BOOK_TABLES', 'So sánh sách: các bảng (title tên, note lời dẫn, head tiêu đề cột, rows các dòng)'],
  ['data/books.js', 'BOOK_LIMITS', 'So sánh sách: giới hạn'],
].map(([file, name, about]) => ({ file, name, about, optional: OPTIONAL.includes(file) }))

const { CAN, CHI, CHI_HANH, NAP_AM, TIET, HOURS } = canchi
const CAN_HANH = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy']
const amDuong = (i) => (i % 2 ? 'Âm' : 'Dương')
const list = (a) => a.join(', ')

// Các bảng danh mục: [tên bảng, các cột {tên: kiểu SQL}, các dòng]
export const buildTables = () => [
  ['ThienCan', { Id: 'tinyint', Ten: 'nvarchar(10)', AmDuong: 'nvarchar(5)', Hanh: 'nvarchar(5)', HuongHyThan: 'nvarchar(20)', HuongTaiThan: 'nvarchar(20)' },
    CAN.map((Ten, Id) => ({ Id, Ten, AmDuong: amDuong(Id), Hanh: CAN_HANH[Id], HuongHyThan: almanac.HY_THAN[Id % 5], HuongTaiThan: almanac.TAI_THAN[Id] }))],
  ['DiaChi', { Id: 'tinyint', Ten: 'nvarchar(10)', AmDuong: 'nvarchar(5)', Hanh: 'nvarchar(5)' },
    CHI.map((Ten, Id) => ({ Id, Ten, AmDuong: amDuong(Id), Hanh: CHI_HANH[Id] }))],
  ['LucThapHoaGiap', { Id: 'tinyint', Can: 'nvarchar(10)', Chi: 'nvarchar(10)', NapAm: 'nvarchar(30)', Hanh: 'nvarchar(5)', NghiaNapAm: 'nvarchar(100)' },
    Array.from({ length: 60 }, (_, Id) => {
      const NapAm = NAP_AM[Id >> 1]
      return { Id, Can: CAN[Id % 10], Chi: CHI[Id % 12], NapAm, Hanh: canchi.hanhOf(NapAm), NghiaNapAm: terms.NAP_AM_INFO[NapAm] ?? null }
    })],
  ['GioSinh', { Id: 'tinyint', Chi: 'nvarchar(10)', Ten: 'nvarchar(100)' }, HOURS.map((h) => ({ Id: h.id, Chi: CHI[h.chi], Ten: h.label }))],
  ['TietKhi', { Id: 'tinyint', Ten: 'nvarchar(20)', KinhDoMatTroi: 'smallint' }, TIET.map((Ten, Id) => ({ Id, Ten, KinhDoMatTroi: Id * 15 }))],
  ['Sao', { Ten: 'nvarchar(30)', Hanh: 'nvarchar(5)', Nhom: 'nvarchar(10)', AmDuong: 'nvarchar(5)', HienKhiGon: 'bit', YNghia: 'nvarchar(500)' },
    Object.entries(stars.STAR_INFO).map(([Ten, [Hanh, Nhom, YNghia]]) => ({
      Ten, Hanh, Nhom, YNghia,
      AmDuong: Nhom === 'chinh' ? (stars.YANG_STARS.has(Ten) ? 'Dương' : 'Âm') : null,
      HienKhiGon: Nhom === 'chinh' || stars.KEY_MINORS.has(Ten),
    }))],
  ['DoSangSao', { Sao: 'nvarchar(30)', Cung: 'nvarchar(10)', ThuTuCung: 'tinyint', Ma: 'nvarchar(2)', DoSang: 'nvarchar(10)' },
    // Dấu cách trong mã nguồn là cung không xét độ sáng
    Object.entries(stars.BRIGHT).flatMap(([Sao, s]) => [...s].map((Ma, i) => ({ Sao, Cung: CHI[i], ThuTuCung: i, Ma, DoSang: stars.BRIGHT_LABEL[Ma] })).filter((r) => r.DoSang))],
  ['TuHoa', { Can: 'nvarchar(10)', Hoa: 'nvarchar(10)', Sao: 'nvarchar(30)' },
    stars.TU_HOA.flatMap((row, c) => row.map((Sao, h) => ({ Can: CAN[c], Hoa: stars.HOA_NAMES[h], Sao })))],
  ['Cung', { ThuTu: 'tinyint', Ten: 'nvarchar(20)', TenNgan: 'nvarchar(10)', YNghia: 'nvarchar(300)', TenDoiThuong: 'nvarchar(50)', TenChoTreEm: 'nvarchar(50)' },
    PALACES.map((Ten, ThuTu) => ({ ThuTu, Ten, TenNgan: SHORT[ThuTu], YNghia: readings.PALACE_INFO[Ten], TenDoiThuong: plain.AREA[Ten], TenChoTreEm: plain.CHILD_AREA[Ten] ?? null }))],
  ['ChinhTinhTaiCung', { Sao: 'nvarchar(30)', Cung: 'nvarchar(20)', LoiGiai: 'nvarchar(500)', LoiThuongKhiSang: 'nvarchar(500)', LoiThuongKhiToi: 'nvarchar(500)' },
    Object.entries(readings.MAJOR_AT).flatMap(([Sao, texts]) => texts.map((LoiGiai, i) => {
      const alt = plain.PLAIN_AT[Sao]?.[i]
      return { Sao, Cung: PALACES[i], LoiGiai, LoiThuongKhiSang: alt?.[0] ?? null, LoiThuongKhiToi: alt?.[1] ?? null }
    }))],
  ['TrangSinh', { ThuTu: 'tinyint', Ten: 'nvarchar(20)', GiaiDoan: 'nvarchar(300)', AnhHuong: 'nvarchar(300)' },
    Object.entries(terms.TRANG_SINH_INFO).map(([Ten, [GiaiDoan, AnhHuong]], ThuTu) => ({ ThuTu, Ten, GiaiDoan, AnhHuong }))],
  ['TrucNgay', { ThuTu: 'tinyint', Ten: 'nvarchar(10)', ViecNen: 'nvarchar(300)', ViecKieng: 'nvarchar(300)' },
    almanac.TRUC.map(([Ten, nen, kieng], ThuTu) => ({ ThuTu, Ten, ViecNen: list(nen), ViecKieng: list(kieng) }))],
  ['ThanTrucNgay', { ThuTu: 'tinyint', Ten: 'nvarchar(20)', HoangDao: 'bit' }, almanac.THAN.map(([Ten, good], ThuTu) => ({ ThuTu, Ten, HoangDao: !!good }))],
  ['NhiThapBatTu', { ThuTu: 'tinyint', Ten: 'nvarchar(10)' }, almanac.TU.map((Ten, ThuTu) => ({ ThuTu, Ten }))],
  ['NgayLe', { Lich: 'nvarchar(10)', Ngay: 'varchar(5)', Ten: 'nvarchar(100)' },
    [...Object.entries(almanac.LE_AM).map(([Ngay, Ten]) => ({ Lich: 'Âm lịch', Ngay, Ten })), ...Object.entries(almanac.LE_DUONG).map(([Ngay, Ten]) => ({ Lich: 'Dương lịch', Ngay, Ten }))]],
]

// Mọi câu chữ còn lại vào bảng LoiGiai
export async function buildGroups() {
  const loaded = await Promise.all(GROUPS.map(async (g) => {
  let mod
  try {
    mod = await import(`../../src/${g.file}`)
  } catch (e) {
    if (g.optional && e.code === 'ERR_MODULE_NOT_FOUND') return console.log(`Bỏ qua ${g.name}: chưa có src/${g.file}`)
    throw e
  }
  if (!(g.name in mod)) throw new Error(`Không thấy ${g.name} trong ${g.file}`)
  return { ...g, rows: flatten(mod[g.name]).map((r) => ({ Nhom: g.name, ...r })) }
}))
  return loaded.filter(Boolean)
}

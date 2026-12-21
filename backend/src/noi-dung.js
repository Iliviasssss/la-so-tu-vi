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
].map(([file, name, about]) => ({ file, name, about, optional: OPTIONAL.includes(file) }))

// Trải một giá trị lồng nhau thành các dòng {Khoa1, Khoa2, Khoa3, ThuTu, NoiDung, So}.
// Chỉ số cuối cùng của mảng thành ThuTu, các khóa còn lại thành Khoa1..Khoa3.
export function flatten(value) {
  const rows = []
  const walk = (v, path) => {
    if (v instanceof Set) v = [...v]
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, [...path, i]))
    if (v && typeof v === 'object') return Object.entries(v).forEach(([k, x]) => walk(x, [...path, k]))
    const last = path.at(-1)
    const order = typeof last === 'number' ? last : null
    const keys = (order === null ? path : path.slice(0, -1)).map(String)
    const [Khoa1 = null, Khoa2 = null, ...rest] = keys
    rows.push({
      Khoa1, Khoa2, Khoa3: rest.length ? rest.join(' / ') : null, ThuTu: order,
      NoiDung: typeof v === 'string' ? v : null,
      So: typeof v === 'number' ? v : typeof v === 'boolean' ? Number(v) : null,
    })
  }
  walk(value, [])
  return rows
}

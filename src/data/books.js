// So sánh các sách tử vi đã dùng để đối chiếu. Chỉ tóm ý, không chép nguyên văn. "tr." là số trang của bản PDF đã đọc.
export const BOOK_POINTS = [
  'Trang này an sao theo Tân Biên. Độ sáng của 31 sao có trong bảng của sách đều trùng với trang.',
  'Bốn cuốn bổ sung cho nhau: Tân Biên để lập lá số và xem từng cung, Toàn Thư để xem cách cục, Tổng Hợp để xem theo chủ đề đời sống, Hà Lạc để xem các cung tác động lên nhau ra sao.',
  'Các sách khác nhau nhiều nhất ở độ sáng của sao, cách hiểu Tuần, Triệt và mức độ coi trọng Tứ Hóa.',
  'Tứ Hóa của tuổi Canh có nhiều trường phái. Trang theo Tân Biên và Hà Lạc: Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ.',
]

const BOOKS = ['Tân Biên', 'Toàn Thư', 'Tổng Hợp', 'Hà Lạc']

// Mỗi bảng: tên, lời dẫn, tiêu đề cột, các dòng (ô đầu là tên dòng)
export const BOOK_TABLES = {
  sach: {
    title: 'Bốn cuốn sách',
    note: 'Cuốn Dự đoán theo Tứ Trụ của Thiệu Vĩ Hoa không nằm trong bảng, vì Tứ Trụ là môn khác: xem theo can chi của năm, tháng, ngày, giờ, không an sao vào 12 cung. Trang chỉ dùng cuốn đó cho phần hợp tuổi và năm tuổi.',
    head: ['', ...BOOKS],
    rows: [
      ['Tên đầy đủ', 'Tử Vi Đẩu Số Tân Biên', 'Tử Vi Đẩu Số Toàn Thư', 'Tử Vi Tổng Hợp', 'Hà Lạc phái Tử Vi, Huyền bí tập'],
      ['Tác giả', 'Vân Đằng Thái Thứ Lang', 'Ghi là Hi Di Trần Đoàn, La Hồng Tiên biên soạn. Vũ Tài Lục dịch và bình chú', 'Nguyễn Phát Lộc', 'Phương Ngoại Nhân (Đài Loan), Bàng Ngọc Long chỉnh lý'],
      ['Kiểu sách', 'Sách học, đi từng bước', 'Phú cổ kèm lời bình', 'Nghiên cứu theo chủ đề', 'Ghi chép dạy học, nhiều ví dụ ngắn'],
      ['Dạy an sao', 'Đủ, có bảng và lá số mẫu', 'Bỏ qua, vì đã có nhiều sách làm kỹ (tr. 15)', 'Không dạy, dẫn sang cuốn Tử Vi Hàm Số', 'Không thấy dạy, coi như người đọc đã biết'],
      ['Mạnh nhất ở', 'Từng sao tại từng cung, vận hạn', 'Cách cục, thơ phú, sao nhập hạn', 'Nghề nghiệp, học hành, tiền bạc, vợ chồng', 'Tứ Hóa bay từ cung này sang cung kia'],
      ['Yếu ở', 'Lời đoán nặng, bảng có lỗi in', 'Nhiều chỗ tối nghĩa, người dịch cũng thừa nhận (tr. 8)', 'Dài, phải biết căn bản trước', 'Bản đã đọc do máy dịch (tr. 77), nhiều câu khó hiểu'],
    ],
  },
  lapLaSo: {
    title: 'Khác nhau về cách lập lá số',
    note: 'Chỗ đáng để ý nhất là đại hạn: hai cách tính lệch nhau tới 10 năm.',
    head: ['Điểm', ...BOOKS, 'Trang này'],
    rows: [
      ['Số sao', 'Mô tả 85 mục, nhiều mục gồm hai ba sao', '85 sao theo bản Trung Hoa, 104 theo Việt Nam (tr. 16)', '111 sao (tr. 77)', 'Không có bảng đầy đủ', '111 sao'],
      ['Đại hạn bắt đầu', 'Nêu hai cách, chuộng cách từ cung Mệnh (tr. 20, 21)', 'Nêu hai phái, không kết luận (tr. 96)', 'Xem ở cung ghi số thập niên (tr. 115)', 'Không thấy nói', 'Từ cung Mệnh'],
      ['Tiểu hạn', 'Theo chi năm sinh, nam thuận, nữ nghịch (tr. 22)', 'Cùng cung khởi (tr. 96)', 'Dẫn sang Hàm Số', 'Cũng nam thuận, nữ nghịch, nhưng cho rằng xem lưu niên chính xác hơn (tr. 19)', 'Như Tân Biên'],
      ['Hạn tháng, ngày, giờ', 'Nêu ba cách tính hạn tháng (tr. 23)', 'Không thấy nói', 'Dùng hạn tháng, không tin hạn ngày và hạn giờ (tr. 115)', 'Khuyên dùng cả hạn ngày và hạn giờ để tự kiểm chứng (tr. 38)', 'Hạn tháng theo cách đầu của Tân Biên'],
      ['Sinh tháng nhuận', 'Không thấy nói', 'Không thấy nói', 'Tính như tháng thường (tr. 18)', 'Không thấy nói', 'Từ ngày 16 tính sang tháng sau'],
      ['Cung chiếu', 'Tam hợp, xung chiếu, nhị hợp (tr. 18 đến 20)', 'Tam hợp và xung chiếu (tr. 16)', 'Có cả nhị hợp, nhưng coi là yếu nhất (tr. 64, 67)', 'Tam hợp và xung chiếu. Hóa Kỵ chú ý nhất cung xung (tr. 2, 44)', 'Tam hợp và xung chiếu'],
    ],
  },
  tuHoa: {
    title: 'Tứ Hóa tuổi Canh: mỗi phái một cách',
    note: 'Áp dụng cho người sinh các năm 1950, 1960, 1970, 1980, 1990, 2000, 2010 và cho hạn các năm Canh như 2030. Hóa Lộc ở Thái Dương và Hóa Quyền ở Vũ Khúc thì các cách dưới đây giống nhau. Với chín can còn lại, những chỗ tìm thấy trong sách Hà Lạc đều khớp với trang.',
    head: ['Nguồn', 'Hóa Khoa', 'Hóa Kỵ'],
    rows: [
      ['Tân Biên (tr. 14)', 'Thái Âm', 'Thiên Đồng'],
      ['Hà Lạc (tr. 52)', 'Thái Âm', 'Thiên Đồng'],
      ['tuvi.vn, cách mặc định', 'Thái Âm', 'Thiên Đồng'],
      ['Trang này', 'Thái Âm', 'Thiên Đồng'],
      ['tuvi.vn, lựa chọn Mân Phái', 'Thiên Đồng', 'Thái Âm'],
      ['tuvi.vn, lựa chọn V.Đ.Chi', 'Thiên Phủ', 'Thiên Đồng'],
      ['tuvi.vn, lựa chọn Bắc Phái', 'Thiên Đồng', 'Thiên Tướng'],
    ],
  },
  doSang: {
    title: 'Khác nhau về độ sáng của sao',
    note: 'Đây là những chỗ hai sách nói trái nhau rõ nhất. Trang theo cột Tân Biên. Tổng Hợp và Hà Lạc không có bảng độ sáng để so.',
    head: ['Sao', 'Tân Biên (tr. 33 đến 42)', 'Toàn Thư'],
    rows: [
      ['Tử Vi', 'Tý, Hợi: bình hòa', 'Tý, Hợi: vượng (tr. 21)'],
      ['Thiên Cơ', 'Sửu, Mùi: đắc. Tỵ: vượng', 'Sửu, Mùi: hãm. Tỵ: bình thường (tr. 24)'],
      ['Vũ Khúc', 'Tỵ, Hợi: hãm', 'Tỵ, Hợi: bình thường (tr. 27)'],
      ['Liêm Trinh', 'Thìn, Tuất: miếu', 'Thìn, Tuất: bình thường (tr. 29)'],
      ['Thiên Phủ', 'Thân: miếu. Sửu: bình hòa', 'Thân: bình thường. Sửu: miếu (tr. 30)'],
      ['Tham Lang', 'Tý, Ngọ: hãm', 'Tý, Ngọ: vượng (tr. 32)'],
      ['Thất Sát', 'Mão, Dậu: hãm', 'Mão, Dậu: bình thường, không có nơi hãm (tr. 39)'],
      ['Văn Xương, Văn Khúc', 'Tuất: đắc', 'Tuất: hãm (tr. 41, 43)'],
    ],
  },
  luan: {
    title: 'Khác nhau về cách luận',
    note: '',
    head: ['Điểm', ...BOOKS],
    rows: [
      ['Tuần, Triệt', 'Sao sáng gặp thì mờ đi. Nhật, Nguyệt hãm gặp thì sáng lên (tr. 35, 36)', 'Bản gốc chỉ coi là xấu. Phần hóa giải là của người Việt (tr. 57)', 'Đảo nghĩa sao cùng cung, không lan sang cung chiếu (tr. 89, 91)', 'Gần như không dùng, chỉ nhắc khi nói về Thiên Mã (tr. 16)'],
      ['Mệnh không có chính tinh', 'Xem sao xung chiếu và các sao phụ (tr. 32)', 'Mượn sao cung xung chiếu làm chủ (tr. 18)', 'Cần thêm Tuần, Triệt, Thiên Không, Địa Không và Nhật Nguyệt sáng (tr. 89)', 'Xem chính tinh ở cung Thiên Di (tr. 7)'],
      ['Mệnh và Thân', 'Trước 30 tuổi xem Mệnh, sau đó xem Thân (tr. 52)', 'Không thấy mốc chung', 'Cũng lấy mốc khoảng 30 (tr. 24, 31)', 'Không thấy mốc chung'],
      ['Mệnh so với hạn', 'Hạn tốt quan trọng hơn Mệnh, Thân tốt (tr. 249)', 'Tùy sao nhập hạn (tr. 96 trở đi)', 'Hạn lớn khó lấn át Mệnh, Thân (tr. 116)', 'Ghép lá số gốc với đại hạn và năm, xem Hóa Kỵ rơi vào đâu (tr. 44)'],
      ['Cung Phúc Đức', 'Chi phối cả 11 cung còn lại (tr. 132)', 'Không thấy nhấn mạnh như vậy', 'Rất quan trọng, gồm cả phúc do mình tạo ra (tr. 58)', 'Dùng can của cung này để xem đời sống lúc về già (tr. 38)'],
      ['Khi gặp chỗ xấu', 'Chủ yếu nêu lời đoán', 'Chủ yếu nêu lời đoán', 'Bàn cả phúc do mình tạo ra (tr. 58)', 'Khuyên bố thí, lặng lẽ làm việc thiện (tr. 2, 23)'],
    ],
  },
  phiHoa: {
    title: 'Phi hóa: điểm riêng của phái Hà Lạc',
    note: 'Mỗi cung có một can. Can đó cho bốn sao hóa Lộc, Quyền, Khoa, Kỵ, và bốn hóa này "bay" tới cung đang chứa các sao ấy. Nhờ vậy người xem biết cung nào đang tác động lên cung nào. Trên lá số, bạn chọn "Phi hóa" ở mục đường nối rồi bấm vào một cung để thấy đường bay.',
    head: ['Hóa hoặc quy tắc', 'Hiểu theo lời thường'],
    rows: [
      ['Hóa Lộc', 'Nơi mình dành tình cảm và sự quan tâm, dễ có duyên và thuận lợi (tr. 38, 44)'],
      ['Hóa Quyền', 'Nơi mình muốn làm chủ, bỏ nhiều sức, cũng dễ tranh phần hơn (tr. 44)'],
      ['Hóa Khoa', 'Nơi mọi việc êm hơn, dễ có người giúp (tr. 44)'],
      ['Hóa Kỵ', 'Nơi mình hay vướng bận, khó buông (tr. 38, 44)'],
      ['Lộc và Kỵ chung một cung', 'Phái này coi như gặp Kỵ hai lần: cố nhiều mà khó thấy kết quả (tr. 1, 2)'],
      ['Lộc đến sau nơi có Kỵ', 'Chỗ vướng được gỡ hoặc nhẹ đi (tr. 2)'],
      ['Tự hóa', 'Hóa rơi lại chính cung phát ra. Người xem tìm thêm cung nhận hóa còn lại để biết giai đoạn mở lối hay hao hụt (tr. 3)'],
    ],
  },
  menhKy: {
    title: 'Ví dụ: Hóa Kỵ của cung Mệnh bay tới đâu',
    note: 'Các ý dưới đây lấy từ trang 33 của sách Hà Lạc, viết lại cho nhẹ. Hóa Kỵ không chỉ có mặt xấu: nó cũng cho biết bạn đặt tâm sức ở đâu.',
    head: ['Bay tới cung', 'Bạn thường'],
    rows: [
      ['Phu Thê', 'Hay lo lắng cho người bạn đời. Nên hỏi han thay vì đoán ý.'],
      ['Tài Bạch', 'Kiếm tiền vất vả và giữ tiền kỹ. Nên có kế hoạch chi tiêu để bớt căng.'],
      ['Quan Lộc', 'Cẩn thận, giỏi chuyên môn, việc gì cũng muốn tự tay làm. Nên tập giao bớt việc.'],
      ['Điền Trạch', 'Gắn với nhà cửa, thích ở nhà hơn ra ngoài.'],
      ['Phúc Đức', 'Dễ mải mê với sở thích riêng. Nên đặt giới hạn thời gian và tiền bạc.'],
      ['Thiên Di', 'Thích đi đây đi đó, nhưng ra ngoài dễ gặp chuyện thị phi. Nên giữ lời ăn tiếng nói.'],
    ],
  },
  loiIn: {
    title: 'Chỗ bảng in của Tân Biên chưa chắc đúng',
    note: 'Ở ba dòng đầu, lá số mẫu của chính cuốn sách cho kết quả khác với bảng.',
    head: ['Chỗ', 'Bảng in', 'Lá số mẫu trong sách', 'Trang này'],
    rows: [
      ['Hỏa Tinh, tuổi Hợi Mão Mùi (tr. 11)', 'Khởi từ Dần', 'Khởi từ Dậu (tr. 273, 275)', 'Dậu, theo lá số mẫu'],
      ['Hóa Quyền, tuổi Tân (tr. 14)', 'Thiên Lương', 'Thái Dương (tr. 273, 275)', 'Thái Dương, theo lá số mẫu'],
      ['Lưu Hà, tuổi Tân (tr. 16)', 'Mão', 'Thìn (tr. 273, 275)', 'Mão, theo bảng. Chưa rõ bên nào đúng'],
      ['Triệt, tuổi Canh (tr. 17)', 'Ngọ, Mùi', 'Không có. Câu ví dụ lại ghi Thân, Dậu', 'Ngọ, Mùi, theo bảng'],
    ],
  },
}

export const BOOK_LIMITS = [
  'Phần an sao và độ sáng được đối chiếu kỹ. Phần luận chỉ so các quy tắc chung, không so từng câu.',
  '"Không thấy nói" nghĩa là tìm trong bản PDF không ra, chưa chắc sách giấy không có.',
  'Sách Hà Lạc là bản dịch máy, nên có thể có chỗ hiểu chưa đúng ý tác giả.',
  'Bản so sánh cho biết các sách giống và khác nhau ở đâu, không chứng minh cách nào đoán đúng hơn.',
]

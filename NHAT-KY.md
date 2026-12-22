# Nhật ký dự án Lá số Tử Vi

Ghi lại những gì đã làm, mới nhất ở trên. Trang web: https://iliviasssss.github.io/la-so-tu-vi/

## 22/12/2026

### Thêm lời giải phi hóa cho từng lá số
- Phần giải nghĩa VIP có thêm mục "Tâm sức, công việc và tiền bạc đi về đâu", nằm sau "Năng khiếu và sở trường".
- Cách đọc: can của cung Mệnh, Quan Lộc, Tài Bạch cho các hóa bay sang cung khác. Mệnh đọc cả bốn hóa, Quan Lộc và Tài Bạch đọc Lộc và Kỵ. Tổng cộng 96 lời, thêm một lời khi Lộc và Kỵ cùng tới một cung.
- Ý tham khảo sách Hà Lạc phái (tr. 32 đến 38), viết lại cho nhẹ. Lời về Hóa Kỵ luôn kết bằng một việc làm được. Bỏ các câu về bệnh tật, chuyện chăn gối và lời khắt khe với phụ nữ.
- Người chưa đủ 18 tuổi không có mục này.
- Nội dung nằm trong SQL Server ở các bộ `FLY`, `FLY_LABEL`, `FLY_SOURCE`, `FLY_NOTE`, `BOOK_HALAC`.

### Thêm trang so sánh các sách Tử Vi
- Trang mới ở `#/sach`, ai cũng xem được. Mở từ mục "Sách" trên thanh menu (máy tính) hoặc link cuối trang (điện thoại).
- So bốn cuốn: Tân Biên, Toàn Thư, Tổng Hợp và cuốn mới Hà Lạc phái Tử Vi (Phương Ngoại Nhân). Có tám bảng: bốn cuốn sách, cách lập lá số, Tứ Hóa tuổi Canh, độ sáng, cách luận, phi hóa, Hóa Kỵ của cung Mệnh, lỗi in.
- Sách Hà Lạc cũng ghi tuổi Canh là Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ, giống cách trang vừa đổi.
- Bản PDF sách Hà Lạc là bản dịch máy, nên chỉ lấy những ý đọc rõ nghĩa và ghi chú điều này trên trang.
- Nội dung nằm trong SQL Server ở ba bộ `BOOK_POINTS`, `BOOK_TABLES`, `BOOK_LIMITS`.

### Đổi Tứ Hóa tuổi Canh theo sách Tân Biên và tuvi.vn
- Tuổi Canh giờ là Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ. Trước đây trang để ngược lại, theo một trường phái khác.
- Lý do: đối chiếu sách Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang) và một lá số thử trên tuvi.vn thì cả hai đều theo cách này.
- Ảnh hưởng: lời giải của người tuổi Canh (1980, 1990, 2000...), hạn của các năm và tháng Canh, và phi hóa từ cung có can Canh.
- Bảng `TuHoa` trong SQL Server đã sửa theo.

### Thêm năng khiếu và "Điều nên chuẩn bị trước" từ sách Tử Vi Tổng Hợp
- Phần giải nghĩa VIP có thêm mục "Năng khiếu và sở trường": việc có thể hợp (20 hướng), cách học, cách nói, cách kiếm và giữ tiền, nét tính cách, chỗ dựa khi gặp khó. Tổng cộng 63 lời, đọc từ tổ hợp phụ tinh. Người chưa đủ 18 tuổi không có phần tiền bạc.
- Thêm mục "Điều nên chuẩn bị trước", viết lại bốn chương nặng của sách (gian phi, đa phu, yểu thọ, họa) theo ba lớp: sách xưa ghi gì, hiểu theo đời nay, việc làm được ngay. Lớp sách xưa nằm trong ô bấm mở, kèm câu nhắc đây không phải kết luận về người xem.
- Trang không đoán ai gian, ai nhiều đời vợ chồng, ai yểu. Lời nhắc tình duyên giống nhau cho nam và nữ. Năm giờ sinh "khó nuôi" chỉ nhắc như tư liệu, không tính cho bé nào. Trẻ em chỉ thấy phần sức khỏe và an toàn.
- Nguồn: Tử Vi Tổng Hợp, Nguyễn Phát Lộc. Có ghi trên trang, câu chữ tự viết.
- SQL Server có thêm các bộ `TALENT`, `TALENT_GROUP`, `CAUTION`, `CAUTION_SIGN`, `BOOK_TONGHOP` trong bảng `LoiGiai`.

### Thêm cách cục từ sách Tử Vi Đẩu Số Toàn Thư
- Tổng quan có thêm mục "Cách cục trong lá số": tự nhận ra 50 thế sao có tên (trước có 5), ví dụ Nhật lệ trung thiên, Thất Sát triều đẩu, Lộc Mã ở Thiên Di.
- Tên và điều kiện tham khảo chương Cách cục và phần phú (tr. 141 đến 162) của bản Vũ Tài Lục dịch và bình chú, có ghi nguồn trên trang. Lời giải thích tự viết, không chép sách.
- Không đưa vào những câu nói về chết yểu, tù tội, nghèo hèn hay chê bai phụ nữ. Cách khó được viết thành lời nhắc nhẹ kèm việc nên làm.
- `npm run nap-du-lieu` giờ tự thêm bộ dữ liệu mới vào SQL Server mà không đụng tới bộ đã có. Đã thêm bộ `PATTERN`.

## 21/12/2026 (khuya, tiếp)

### Trang đọc dữ liệu từ SQL Server
- Backend có thêm `GET /api/noi-dung`, trả toàn bộ dữ liệu trong schema `NoiDung`.
- Khi chạy trên máy, trang đọc dữ liệu này trước khi hiện ra. Sửa một câu trong SSMS rồi tải lại trang là thấy (đã thử với ý nghĩa sao Tử Vi).
- Backend tắt thì trang dùng dữ liệu trong mã như cũ. Bản trên GitHub Pages không đổi.
- `npm run nap-du-lieu` không còn ghi đè bảng đã có dữ liệu. Muốn làm lại từ mã thì thêm `-- --lam-lai`.
- Test mới: đưa dữ liệu vào bảng rồi đọc ra phải giống hệt bản trong mã; sửa hoặc xóa một dòng thì trang thấy đúng.

## 21/12/2026 (khuya)

### Đưa dữ liệu của trang vào SQL Server
- Lệnh mới `npm run nap-du-lieu` (trong thư mục backend) đưa toàn bộ dữ liệu của trang vào cơ sở dữ liệu `TuVi`, schema `NoiDung`: 17 bảng, 1.953 dòng.
- Danh mục có bảng riêng: 10 can, 12 chi, 60 hoa giáp, giờ sinh, tiết khí, 93 sao, độ sáng, tứ hóa, 12 cung, lời giải chính tinh tại cung, Tràng Sinh, trực ngày, thần trực, 28 sao, ngày lễ.
- Mọi câu chữ khác (giải nghĩa VIP, vận tháng, hợp tuổi, việc thiện, ký hiệu, trọng số chấm điểm...) nằm trong bảng `LoiGiai`, mỗi câu một dòng. Bảng `NhomDuLieu` ghi mỗi bộ lấy từ tệp nào và để làm gì.
- Đã đối chiếu từng câu với mã nguồn: khớp hết.
- Trang vẫn đọc dữ liệu từ mã như cũ; bảng trong SQL Server là bản sao để xem và tra cứu. Sửa trong SSMS sẽ bị ghi đè ở lần nạp sau.

## 21/12/2026 (tối)

### Nạp VIP bằng mã QR (chạy trên máy)
- Hộp "Mở khóa VIP" giờ mặc định là nạp bằng mã QR: chọn gói (49.000đ / 30 ngày hoặc 129.000đ / 1 năm, giá chưa chốt), trang hiện mã QR chuẩn VietQR kèm số tài khoản, số tiền, nội dung chuyển khoản có nút chép.
- Khi tiền về, trang của khách tự mở VIP trong vài giây. Mã QR hết hạn sau 15 phút, nhưng tiền về trễ vẫn mở. Đóng hộp rồi mở lại vẫn thấy mã cũ.
- Báo tiền về: bằng tay với lệnh `npm run da-nhan-tien -- <mã đơn>`, hoặc tự động qua dịch vụ báo số dư kiểu SePay (cần backend ra Internet, chưa làm).
- SQL Server có thêm bảng `Orders` (đơn nạp) và `Payments` (mọi khoản tiền vào, để đối soát).
- Vẫn nhập được mật khẩu VIP bản thử qua liên kết "Có mật khẩu VIP?".
- Chưa khai báo tài khoản nhận tiền trong `backend/.env` thì hộp báo "chưa nạp được". Đã thử cả vòng bằng một tài khoản giả, sau đó đã xóa tài khoản giả và dữ liệu thử.

## 21/12/2026 (chiều)

### Tách hai phần: frontend và backend
- Thêm thư mục `backend`: máy chủ Node.js (Express) nối SQL Server trên máy này, đăng nhập bằng tài khoản Windows. Cơ sở dữ liệu tên `TuVi`.
- Mở khóa VIP khi chạy trên máy giờ do máy chủ kiểm tra: nhập đúng thì máy chủ cấp mã phiên 30 ngày, lưu trong bảng `VipSessions` (chỉ lưu mã băm). Khóa VIP lại thì xóa phiên.
- Nhập sai 5 lần trong 10 phút thì bị chặn 10 phút. Máy chủ tắt thì trang báo "Chưa kết nối được máy chủ".
- Mật khẩu VIP giữ nguyên như cũ, lưu dạng mã băm trong `backend/.env` (không đưa lên GitHub).
- Trang trên GitHub Pages chưa dùng backend, vẫn mở khóa như cũ. Muốn khách thật dùng thì phải đưa backend ra Internet.
- Cách chạy ghi trong `backend/README.md`.

## 21/12/2026

### Đối chiếu với sách Dự đoán theo Tứ Trụ (Thiệu Vĩ Hoa)
- Sách là Tứ Trụ, khác Tử Vi, nên chỉ dùng phần chung: can chi, xung hợp, nạp âm, hôn nhân, hóa giải. Trang chỉ lấy ý, lời do trang tự viết, có ghi nguồn ở cuối trang Hợp tuổi và phần giải nghĩa VIP.
- Hợp tuổi:
  - Lục hợp chia hai loại. Dần Hợi, Thìn Dậu, Ngọ Mùi là hợp mà sinh cho nhau. Tý Sửu, Mão Tuất, Tỵ Thân là hợp mà khắc nhau, điểm thấp hơn một chút, kèm lời nhắc giữ sự tôn trọng.
  - Cùng tuổi Thìn, Ngọ, Dậu hoặc Hợi là tự hình, không còn tính là tốt như cùng tuổi khác.
  - Mỗi cặp can hợp có lời riêng: Giáp Kỷ ngay thẳng, Ất Canh nghĩa tình, Bính Tân nể trọng, Đinh Nhâm dễ rung động, Mậu Quý ít mặn mà.
  - Ngoại lệ nạp âm: Hải Trung Kim, Sa Trung Kim không sợ Hỏa (trừ Tích Lịch Hỏa); Kiếm Phong Kim mừng gặp Hỏa; Đại Lâm Mộc, Bình Địa Mộc không sợ Kim (trừ Kiếm Phong Kim); Thiên Hà Thủy, Đại Hải Thủy không sợ Thổ; Thiên Thượng Hỏa, Tích Lịch Hỏa không sợ Thủy.
  - Ghi chú riêng khi hai tuổi hợp cả can lẫn chi (thiên hợp địa hợp), xung cả can lẫn chi (thiên khắc địa xung), hoặc tuổi hợp mà mệnh sinh nhau. Tuổi đã hợp cả can lẫn chi thì mệnh khắc không bị trừ điểm.
- Lời cho chuyện khó viết lại nhẹ nhàng, có hình ảnh: cha mẹ, sức khỏe, tình cảm, anh chị em khi ở mức khó. Không nhắc tới chết chóc, tù tội, ly hôn.
- Phần VIP có khung "Việc thiện nên làm" ở năm đang xem và ở tháng khó, thay cho cúng sao, bùa chú hay thuốc men. Năm tuổi và năm xung cả can lẫn chi với năm sinh có lời nhắc giữ gìn.
- Chưa dùng: ngoại lệ của mệnh Thổ (bản dịch ghi không rõ là mệnh nào), bảng năm hôn phối (chưa tìm ra quy tắc để tự tính), các phần chỉ dành cho Tứ Trụ.

## 16/12/2026

### Chuẩn bị cho người ngoài dùng thử
- Phần miễn phí có thêm tóm tắt dễ hiểu: tính cách, điểm mạnh, ba điều đáng nhớ và năm đang xem. Lời khuyên chi tiết vẫn ở VIP.
- Ảnh và PDF tải về có tên web ở dưới. Khi có tên miền riêng, đổi trong `src/data/site.js` và `index.html`.
- Gửi link qua Zalo, Facebook có ảnh xem trước. Ảnh gốc ở `tools/anh-xem-truoc.html`.
- Bỏ phần điểm mạnh bị lặp ở Tổng quan. Lá số trẻ em có lời riêng cho ba điều đáng nhớ.

### Đổi mật khẩu VIP
- Đã đổi mật khẩu, máy mở khóa trước đó cần nhập lại.

### Khóa VIP bản thử
- Bản miễn phí trở lại như trước khi có phần giải nghĩa: lá số, tổng quan, luận giải 12 cung, vận hạn, lịch.
- VIP gồm: giải nghĩa bằng lời thường, vận hạn từng tháng, xem hợp tuổi.
- Nút "Mở khóa VIP" mở ô nhập mật khẩu. Máy đã mở sẽ nhớ, cuối trang có nút "Khóa VIP lại".
- Mật khẩu nằm trong tệp MAT-KHAU-VIP.txt, chỉ có trên máy. Đổi bằng lệnh `npm run mat-khau -- matkhaumoi` rồi đẩy lên web.
- Khóa này chỉ để thử. Khi nhận tiền thật phải kiểm tra VIP trên máy chủ.

### Vận hạn từng tháng
- Mục mới trong trang lá số: chọn tháng âm lịch, có ngày dương tương ứng.
- Mỗi tháng cho biết chuyện chính, việc nên làm, nơi dễ có tin tốt, nơi cần để ý, ngày tốt theo tuổi và ngày nên tránh việc lớn.
- Người chưa đủ 18 tuổi có lời riêng, nói về học hành, bạn bè, gia đình.

### Xem hợp tuổi
- Trang mới trên menu, xem theo ba kiểu: vợ chồng hoặc người yêu, làm ăn chung, gia đình hoặc bạn bè.
- Có kết luận, từng điểm hợp và cần để ý, lời nhắn cho mỗi người, ba việc nên làm.
- Không rõ giờ sinh vẫn xem được, chỉ thiếu phần so tính cách.
- Có người chưa đủ 18 tuổi thì chỉ xem theo gia đình, bạn bè.

### Giải nghĩa bằng lời thường
- Thêm phần "Lá số này nói gì về bạn" ngay dưới lá số, không dùng thuật ngữ.
- Thuật ngữ được thu gọn, bấm "Vì sao nói vậy?" để xem.

### Giao diện
- Máy tính: tên, nút và chú thích nằm trên; lá số rộng bằng các phần bên dưới và vừa một màn hình.
- Điện thoại: chữ không còn đè lên nhau, xem từng cung hoặc lưới 4x4 có phóng to.
- Cả trang dùng một phông chữ Be Vietnam Pro.

### Sửa lỗi
- Ảnh và PDF tải về không còn mất dấu tiếng Việt.
- Tên trong link chia sẻ không còn bị mất dấu khi gửi qua Zalo.

### Ban đầu
- Lập lá số đủ các sao, đối chiếu với hai lá số mẫu từ tuvi.vn.
- Luận giải 12 cung, đại vận, vận năm, lịch vạn niên, tải ảnh, tải PDF, chép link.
- Đưa lên GitHub Pages, mỗi lần cập nhật web tự đổi theo.

## Cách tính cần biết khi duyệt nội dung
- Mức thuận của tháng: điểm của cung tháng đi qua, cộng Lộc và trừ Kỵ theo can của tháng. Trọng số do dự án tự đặt.
- Ngày tốt theo tuổi: ngày hoàng đạo, không phạm ngày kỵ (tam nương, nguyệt kỵ, dương công kỵ nhật), không xung tuổi.
- Hợp tuổi: địa chi, thiên can, ngũ hành bản mệnh, sao chính của hai lá số. Vợ chồng thêm cung phi bát trạch. Trọng số do dự án tự đặt.
- Cân lượng mới đối chiếu được với hai lá số mẫu.

## Việc còn lại
- Nhờ người giỏi Tử Vi duyệt toàn bộ lời giải nghĩa.
- Nhờ người giỏi Tử Vi duyệt phần đối chiếu sách Tứ Trụ và lời việc thiện.
- Xem thử trên iPhone và iPad thật.
- Đưa backend ra Internet (Cloudflare Tunnel hoặc dịch vụ có sẵn) rồi cho trang thật dùng backend; sau đó làm nạp VIP bằng mã QR.
- Nạp VIP bằng mã QR: cần máy chủ để xác nhận tiền và giữ nội dung VIP, chưa bắt đầu.

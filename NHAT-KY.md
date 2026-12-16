# Nhật ký dự án Lá số Tử Vi

Ghi lại những gì đã làm, mới nhất ở trên. Trang web: https://iliviasssss.github.io/la-so-tu-vi/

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
- Xem thử trên iPhone và iPad thật.
- Nạp VIP bằng mã QR: cần máy chủ để xác nhận tiền và giữ nội dung VIP, chưa bắt đầu.

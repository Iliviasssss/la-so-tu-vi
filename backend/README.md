# Backend: máy chủ của trang Lá số Tử Vi

Node.js (Express) + SQL Server. Hiện làm hai việc:
- **Nạp VIP bằng mã QR**: khách chọn gói, quét mã chuyển khoản, VIP tự mở khi tiền về.
- **Kiểm tra mật khẩu VIP** (bản thử) trên máy chủ thay vì trên trình duyệt.

## Cần có
- Node.js 22 trở lên
- SQL Server (bản Express là đủ) và ODBC Driver 17 for SQL Server, cả hai đã có trên máy này
- Tài khoản Windows đang đăng nhập có quyền tạo cơ sở dữ liệu

## Chạy lần đầu
Mở PowerShell trong thư mục `backend`:

```powershell
npm install
```
```powershell
npm run mat-khau -- <mật khẩu VIP>
```
```powershell
npm run tao-csdl
```
```powershell
npm run dev
```

- `mat-khau` tạo tệp `.env` (chép từ `.env.example`) và ghi mã băm của mật khẩu vào đó. Tệp `.env` không đưa lên GitHub.
- `tao-csdl` tạo cơ sở dữ liệu `TuVi` và các bảng trong `db/schema.sql`. Chạy lại nhiều lần cũng không sao.
- `dev` chạy máy chủ ở http://localhost:4000 và tự khởi động lại khi sửa mã.

Sau đó mở thêm một cửa sổ ở thư mục gốc và chạy `npm run dev` cho frontend (http://localhost:5183).
Frontend gọi `/api/...`, Vite chuyển tiếp sang cổng 4000.

## Các đường dẫn
| Đường dẫn | Việc |
|---|---|
| `GET /api/health` | Máy chủ và SQL Server có chạy không |
| `POST /api/vip/unlock` | Gửi `{ "password": "..." }`. Đúng thì trả về mã phiên, hạn 30 ngày |
| `GET /api/vip/me` | Gửi kèm `Authorization: Bearer <mã phiên>`. Hỏi phiên còn hạn không |
| `POST /api/vip/lock` | Khóa VIP lại trên máy đó |

| `GET /api/plans` | Các gói VIP và tài khoản nhận tiền đã khai báo chưa |
| `POST /api/orders` | Gửi `{ "plan": "thang" }`. Tạo đơn, trả về mã QR, số tiền, nội dung chuyển khoản |
| `GET /api/orders/<mã>` | Kèm mã phiên của đơn. Hỏi đơn đã nhận tiền chưa |
| `POST /api/payments/webhook` | Dịch vụ báo tiền vào (mẫu SePay) gọi tới, kèm `Authorization: Apikey <WEBHOOK_KEY>` |

Nhập sai 5 lần trong 10 phút thì bị chặn 10 phút. Mỗi máy tạo tối đa 10 đơn trong 10 phút.

## Nạp VIP bằng mã QR
1. Điền tài khoản nhận tiền vào `.env`: `BANK_BIN` (mã ngân hàng 6 số, có danh sách trong `.env.example`), `BANK_ACCOUNT`, `BANK_OWNER`, `BANK_NAME`. Khởi động lại máy chủ.
2. Khách bấm **Mở khóa VIP**, chọn gói. Trang hiện mã QR chuẩn VietQR, ứng dụng ngân hàng nào cũng quét được, tự điền số tiền và nội dung (ví dụ `TUVI8K2PQ7`).
3. Khi tiền về, đơn chuyển sang đã trả và trang của khách **tự mở VIP** trong vài giây.

Báo tiền về có hai cách:
- **Bằng tay** (dùng ngay, không cần Internet): mở app ngân hàng, thấy khoản tiền đúng nội dung và đủ số tiền thì chạy
  `npm run da-nhan-tien -- TUVI8K2PQ7`. Xem các đơn gần đây bằng `npm run xem-don`.
- **Tự động**: đăng ký dịch vụ báo biến động số dư như SePay, đặt `WEBHOOK_KEY`, cho dịch vụ gọi tới `/api/payments/webhook`.
  Cách này cần backend có địa chỉ trên Internet, chưa làm.

Mã QR hết hạn sau 15 phút (`ORDER_MINUTES`). Tiền về trễ vẫn mở VIP, vì khách đã trả.
Giá các gói nằm trong `src/plans.js` (đang để 49.000đ / 30 ngày và 129.000đ / 1 năm, chưa chốt).

Bảng `Orders` giữ các đơn, bảng `Payments` giữ mọi khoản tiền vào nhận được để đối soát, kể cả khoản không khớp đơn nào.

## Cơ sở dữ liệu
Bảng `VipSessions`: mỗi lần mở khóa thành công (nhập mật khẩu hoặc nạp tiền) trên một máy là một dòng.
Chỉ lưu **mã băm** của mã phiên, nên người xem được bảng cũng không dùng lại được.

## Dữ liệu nội dung (schema NoiDung)
Toàn bộ dữ liệu của trang được đưa vào SQL Server để xem và tra cứu trong SSMS:

```powershell
npm run nap-du-lieu
```

| Bảng | Có gì |
|---|---|
| `ThienCan`, `DiaChi` | 10 can, 12 chi: âm dương, hành, hướng Hỷ thần và Tài thần |
| `LucThapHoaGiap` | 60 hoa giáp: can, chi, mệnh nạp âm, hành, nghĩa |
| `GioSinh`, `TietKhi` | 13 khung giờ sinh, 24 tiết khí |
| `Sao` | 93 sao: hành, nhóm (chính, cát, hung), âm dương, ý nghĩa |
| `DoSangSao` | Độ sáng của từng sao ở từng cung (Miếu, Vượng, Đắc, Bình, Hãm) |
| `TuHoa` | Tứ hóa theo can năm |
| `Cung` | 12 cung: ý nghĩa, tên đời thường, tên cho trẻ em |
| `ChinhTinhTaiCung` | Lời giải 14 chính tinh ở 12 cung, kèm lời thường khi sao sáng và tối |
| `TrangSinh` | Vòng Tràng Sinh |
| `TrucNgay`, `ThanTrucNgay`, `NhiThapBatTu`, `NgayLe` | Dữ liệu lịch vạn niên |
| `NhomDuLieu` | Danh sách các bộ câu chữ, mỗi bộ ghi rõ lấy từ tệp nào và để làm gì |
| `LoiGiai` | Mọi câu chữ còn lại (giải nghĩa VIP, vận tháng, hợp tuổi, việc thiện...), mỗi câu một dòng |

Ví dụ xem lời khuyên tình cảm theo sao Tử Vi:
```sql
SELECT ThuTu, NoiDung FROM NoiDung.LoiGiai WHERE Nhom = 'TOPIC_STAR' AND Khoa1 = N'Phu Thê' AND Khoa2 = N'Tử Vi' ORDER BY ThuTu
```

### Trang đọc dữ liệu từ SQL Server
Khi chạy trên máy cùng backend, trang gọi `GET /api/noi-dung` lúc mở và dùng dữ liệu trong các bảng này.
**Sửa câu chữ trong SSMS rồi tải lại trang là thấy ngay**, không cần build lại.

- Chỉ sửa chữ (cột lời giải, ý nghĩa, `NoiDung`...). Đổi tên sao, tên cung, tên can chi sẽ làm lệch cách an sao.
- Xóa một dòng trong `LoiGiai` thì danh sách đó ngắn lại. Thêm dòng mới thì ghi đúng `Nhom`, `Khoa1`, `Khoa2`, `ThuTu`.
- Backend tắt hoặc chưa nạp dữ liệu: trang tự dùng dữ liệu sẵn trong mã.
- Bản trên GitHub Pages không có backend nên vẫn dùng dữ liệu trong mã.

`npm run nap-du-lieu` tạo bảng ở lần đầu. Những lần sau lệnh chỉ thêm bộ câu chữ mới, không ghi đè bộ đã có, để giữ chỗ bạn đã sửa.
Muốn làm lại từ mã nguồn (mất mọi chỗ đã sửa trong SSMS): `npm run nap-du-lieu -- --lam-lai`.
Mật khẩu VIP không được đưa vào. Các thuật toán an sao (vị trí Lộc Tồn, Thiên Mã...) vẫn nằm trong mã, không phải dữ liệu.

## An toàn
- Máy chủ chỉ nghe trên chính máy này (`127.0.0.1`), máy khác trong mạng không vào được.
- Trang trên GitHub Pages **chưa dùng** backend này, vẫn kiểm tra mật khẩu trên trình duyệt như cũ.
  Muốn khách thật dùng được thì phải đưa backend ra Internet (Cloudflare Tunnel, hoặc chuyển lên dịch vụ như Cloudflare, Supabase),
  rồi build frontend với `VITE_API_URL=<địa chỉ backend>/api`.
- Nội dung VIP vẫn nằm trong mã trang. Muốn giữ kín hẳn thì về sau backend phải tự trả nội dung VIP.

## Kiểm tra
```powershell
npm test
```
Bài kiểm tra dùng bộ nhớ tạm, không cần SQL Server.

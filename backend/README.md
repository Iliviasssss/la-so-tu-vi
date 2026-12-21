# Backend: máy chủ của trang Lá số Tử Vi

Node.js (Express) + SQL Server. Hiện làm một việc: **kiểm tra mật khẩu VIP trên máy chủ** thay vì trên trình duyệt.
Sau này thêm: tạo đơn nạp VIP, nhận báo tiền vào từ mã QR.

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

Nhập sai 5 lần trong 10 phút thì bị chặn 10 phút.

## Cơ sở dữ liệu
Bảng `VipSessions`: mỗi lần mở khóa thành công trên một máy là một dòng.
Chỉ lưu **mã băm** của mã phiên, nên người xem được bảng cũng không dùng lại được.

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

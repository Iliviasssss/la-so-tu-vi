# Lá số Tử Vi

Trang lập lá số Tử Vi, đọc luận giải 12 cung và tra lịch vạn niên.

Dự án có hai phần:
- **Frontend** (thư mục gốc, `src/`): React và Vite. Lá số được tính ngay trên trình duyệt.
- **Backend** (thư mục [backend](backend/README.md)): Node.js và SQL Server, kiểm tra mật khẩu VIP trên máy chủ.

## Chạy trên máy

Chạy backend trước, xem hướng dẫn trong [backend/README.md](backend/README.md). Sau đó ở thư mục gốc:

```
npm install
npm run dev
```

Khi chạy `npm run dev`, mở khóa VIP đi qua backend. Bản trên GitHub Pages chưa có backend nên vẫn kiểm tra mật khẩu trên trình duyệt.

## Kiểm tra và build

```
npm test
npm run build
```

Mỗi lần đẩy lên nhánh `main`, GitHub Actions tự build và đưa lên GitHub Pages.

Những gì đã làm được ghi trong [NHAT-KY.md](NHAT-KY.md).

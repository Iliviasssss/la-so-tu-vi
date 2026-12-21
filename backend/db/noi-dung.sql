-- Dữ liệu nội dung của trang, nằm riêng trong schema NoiDung.
-- Lệnh npm run nap-du-lieu xóa và tạo lại toàn bộ các bảng này từ mã nguồn (thư mục src của frontend),
-- nên sửa trực tiếp trong SSMS sẽ bị ghi đè ở lần nạp sau.

IF SCHEMA_ID(N'NoiDung') IS NULL EXEC(N'CREATE SCHEMA NoiDung');

DROP TABLE IF EXISTS NoiDung.LoiGiai, NoiDung.NhomDuLieu, NoiDung.ChinhTinhTaiCung, NoiDung.DoSangSao, NoiDung.TuHoa,
  NoiDung.Sao, NoiDung.Cung, NoiDung.LucThapHoaGiap, NoiDung.ThienCan, NoiDung.DiaChi, NoiDung.GioSinh, NoiDung.TietKhi,
  NoiDung.TrangSinh, NoiDung.TrucNgay, NoiDung.ThanTrucNgay, NoiDung.NhiThapBatTu, NoiDung.NgayLe;

-- Danh mục can chi
CREATE TABLE NoiDung.ThienCan (Id TINYINT PRIMARY KEY, Ten NVARCHAR(10) NOT NULL, AmDuong NVARCHAR(5) NOT NULL, Hanh NVARCHAR(5) NOT NULL, HuongHyThan NVARCHAR(20) NOT NULL, HuongTaiThan NVARCHAR(20) NOT NULL);
CREATE TABLE NoiDung.DiaChi (Id TINYINT PRIMARY KEY, Ten NVARCHAR(10) NOT NULL, AmDuong NVARCHAR(5) NOT NULL, Hanh NVARCHAR(5) NOT NULL);
CREATE TABLE NoiDung.LucThapHoaGiap (Id TINYINT PRIMARY KEY, Can NVARCHAR(10) NOT NULL, Chi NVARCHAR(10) NOT NULL, NapAm NVARCHAR(30) NOT NULL, Hanh NVARCHAR(5) NOT NULL, NghiaNapAm NVARCHAR(100) NULL);
CREATE TABLE NoiDung.GioSinh (Id TINYINT PRIMARY KEY, Chi NVARCHAR(10) NOT NULL, Ten NVARCHAR(100) NOT NULL);
CREATE TABLE NoiDung.TietKhi (Id TINYINT PRIMARY KEY, Ten NVARCHAR(20) NOT NULL, KinhDoMatTroi SMALLINT NOT NULL);

-- Sao và 12 cung
CREATE TABLE NoiDung.Sao (Ten NVARCHAR(30) PRIMARY KEY, Hanh NVARCHAR(5) NULL, Nhom NVARCHAR(10) NOT NULL, AmDuong NVARCHAR(5) NULL, HienKhiGon BIT NOT NULL, YNghia NVARCHAR(500) NULL);
CREATE TABLE NoiDung.DoSangSao (Sao NVARCHAR(30) NOT NULL, Cung NVARCHAR(10) NOT NULL, ThuTuCung TINYINT NOT NULL, Ma NVARCHAR(2) NOT NULL, DoSang NVARCHAR(10) NOT NULL, PRIMARY KEY (Sao, ThuTuCung));
CREATE TABLE NoiDung.TuHoa (Can NVARCHAR(10) NOT NULL, Hoa NVARCHAR(10) NOT NULL, Sao NVARCHAR(30) NOT NULL, PRIMARY KEY (Can, Hoa));
CREATE TABLE NoiDung.Cung (ThuTu TINYINT PRIMARY KEY, Ten NVARCHAR(20) NOT NULL UNIQUE, TenNgan NVARCHAR(10) NOT NULL, YNghia NVARCHAR(300) NOT NULL, TenDoiThuong NVARCHAR(50) NOT NULL, TenChoTreEm NVARCHAR(50) NULL);
CREATE TABLE NoiDung.ChinhTinhTaiCung (Sao NVARCHAR(30) NOT NULL, Cung NVARCHAR(20) NOT NULL, LoiGiai NVARCHAR(500) NOT NULL, LoiThuongKhiSang NVARCHAR(500) NULL, LoiThuongKhiToi NVARCHAR(500) NULL, PRIMARY KEY (Sao, Cung));
CREATE TABLE NoiDung.TrangSinh (ThuTu TINYINT PRIMARY KEY, Ten NVARCHAR(20) NOT NULL, GiaiDoan NVARCHAR(300) NOT NULL, AnhHuong NVARCHAR(300) NOT NULL);

-- Lịch vạn niên
CREATE TABLE NoiDung.TrucNgay (ThuTu TINYINT PRIMARY KEY, Ten NVARCHAR(10) NOT NULL, ViecNen NVARCHAR(300) NOT NULL, ViecKieng NVARCHAR(300) NOT NULL);
CREATE TABLE NoiDung.ThanTrucNgay (ThuTu TINYINT PRIMARY KEY, Ten NVARCHAR(20) NOT NULL, HoangDao BIT NOT NULL);
CREATE TABLE NoiDung.NhiThapBatTu (ThuTu TINYINT PRIMARY KEY, Ten NVARCHAR(10) NOT NULL);
CREATE TABLE NoiDung.NgayLe (Lich NVARCHAR(10) NOT NULL, Ngay VARCHAR(5) NOT NULL, Ten NVARCHAR(100) NOT NULL, PRIMARY KEY (Lich, Ngay));

-- Mọi câu chữ còn lại (lời giải nghĩa, hợp tuổi, vận tháng, việc thiện...), mỗi câu một dòng.
-- Nhom: tên bộ dữ liệu trong mã nguồn. Khoa1..Khoa3: vị trí trong bộ đó. ThuTu: thứ tự trong danh sách.
CREATE TABLE NoiDung.NhomDuLieu (Ma VARCHAR(40) PRIMARY KEY, Tep NVARCHAR(60) NOT NULL, MoTa NVARCHAR(300) NOT NULL, SoDong INT NOT NULL);
CREATE TABLE NoiDung.LoiGiai (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Nhom VARCHAR(40) NOT NULL REFERENCES NoiDung.NhomDuLieu (Ma),
  Khoa1 NVARCHAR(60) NULL, Khoa2 NVARCHAR(60) NULL, Khoa3 NVARCHAR(100) NULL,
  ThuTu SMALLINT NULL,
  NoiDung NVARCHAR(MAX) NULL,
  So FLOAT NULL
);
CREATE INDEX IX_LoiGiai_Nhom ON NoiDung.LoiGiai (Nhom, Khoa1, Khoa2);

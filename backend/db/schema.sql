-- Bảng của trang Lá số Tử Vi. Chạy lại nhiều lần cũng không sao.

-- Mỗi lần nhập đúng mật khẩu VIP trên một máy là một phiên
IF OBJECT_ID(N'dbo.VipSessions', N'U') IS NULL
CREATE TABLE dbo.VipSessions (
  Id          BIGINT IDENTITY(1,1) PRIMARY KEY,
  TokenHash   CHAR(64)      NOT NULL UNIQUE,  -- mã băm SHA-256 của mã phiên, không lưu mã gốc
  CreatedAt   DATETIME2(0)  NOT NULL DEFAULT SYSUTCDATETIME(),
  LastSeenAt  DATETIME2(0)  NULL,
  ExpiresAt   DATETIME2(0)  NOT NULL,
  UserAgent   NVARCHAR(300) NULL
);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_VipSessions_ExpiresAt')
CREATE INDEX IX_VipSessions_ExpiresAt ON dbo.VipSessions (ExpiresAt);

-- Đơn nạp VIP. Khách quét mã QR, chuyển khoản kèm nội dung là mã đơn.
IF OBJECT_ID(N'dbo.Orders', N'U') IS NULL
CREATE TABLE dbo.Orders (
  Id          BIGINT IDENTITY(1,1) PRIMARY KEY,
  Code        VARCHAR(12)   NOT NULL UNIQUE,   -- nội dung chuyển khoản, ví dụ TUVI8K2PQ7
  PlanKey     VARCHAR(20)   NOT NULL,
  Amount      INT           NOT NULL,          -- đồng
  Days        INT           NOT NULL,          -- số ngày VIP
  TokenHash   CHAR(64)      NOT NULL,          -- mã phiên VIP sẽ mở khi tiền về
  Status      VARCHAR(10)   NOT NULL DEFAULT 'pending',  -- pending | paid
  CreatedAt   DATETIME2(0)  NOT NULL DEFAULT SYSUTCDATETIME(),
  ExpiresAt   DATETIME2(0)  NOT NULL,          -- mã QR hết hạn lúc này
  PaidAt      DATETIME2(0)  NULL,
  PaidBy      NVARCHAR(100) NULL               -- mã giao dịch ngân hàng, hoặc "tay" khi xác nhận bằng tay
);

-- Mọi báo tiền vào nhận được, kể cả không khớp đơn nào, để đối soát
IF OBJECT_ID(N'dbo.Payments', N'U') IS NULL
CREATE TABLE dbo.Payments (
  Id          BIGINT IDENTITY(1,1) PRIMARY KEY,
  Ref         NVARCHAR(100) NOT NULL UNIQUE,   -- mã giao dịch, báo trùng thì bỏ qua
  Amount      INT           NOT NULL,
  Content     NVARCHAR(500) NULL,
  OrderCode   VARCHAR(12)   NULL,              -- đơn khớp được, nếu có
  Result      VARCHAR(20)   NOT NULL,          -- paid | no_order | too_little | already_paid
  ReceivedAt  DATETIME2(0)  NOT NULL DEFAULT SYSUTCDATETIME()
);

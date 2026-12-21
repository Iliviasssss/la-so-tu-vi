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

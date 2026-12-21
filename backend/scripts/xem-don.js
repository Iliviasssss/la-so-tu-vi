// Xem 20 đơn nạp VIP mới nhất: npm run xem-don
import { closePool, getPool } from '../src/db.js'

const r = await (await getPool()).request().query(`
  SELECT TOP 20 Code AS [Mã], PlanKey AS [Gói], Amount AS [Số tiền], Status AS [Trạng thái],
    CONVERT(varchar(16), DATEADD(HOUR, 7, CreatedAt), 120) AS [Tạo lúc (giờ VN)],
    CONVERT(varchar(16), DATEADD(HOUR, 7, PaidAt), 120) AS [Nhận tiền lúc], PaidBy AS [Theo]
  FROM dbo.Orders ORDER BY Id DESC`)
if (r.recordset.length) console.table(r.recordset)
else console.log('Chưa có đơn nào.')
await closePool()

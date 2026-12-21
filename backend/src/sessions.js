// Phiên VIP: trình duyệt giữ mã ngẫu nhiên, cơ sở dữ liệu chỉ giữ mã băm của nó
import { createHash, randomBytes } from 'node:crypto'
import { getPool, sql } from './db.js'

export const newToken = () => randomBytes(32).toString('hex')
export const tokenHash = (token) => createHash('sha256').update(token).digest('hex')

// Lưu trong SQL Server
export const sqlStore = {
  async create(hash, expiresAt, userAgent) {
    await (await getPool()).request()
      .input('hash', sql.Char(64), hash)
      .input('exp', sql.DateTime2, expiresAt)
      .input('ua', sql.NVarChar(300), (userAgent || '').slice(0, 300))
      .query('INSERT INTO dbo.VipSessions (TokenHash, ExpiresAt, UserAgent) VALUES (@hash, @exp, @ua)')
  },
  async find(hash) {
    const r = await (await getPool()).request()
      .input('hash', sql.Char(64), hash)
      .query('UPDATE dbo.VipSessions SET LastSeenAt = SYSUTCDATETIME() OUTPUT inserted.ExpiresAt WHERE TokenHash = @hash AND ExpiresAt > SYSUTCDATETIME()')
    return r.recordset[0] ? { expiresAt: r.recordset[0].ExpiresAt } : null
  },
  async remove(hash) {
    await (await getPool()).request().input('hash', sql.Char(64), hash).query('DELETE FROM dbo.VipSessions WHERE TokenHash = @hash')
  },
  async ping() {
    await (await getPool()).request().query('SELECT 1')
  },

  // Đơn nạp VIP. Trùng mã thì trả về false để tạo mã khác.
  async createOrder(o) {
    try {
      await (await getPool()).request()
        .input('code', sql.VarChar(12), o.code).input('plan', sql.VarChar(20), o.planKey)
        .input('amount', sql.Int, o.amount).input('days', sql.Int, o.days)
        .input('hash', sql.Char(64), o.tokenHash).input('exp', sql.DateTime2, o.expiresAt)
        .query('INSERT INTO dbo.Orders (Code, PlanKey, Amount, Days, TokenHash, ExpiresAt) VALUES (@code, @plan, @amount, @days, @hash, @exp)')
      return true
    } catch (e) {
      if (isDuplicate(e)) return false
      throw e
    }
  },
  async findOrder(code) {
    const r = await (await getPool()).request().input('code', sql.VarChar(12), code)
      .query('SELECT Code, Amount, Days, TokenHash, Status, ExpiresAt, PaidAt FROM dbo.Orders WHERE Code = @code')
    const o = r.recordset[0]
    return o && { code: o.Code, amount: o.Amount, days: o.Days, tokenHash: o.TokenHash, status: o.Status, expiresAt: o.ExpiresAt, paidAt: o.PaidAt }
  },
  // Chỉ một lần chuyển từ pending sang paid, dù báo tiền tới hai lần cùng lúc
  async markPaid(code, by) {
    const r = await (await getPool()).request().input('code', sql.VarChar(12), code).input('by', sql.NVarChar(100), String(by).slice(0, 100))
      .query("UPDATE dbo.Orders SET Status = 'paid', PaidAt = SYSUTCDATETIME(), PaidBy = @by OUTPUT inserted.TokenHash, inserted.Days WHERE Code = @code AND Status = 'pending'")
    const o = r.recordset[0]
    return o && { tokenHash: o.TokenHash, days: o.Days }
  },
  async insertPayment(p) {
    try {
      await (await getPool()).request()
        .input('ref', sql.NVarChar(100), String(p.ref).slice(0, 100)).input('amount', sql.Int, p.amount)
        .input('content', sql.NVarChar(500), String(p.content || '').slice(0, 500))
        .query("INSERT INTO dbo.Payments (Ref, Amount, Content, Result) VALUES (@ref, @amount, @content, 'new')")
      return true
    } catch (e) {
      if (isDuplicate(e)) return false
      throw e
    }
  },
  async setPaymentResult(ref, code, result) {
    await (await getPool()).request()
      .input('ref', sql.NVarChar(100), String(ref).slice(0, 100)).input('code', sql.VarChar(12), code).input('result', sql.VarChar(20), result)
      .query('UPDATE dbo.Payments SET OrderCode = @code, Result = @result WHERE Ref = @ref')
  },
}

// Toàn bộ dữ liệu nội dung trong schema NoiDung, mỗi bảng một mảng dòng
export const CONTENT_TABLES = ['Sao', 'DoSangSao', 'TuHoa', 'Cung', 'ChinhTinhTaiCung', 'LucThapHoaGiap', 'TrangSinh', 'TrucNgay', 'ThanTrucNgay', 'NhiThapBatTu', 'NgayLe', 'ThienCan']
sqlStore.content = async function content() {
  const pool = await getPool()
  const has = await pool.request().query("SELECT COUNT(*) AS n FROM sys.tables WHERE schema_id = SCHEMA_ID('NoiDung') AND name = 'LoiGiai'")
  if (!has.recordset[0].n) return null
  const tables = {}
  for (const t of CONTENT_TABLES) tables[t] = (await pool.request().query(`SELECT * FROM NoiDung.${t}`)).recordset
  const loiGiai = (await pool.request().query('SELECT Nhom, Khoa1, Khoa2, Khoa3, ThuTu, NoiDung, So FROM NoiDung.LoiGiai ORDER BY Id')).recordset
  const groups = (await pool.request().query('SELECT Ma, Tep FROM NoiDung.NhomDuLieu')).recordset
  return { tables, groups, loiGiai }
}

// Lỗi trùng khóa UNIQUE của SQL Server
const isDuplicate = (e) => [2627, 2601].includes(e.number) || /duplicate key|UNIQUE KEY/i.test(e.message)

// Lưu tạm trong bộ nhớ, dùng cho bài kiểm tra
export function memoryStore() {
  const rows = new Map()
  return {
    rows,
    async create(hash, expiresAt) { rows.set(hash, { expiresAt }) },
    async find(hash) { const r = rows.get(hash); return r && r.expiresAt > new Date() ? r : null },
    async remove(hash) { rows.delete(hash) },
    async ping() {},
    content: async () => null,
    orders: new Map(),
    payments: new Map(),
    async createOrder(o) {
      if (this.orders.has(o.code)) return false
      this.orders.set(o.code, { ...o, status: 'pending', paidAt: null })
      return true
    },
    async findOrder(code) { return this.orders.get(code) },
    async markPaid(code) {
      const o = this.orders.get(code)
      if (!o || o.status !== 'pending') return null
      Object.assign(o, { status: 'paid', paidAt: new Date() })
      return { tokenHash: o.tokenHash, days: o.days }
    },
    async insertPayment(p) {
      if (this.payments.has(p.ref)) return false
      this.payments.set(p.ref, { ...p, result: 'new' })
      return true
    },
    async setPaymentResult(ref, code, result) { Object.assign(this.payments.get(ref), { code, result }) },
  }
}

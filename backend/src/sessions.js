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
}

// Lưu tạm trong bộ nhớ, dùng cho bài kiểm tra
export function memoryStore() {
  const rows = new Map()
  return {
    rows,
    async create(hash, expiresAt) { rows.set(hash, { expiresAt }) },
    async find(hash) { const r = rows.get(hash); return r && r.expiresAt > new Date() ? r : null },
    async remove(hash) { rows.delete(hash) },
    async ping() {},
  }
}

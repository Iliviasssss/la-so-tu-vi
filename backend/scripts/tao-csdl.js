// Tạo cơ sở dữ liệu và các bảng: npm run tao-csdl
import { readFileSync } from 'node:fs'
import sql from 'mssql/msnodesqlv8.js'
import { config } from '../src/config.js'
import { closePool, connectionString, getPool } from '../src/db.js'

const name = config.db.name
if (!/^\w+$/.test(name)) throw new Error('DB_NAME chỉ được có chữ, số và dấu gạch dưới')

const master = await new sql.ConnectionPool({ connectionString: connectionString('master') }).connect()
await master.request().query(`IF DB_ID(N'${name}') IS NULL CREATE DATABASE [${name}]`)
await master.close()

const pool = await getPool()
await pool.request().batch(readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8'))
const t = await pool.request().query("SELECT name FROM sys.tables ORDER BY name")
console.log(`Cơ sở dữ liệu ${name} đã sẵn sàng. Các bảng: ${t.recordset.map((r) => r.name).join(', ')}`)
// Xóa phiên đã hết hạn từ lâu
const old = await pool.request().query('DELETE FROM dbo.VipSessions WHERE ExpiresAt < DATEADD(DAY, -30, SYSUTCDATETIME())')
if (old.rowsAffected[0]) console.log(`Đã xóa ${old.rowsAffected[0]} phiên VIP cũ.`)
await closePool()

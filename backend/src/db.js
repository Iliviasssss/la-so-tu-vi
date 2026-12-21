// Kết nối SQL Server qua ODBC Driver 17. Mặc định dùng tài khoản Windows đang đăng nhập.
import sql from 'mssql/msnodesqlv8.js'
import { config } from './config.js'

export { sql }

export function connectionString(database = config.db.name) {
  const { server, user, password } = config.db
  const auth = user ? `Uid=${user};Pwd={${password.replaceAll('}', '}}')}};` : 'Trusted_Connection=yes;'
  return `Driver={ODBC Driver 17 for SQL Server};Server=${server};Database=${database};${auth}`
}

let pool
export async function getPool() {
  pool ??= new sql.ConnectionPool({ connectionString: connectionString() }).connect().catch((e) => { pool = null; throw e })
  return pool
}
export async function closePool() {
  if (pool) await (await pool).close()
  pool = null
}

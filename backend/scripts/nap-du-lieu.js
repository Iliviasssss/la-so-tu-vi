// Đưa toàn bộ dữ liệu nội dung của trang vào SQL Server (schema NoiDung): npm run nap-du-lieu
// Nguồn là mã của frontend (thư mục src). Từ khi trang đọc dữ liệu từ SQL Server, lệnh này không ghi đè
// bảng đã có dữ liệu, trừ khi thêm --lam-lai (mất mọi chỗ đã sửa trong SSMS).
import { readFileSync } from 'node:fs'
import { closePool, getPool, sql } from '../src/db.js'
import { buildGroups, buildTables } from '../src/noi-dung.js'

const tables = buildTables()
const groups = await buildGroups()
const loiGiai = groups.flatMap((g) => g.rows)

const insert = (req, table, cols, rows) => {
  const names = Object.keys(cols)
  return req.input('j', sql.NVarChar(sql.MAX), JSON.stringify(rows)).query(
    `INSERT INTO NoiDung.${table} (${names.join(', ')}) SELECT ${names.join(', ')} FROM OPENJSON(@j) WITH (${names.map((n) => `${n} ${cols[n]} '$.${n}'`).join(', ')})`)
}

const GROUP_COLS = { Ma: 'varchar(40)', Tep: 'nvarchar(60)', MoTa: 'nvarchar(300)', SoDong: 'int' }
const TEXT_COLS = { Nhom: 'varchar(40)', Khoa1: 'nvarchar(60)', Khoa2: 'nvarchar(60)', Khoa3: 'nvarchar(100)', ThuTu: 'smallint', NoiDung: 'nvarchar(max)', So: 'float' }
async function insertGroups(tx, list) {
  await insert(new sql.Request(tx), 'NhomDuLieu', GROUP_COLS, list.map((g) => ({ Ma: g.name, Tep: `src/${g.file}`, MoTa: g.about, SoDong: g.rows.length })))
  await insert(new sql.Request(tx), 'LoiGiai', TEXT_COLS, list.flatMap((g) => g.rows))
}

const pool = await getPool()
const old = await pool.request().query("SELECT OBJECT_ID('NoiDung.LoiGiai') AS id")
if (old.recordset[0].id && !process.argv.includes('--lam-lai')) {
  // Chỉ thêm những bộ câu chữ chưa có trong bảng, không đụng tới bộ đã có
  const have = new Set((await pool.request().query('SELECT Ma FROM NoiDung.NhomDuLieu')).recordset.map((r) => r.Ma))
  const missing = groups.filter((g) => !have.has(g.name))
  if (missing.length) {
    const add = new sql.Transaction(pool)
    await add.begin()
    try {
      await insertGroups(add, missing)
      await add.commit()
    } catch (e) {
      await add.rollback()
      throw e
    }
    for (const g of missing) console.log(`Đã thêm bộ mới ${g.name}: ${g.rows.length} dòng (${g.about})`)
  } else console.log('Không có bộ dữ liệu mới.')
  console.log('Các bộ đã có trong bảng được giữ nguyên, kể cả chỗ đã sửa trong SSMS.')
  console.log('Muốn làm lại tất cả từ mã nguồn (mất mọi chỗ đã sửa): npm run nap-du-lieu -- --lam-lai')
  await closePool()
  process.exit(0)
}
const tx = new sql.Transaction(pool)
await tx.begin()
try {
  await new sql.Request(tx).batch(readFileSync(new URL('../db/noi-dung.sql', import.meta.url), 'utf8'))
  for (const [table, cols, rows] of tables) await insert(new sql.Request(tx), table, cols, rows)
  await insertGroups(tx, groups)
  await tx.commit()
} catch (e) {
  await tx.rollback()
  throw e
}

const counts = await pool.request().query(`SELECT t.name AS Bang, CAST(SUM(p.rows) AS INT) AS SoDong FROM sys.tables t JOIN sys.partitions p ON p.object_id = t.object_id AND p.index_id IN (0, 1)
  WHERE t.schema_id = SCHEMA_ID('NoiDung') GROUP BY t.name ORDER BY t.name`)
const want = Object.fromEntries([...tables.map(([t, , rows]) => [t, rows.length]), ['NhomDuLieu', groups.length], ['LoiGiai', loiGiai.length]])
console.table(counts.recordset.map((r) => ({ ...r, KhopMaNguon: r.SoDong === want[r.Bang] ? 'đúng' : `SAI, cần ${want[r.Bang]}` })))
const bad = counts.recordset.filter((r) => r.SoDong !== want[r.Bang])
console.log(bad.length ? 'Có bảng chưa khớp.' : `Đã nạp ${counts.recordset.length} bảng, ${counts.recordset.reduce((s, r) => s + r.SoDong, 0)} dòng vào schema NoiDung.`)
await closePool()
if (bad.length) process.exit(1)

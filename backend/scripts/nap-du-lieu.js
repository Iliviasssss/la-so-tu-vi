// Đưa toàn bộ dữ liệu nội dung của trang vào SQL Server (schema NoiDung): npm run nap-du-lieu
// Nguồn là mã của frontend (thư mục src). Chạy lại bao nhiêu lần cũng được, mỗi lần làm mới hết.
import { readFileSync } from 'node:fs'
import { closePool, getPool, sql } from '../src/db.js'
import { flatten, GROUPS } from '../src/noi-dung.js'
import * as canchi from '../../src/lib/canchi.js'
import * as almanac from '../../src/lib/almanac.js'
import { PALACES, SHORT } from '../../src/lib/chart.js'
import * as stars from '../../src/data/stars.js'
import * as readings from '../../src/data/palaceReadings.js'
import * as terms from '../../src/data/terms.js'
import * as plain from '../../src/data/plain.js'

const { CAN, CHI, CHI_HANH, NAP_AM, TIET, HOURS } = canchi
const CAN_HANH = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy']
const amDuong = (i) => (i % 2 ? 'Âm' : 'Dương')
const list = (a) => a.join(', ')

// Các bảng danh mục: [tên bảng, các cột {tên: kiểu SQL}, các dòng]
const tables = [
  ['ThienCan', { Id: 'tinyint', Ten: 'nvarchar(10)', AmDuong: 'nvarchar(5)', Hanh: 'nvarchar(5)', HuongHyThan: 'nvarchar(20)', HuongTaiThan: 'nvarchar(20)' },
    CAN.map((Ten, Id) => ({ Id, Ten, AmDuong: amDuong(Id), Hanh: CAN_HANH[Id], HuongHyThan: almanac.HY_THAN[Id % 5], HuongTaiThan: almanac.TAI_THAN[Id] }))],
  ['DiaChi', { Id: 'tinyint', Ten: 'nvarchar(10)', AmDuong: 'nvarchar(5)', Hanh: 'nvarchar(5)' },
    CHI.map((Ten, Id) => ({ Id, Ten, AmDuong: amDuong(Id), Hanh: CHI_HANH[Id] }))],
  ['LucThapHoaGiap', { Id: 'tinyint', Can: 'nvarchar(10)', Chi: 'nvarchar(10)', NapAm: 'nvarchar(30)', Hanh: 'nvarchar(5)', NghiaNapAm: 'nvarchar(100)' },
    Array.from({ length: 60 }, (_, Id) => {
      const NapAm = NAP_AM[Id >> 1]
      return { Id, Can: CAN[Id % 10], Chi: CHI[Id % 12], NapAm, Hanh: canchi.hanhOf(NapAm), NghiaNapAm: terms.NAP_AM_INFO[NapAm] ?? null }
    })],
  ['GioSinh', { Id: 'tinyint', Chi: 'nvarchar(10)', Ten: 'nvarchar(100)' }, HOURS.map((h) => ({ Id: h.id, Chi: CHI[h.chi], Ten: h.label }))],
  ['TietKhi', { Id: 'tinyint', Ten: 'nvarchar(20)', KinhDoMatTroi: 'smallint' }, TIET.map((Ten, Id) => ({ Id, Ten, KinhDoMatTroi: Id * 15 }))],
  ['Sao', { Ten: 'nvarchar(30)', Hanh: 'nvarchar(5)', Nhom: 'nvarchar(10)', AmDuong: 'nvarchar(5)', HienKhiGon: 'bit', YNghia: 'nvarchar(500)' },
    Object.entries(stars.STAR_INFO).map(([Ten, [Hanh, Nhom, YNghia]]) => ({
      Ten, Hanh, Nhom, YNghia,
      AmDuong: Nhom === 'chinh' ? (stars.YANG_STARS.has(Ten) ? 'Dương' : 'Âm') : null,
      HienKhiGon: Nhom === 'chinh' || stars.KEY_MINORS.has(Ten),
    }))],
  ['DoSangSao', { Sao: 'nvarchar(30)', Cung: 'nvarchar(10)', ThuTuCung: 'tinyint', Ma: 'nvarchar(2)', DoSang: 'nvarchar(10)' },
    // Dấu cách trong mã nguồn là cung không xét độ sáng
    Object.entries(stars.BRIGHT).flatMap(([Sao, s]) => [...s].map((Ma, i) => ({ Sao, Cung: CHI[i], ThuTuCung: i, Ma, DoSang: stars.BRIGHT_LABEL[Ma] })).filter((r) => r.DoSang))],
  ['TuHoa', { Can: 'nvarchar(10)', Hoa: 'nvarchar(10)', Sao: 'nvarchar(30)' },
    stars.TU_HOA.flatMap((row, c) => row.map((Sao, h) => ({ Can: CAN[c], Hoa: stars.HOA_NAMES[h], Sao })))],
  ['Cung', { ThuTu: 'tinyint', Ten: 'nvarchar(20)', TenNgan: 'nvarchar(10)', YNghia: 'nvarchar(300)', TenDoiThuong: 'nvarchar(50)', TenChoTreEm: 'nvarchar(50)' },
    PALACES.map((Ten, ThuTu) => ({ ThuTu, Ten, TenNgan: SHORT[ThuTu], YNghia: readings.PALACE_INFO[Ten], TenDoiThuong: plain.AREA[Ten], TenChoTreEm: plain.CHILD_AREA[Ten] ?? null }))],
  ['ChinhTinhTaiCung', { Sao: 'nvarchar(30)', Cung: 'nvarchar(20)', LoiGiai: 'nvarchar(500)', LoiThuongKhiSang: 'nvarchar(500)', LoiThuongKhiToi: 'nvarchar(500)' },
    Object.entries(readings.MAJOR_AT).flatMap(([Sao, texts]) => texts.map((LoiGiai, i) => {
      const alt = plain.PLAIN_AT[Sao]?.[i]
      return { Sao, Cung: PALACES[i], LoiGiai, LoiThuongKhiSang: alt?.[0] ?? null, LoiThuongKhiToi: alt?.[1] ?? null }
    }))],
  ['TrangSinh', { ThuTu: 'tinyint', Ten: 'nvarchar(20)', GiaiDoan: 'nvarchar(300)', AnhHuong: 'nvarchar(300)' },
    Object.entries(terms.TRANG_SINH_INFO).map(([Ten, [GiaiDoan, AnhHuong]], ThuTu) => ({ ThuTu, Ten, GiaiDoan, AnhHuong }))],
  ['TrucNgay', { ThuTu: 'tinyint', Ten: 'nvarchar(10)', ViecNen: 'nvarchar(300)', ViecKieng: 'nvarchar(300)' },
    almanac.TRUC.map(([Ten, nen, kieng], ThuTu) => ({ ThuTu, Ten, ViecNen: list(nen), ViecKieng: list(kieng) }))],
  ['ThanTrucNgay', { ThuTu: 'tinyint', Ten: 'nvarchar(20)', HoangDao: 'bit' }, almanac.THAN.map(([Ten, good], ThuTu) => ({ ThuTu, Ten, HoangDao: !!good }))],
  ['NhiThapBatTu', { ThuTu: 'tinyint', Ten: 'nvarchar(10)' }, almanac.TU.map((Ten, ThuTu) => ({ ThuTu, Ten }))],
  ['NgayLe', { Lich: 'nvarchar(10)', Ngay: 'varchar(5)', Ten: 'nvarchar(100)' },
    [...Object.entries(almanac.LE_AM).map(([Ngay, Ten]) => ({ Lich: 'Âm lịch', Ngay, Ten })), ...Object.entries(almanac.LE_DUONG).map(([Ngay, Ten]) => ({ Lich: 'Dương lịch', Ngay, Ten }))]],
]

// Mọi câu chữ còn lại vào bảng LoiGiai
const loaded = await Promise.all(GROUPS.map(async (g) => {
  let mod
  try {
    mod = await import(`../../src/${g.file}`)
  } catch (e) {
    if (g.optional && e.code === 'ERR_MODULE_NOT_FOUND') return console.log(`Bỏ qua ${g.name}: chưa có src/${g.file}`)
    throw e
  }
  if (!(g.name in mod)) throw new Error(`Không thấy ${g.name} trong ${g.file}`)
  return { ...g, rows: flatten(mod[g.name]).map((r) => ({ Nhom: g.name, ...r })) }
}))
const groups = loaded.filter(Boolean)
const loiGiai = groups.flatMap((g) => g.rows)

const insert = (req, table, cols, rows) => {
  const names = Object.keys(cols)
  return req.input('j', sql.NVarChar(sql.MAX), JSON.stringify(rows)).query(
    `INSERT INTO NoiDung.${table} (${names.join(', ')}) SELECT ${names.join(', ')} FROM OPENJSON(@j) WITH (${names.map((n) => `${n} ${cols[n]} '$.${n}'`).join(', ')})`)
}

const pool = await getPool()
const tx = new sql.Transaction(pool)
await tx.begin()
try {
  await new sql.Request(tx).batch(readFileSync(new URL('../db/noi-dung.sql', import.meta.url), 'utf8'))
  for (const [table, cols, rows] of tables) await insert(new sql.Request(tx), table, cols, rows)
  await insert(new sql.Request(tx), 'NhomDuLieu', { Ma: 'varchar(40)', Tep: 'nvarchar(60)', MoTa: 'nvarchar(300)', SoDong: 'int' },
    groups.map((g) => ({ Ma: g.name, Tep: `src/${g.file}`, MoTa: g.about, SoDong: g.rows.length })))
  await insert(new sql.Request(tx), 'LoiGiai', { Nhom: 'varchar(40)', Khoa1: 'nvarchar(60)', Khoa2: 'nvarchar(60)', Khoa3: 'nvarchar(100)', ThuTu: 'smallint', NoiDung: 'nvarchar(max)', So: 'float' }, loiGiai)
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

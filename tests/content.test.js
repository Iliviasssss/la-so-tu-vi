import { describe, expect, it } from 'vitest'
import { applyContent } from '../src/lib/content.js'
import { flatten, unflatten } from '../src/lib/flat.js'
import { buildGroups, buildTables } from '../backend/src/noi-dung.js'
import * as stars from '../src/data/stars.js'
import * as readings from '../src/data/palaceReadings.js'
import * as terms from '../src/data/terms.js'
import * as plain from '../src/data/plain.js'
import * as almanac from '../src/lib/almanac.js'
import * as months from '../src/data/months.js'
import * as match from '../src/data/match.js'

// Giống dữ liệu backend trả về từ SQL Server
const fromDb = async () => {
  const groups = await buildGroups()
  return {
    tables: Object.fromEntries(buildTables().map(([name, , rows]) => [name, structuredClone(rows)])),
    groups: groups.map((g) => ({ Ma: g.name, Tep: `src/${g.file}` })),
    loiGiai: structuredClone(groups.flatMap((g) => g.rows)),
  }
}
const data = (m) => Object.fromEntries(Object.entries(m).filter(([, v]) => typeof v !== 'function'))
const all = () => structuredClone([stars, readings, terms, plain, almanac, months, match].map(data))

describe('đọc dữ liệu từ SQL Server', () => {
  it('trải ra rồi dựng lại giữ nguyên hình dạng', () => {
    const v = { a: [['x', 'y'], ['z']], b: { 1: [true, 2.5] }, c: new Set(['p']), d: [] }
    expect(unflatten(flatten(v), v)).toEqual({ a: [['x', 'y'], ['z']], b: { 1: [true, 2.5] }, c: ['p'], d: [] })
  })

  it('áp dữ liệu từ bảng thì trang có đúng dữ liệu như trong mã', async () => {
    const before = all()
    const data = await fromDb()
    expect(applyContent(data)).toBeGreaterThan(40)
    expect(all()).toEqual(before)
  })

  it('sửa một câu trong bảng thì trang thấy câu mới', async () => {
    const data = await fromDb()
    const row = data.loiGiai.find((r) => r.Nhom === 'TOPIC_STAR' && r.Khoa1 === 'Phu Thê' && r.Khoa2 === 'Tử Vi' && r.ThuTu === 0)
    const old = row.NoiDung
    const sao = data.tables.Sao.find((r) => r.Ten === 'Tử Vi')
    const oldMeaning = sao.YNghia
    row.NoiDung = 'Câu đã sửa trong SSMS.'
    sao.YNghia = 'Ý nghĩa mới.'
    applyContent(data)
    expect(plain.TOPIC_STAR['Phu Thê']['Tử Vi'][0]).toBe('Câu đã sửa trong SSMS.')
    expect(stars.starInfo('Tử Vi').text).toBe('Ý nghĩa mới.')
    row.NoiDung = old
    sao.YNghia = oldMeaning
    applyContent(data)
    expect(plain.TOPIC_STAR['Phu Thê']['Tử Vi'][0]).toBe(old)
  })

  it('xóa một dòng trong danh sách thì danh sách ngắn lại, không để chỗ trống', async () => {
    const data = await fromDb()
    const original = structuredClone(data)
    const n = plain.TOPIC_STAR['Phu Thê']['Tử Vi'].length
    data.loiGiai = data.loiGiai.filter((r) => !(r.Nhom === 'TOPIC_STAR' && r.Khoa1 === 'Phu Thê' && r.Khoa2 === 'Tử Vi' && r.ThuTu === 0))
    applyContent(data)
    expect(plain.TOPIC_STAR['Phu Thê']['Tử Vi']).toHaveLength(n - 1)
    expect(plain.TOPIC_STAR['Phu Thê']['Tử Vi'].every(Boolean)).toBe(true)
    applyContent(original)
    expect(plain.TOPIC_STAR['Phu Thê']['Tử Vi']).toHaveLength(n)
  })
})

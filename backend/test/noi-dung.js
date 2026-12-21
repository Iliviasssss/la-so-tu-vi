import assert from 'node:assert/strict'
import { test } from 'node:test'
import { flatten, GROUPS } from '../src/noi-dung.js'

test('trải dữ liệu lồng nhau thành dòng', () => {
  assert.deepEqual(flatten('một câu'), [{ Khoa1: null, Khoa2: null, Khoa3: null, ThuTu: null, NoiDung: 'một câu', So: null }])
  const rows = flatten({ 'Phu Thê': { 'Tử Vi': ['a', 'b'] }, x: [1.5, 'c'] })
  assert.deepEqual(rows.map((r) => [r.Khoa1, r.Khoa2, r.ThuTu, r.NoiDung, r.So]), [
    ['Phu Thê', 'Tử Vi', 0, 'a', null], ['Phu Thê', 'Tử Vi', 1, 'b', null], ['x', null, 0, null, 1.5], ['x', null, 1, 'c', null],
  ])
  assert.equal(flatten({ a: { b: { c: { d: 'sâu' } } } })[0].Khoa3, 'c / d')
})

test('mỗi bộ dữ liệu có tên riêng và mô tả', () => {
  assert.equal(new Set(GROUPS.map((g) => g.name)).size, GROUPS.length)
  assert.ok(GROUPS.every((g) => g.about && g.file.endsWith('.js') && g.name.length <= 40))
})

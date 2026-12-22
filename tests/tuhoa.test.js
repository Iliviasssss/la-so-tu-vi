import { expect, it } from 'vitest'
import { buildChart, yearLuck } from '../src/lib/chart.js'
import { TU_HOA } from '../src/data/stars.js'

// Theo Tử Vi Đẩu Số Tân Biên và cách mặc định của tuvi.vn. Có trường phái đổi chỗ Khoa và Kỵ của tuổi Canh
it('tuổi Canh: Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ', () => {
  const c = buildChart({ gender: 'nam', calendar: 'solar', day: 10, month: 5, year: 1990, leap: false, hour: 3 })
  const at = (list) => list.map((h) => [h.hoa, h.star, c.palaces[h.palace].chi])
  const want = [['Lộc', 'Thái Dương', 'Ngọ'], ['Quyền', 'Vũ Khúc', 'Tỵ'], ['Khoa', 'Thái Âm', 'Thân'], ['Kỵ', 'Thiên Đồng', 'Thìn']]
  expect(at(c.hoa)).toEqual(want)
  expect(at(yearLuck(c, 2030).hoa)).toEqual(want)
})

it('mỗi can có bốn sao khác nhau', () => {
  expect(TU_HOA).toHaveLength(10)
  for (const row of TU_HOA) expect(new Set(row).size).toBe(4)
})

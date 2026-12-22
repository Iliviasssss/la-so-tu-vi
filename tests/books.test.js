import { expect, it } from 'vitest'
import { BOOK_TABLES } from '../src/data/books.js'
import { BRIGHT, TU_HOA } from '../src/data/stars.js'
import { CAN, CHI } from '../src/lib/canchi.js'

it('mọi dòng có đủ ô, không trống và không trùng tên', () => {
  for (const { head, rows } of Object.values(BOOK_TABLES)) {
    for (const r of rows) {
      expect(r).toHaveLength(head.length)
      expect(r.every((x) => x.trim())).toBe(true)
    }
    expect(new Set(rows.map((r) => r[0])).size).toBe(rows.length)
  }
})

it('điều trang so sánh nói về trang này đúng với dữ liệu đang dùng', () => {
  const canh = TU_HOA[CAN.indexOf('Canh')]
  expect(BOOK_TABLES.tuHoa.rows.find((r) => r[0] === 'Trang này').slice(1)).toEqual([canh[2], canh[3]])
  // Cột Tân Biên của bảng độ sáng: "Tý, Hợi: bình hòa. Sửu: miếu"
  const ma = { miếu: 'M', vượng: 'V', đắc: 'Đ', 'bình hòa': 'B', hãm: 'H' }
  for (const [stars, text] of BOOK_TABLES.doSang.rows)
    for (const star of stars.split(', '))
      for (const part of text.split('. ')) {
        const [places, level] = part.split(': ')
        for (const p of places.split(', ')) expect(`${star} ${p} ${BRIGHT[star][CHI.indexOf(p)]}`).toBe(`${star} ${p} ${ma[level]}`)
      }
})

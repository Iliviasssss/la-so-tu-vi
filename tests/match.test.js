import { expect, it } from 'vitest'
import { canRelation, chiRelation, cungPhi, duNien, readMatch } from '../src/lib/match.js'
import { matchHash, parseHash } from '../src/lib/link.js'
import { PHI_TEXT, TEMPER, TEMPER_PAIR } from '../src/data/match.js'
import { MAJOR_AT } from '../src/data/palaceReadings.js'

const today = { day: 16, month: 12, year: 2026 }
const p = (year, gender = 'nam', more) => ({ name: '', gender, calendar: 'solar', day: 10, month: 6, year, leap: false, hour: 4, ...more })

it('quan hệ địa chi và thiên can đúng bảng truyền thống', () => {
  const pairs = (want) => { const o = []; for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) if (chiRelation(a, b) === want) o.push(`${a}-${b}`); return o }
  expect(pairs('luc')).toEqual(['0-1', '2-11', '3-10', '4-9', '5-8', '6-7'])
  expect(pairs('xung')).toEqual(['0-6', '1-7', '2-8', '3-9', '4-10', '5-11'])
  expect(pairs('hai')).toEqual(['0-7', '1-6', '2-5', '3-4', '8-11', '9-10'])
  expect(pairs('tam')).toHaveLength(12)
  expect(canRelation(0, 5)).toBe('hop')
  expect(canRelation(0, 6)).toBe('xung')
  expect(canRelation(4, 5)).toBe('none')
})

it('cung phi và du niên', () => {
  expect([[1990, 'nam'], [1990, 'nu'], [2000, 'nam'], [2000, 'nu'], [1985, 'nam'], [1985, 'nu']].map((x) => cungPhi(...x))).toEqual(['Khảm', 'Cấn', 'Ly', 'Càn', 'Càn', 'Ly'])
  expect(['Càn', 'Đoài', 'Chấn', 'Khôn', 'Cấn', 'Khảm', 'Tốn', 'Ly'].map((q) => duNien('Càn', q))).toEqual(['Phục Vị', 'Sinh Khí', 'Ngũ Quỷ', 'Diên Niên', 'Thiên Y', 'Lục Sát', 'Họa Hại', 'Tuyệt Mệnh'])
  expect(Object.keys(PHI_TEXT)).toHaveLength(8)
  expect(Object.keys(TEMPER).sort()).toEqual(Object.keys(MAJOR_AT).sort())
  expect(Object.keys(TEMPER_PAIR)).toHaveLength(10)
})

it('đổi thứ tự hai người không đổi kết quả, mức nào cũng xuất hiện', () => {
  const seen = {}
  for (let a = 1960; a < 2008; a++) for (let b = 1960; b < 2008; b += 3) for (const k of ['doi', 'viec', 'nha']) {
    const x = readMatch(p(a), p(b, 'nu', { hour: b % 13, day: 1 + (b % 28) }), k, today)
    const y = readMatch(p(b, 'nu', { hour: b % 13, day: 1 + (b % 28) }), p(a), k, today)
    expect(y.total).toBeCloseTo(x.total)
    expect(JSON.stringify([x.items, x.messages, x.line])).not.toMatch(/undefined|\{a\}|\{b\}/)
    seen[k + x.level] = (seen[k + x.level] || 0) + 1
  }
  expect(Object.keys(seen)).toHaveLength(12)
})

it('chưa đủ 18 tuổi thì chỉ xem gia đình, bạn bè', () => {
  const r = readMatch(p(1990), p(2009, 'nu'), 'doi', today)
  expect(r.kind).toBe('nha')
  expect(r.items.some((x) => x.title.includes('chung một nhà'))).toBe(false)
  expect(readMatch(p(1990), p(2008, 'nu', { month: 12, day: 17 }), 'doi', today).minor).toBe(true)
  expect(readMatch(p(1990), p(2008, 'nu', { month: 12, day: 16 }), 'doi', today).minor).toBe(false)
})

it('không rõ giờ sinh vẫn xem được, link giữ đủ dữ liệu', () => {
  const a = p(1990, 'nam', { name: 'Nguyễn Minh An' })
  const b = p(1992, 'nu', { name: 'Trần Thu Hà', hour: -1 })
  const r = readMatch(a, b, 'doi', today)
  expect(r.messages).toHaveLength(1)
  const back = parseHash(matchHash(a, b, 'viec'))
  expect(back).toMatchObject({ page: 'hop-tuoi', a, b, kind: 'viec' })
})

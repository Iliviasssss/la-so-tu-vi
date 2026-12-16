import { expect, it } from 'vitest'
import { buildChart, yearLuck } from '../src/lib/chart.js'
import { CAN, CHI, napAm } from '../src/lib/canchi.js'
import { chartHash, parseHash } from '../src/lib/link.js'
import { readTerms, readTrangSinh } from '../src/lib/reading.js'
import { NAP_AM_INFO, TRANG_SINH_INFO } from '../src/data/terms.js'

const base = { gender: 'nam', calendar: 'solar', day: 15, month: 1, year: 1990, leap: false, hour: 3 }

it('tên tiếng Việt giữ nguyên qua link', () => {
  for (const name of ['Nguyễn Thị Ánh Tuyết', 'Đặng Hữu Nghĩa', 'Lê Ngọc Diễm', '']) {
    const h = chartHash({ ...base, name })
    expect(h).toMatch(/^[\x21-\x7e]+$/)
    expect(h).not.toContain('%')
    expect(parseHash(h).input).toEqual({ ...base, name })
    expect(parseHash(h.replace(/n=[^&]*&/, `ten=${encodeURIComponent(name)}&`)).input.name).toBe(name)
  }
  expect(parseHash(chartHash({ ...base, name: 'x' }).replace(/n=[^&]*/, 'n=***')).input.name).toBe('')
  expect(parseHash(`#/la-so?ten=${encodeURIComponent('Nguyễn'.normalize('NFD'))}&gt=nam&ngay=1990-1-15&gio=3`).input.name).toBe('Nguyễn')
})

it('mọi nạp âm và giai đoạn Tràng Sinh đều có giải thích', () => {
  for (let i = 0; i < 60; i++) expect(NAP_AM_INFO[napAm(i % 10, i % 12)], CAN[i % 10] + CHI[i % 12]).toBeTruthy()
  expect(Object.keys(TRANG_SINH_INFO)).toHaveLength(12)
})

it('giải thích đủ cho mọi tuổi, không có chỗ trống', () => {
  for (let year = 1960; year < 2020; year++) {
    const chart = buildChart({ ...base, year, hour: year % 13, gender: year % 2 ? 'nu' : 'nam' })
    const text = JSON.stringify([readTerms(chart, yearLuck(chart, 2026)), chart.palaces.map(readTrangSinh)])
    expect(text).not.toMatch(/undefined|null|NaN/)
  }
})

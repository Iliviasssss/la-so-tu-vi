import { expect, it } from 'vitest'
import { KEY, SALT } from '../src/data/vipKey.js'
import { hashPassword } from '../src/lib/vip.js'

it('mật khẩu sai không mở được, khoảng trắng và chữ hoa không ảnh hưởng', async () => {
  expect(KEY).toMatch(/^[0-9a-f]{64}$/)
  for (const p of ['', 'vip', '123456', 'tuvi']) expect(await hashPassword(p, SALT)).not.toBe(KEY)
  expect(await hashPassword(' TuVi1 ', 'a')).toBe(await hashPassword('tuvi1', 'a'))
})

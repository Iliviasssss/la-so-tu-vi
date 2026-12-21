// Đổi mật khẩu VIP: npm run mat-khau -- <mật khẩu mới>
// Ghi mã băm vào .env, không ghi mật khẩu. Các máy đã mở VIP trước đó vẫn mở tới khi hết hạn.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { hashPassword, newSalt } from '../src/password.js'

const pass = process.argv.slice(2).join(' ')
if (!pass.trim()) {
  console.error('Cách dùng: npm run mat-khau -- <mật khẩu mới>')
  process.exit(1)
}
const file = new URL('../.env', import.meta.url)
const example = new URL('../.env.example', import.meta.url)
let text = existsSync(file) ? readFileSync(file, 'utf8') : readFileSync(example, 'utf8')
const salt = newSalt()
const set = (key, value) => {
  const line = `${key}=${value}`
  text = new RegExp(`^${key}=.*$`, 'm').test(text) ? text.replace(new RegExp(`^${key}=.*$`, 'm'), line) : `${text.trimEnd()}\n${line}\n`
}
set('VIP_SALT', salt)
set('VIP_HASH', hashPassword(pass, salt))
writeFileSync(file, text)
console.log('Đã lưu mật khẩu VIP mới vào backend/.env. Khởi động lại máy chủ để áp dụng.')

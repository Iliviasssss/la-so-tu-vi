// Đổi mật khẩu VIP bản thử: npm run mat-khau -- matkhaumoi
// Mật khẩu ghi vào MAT-KHAU-VIP.txt (chỉ trên máy), mã băm ghi vào src/data/vipKey.js
import { randomBytes, randomInt } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import { hashPassword } from '../src/lib/vip.js'

const pass = process.argv[2] || `tuvi${randomInt(100000, 1000000)}`
const salt = randomBytes(16).toString('hex')
writeFileSync(new URL('../src/data/vipKey.js', import.meta.url), `// Tạo bằng: npm run mat-khau\nexport const SALT = '${salt}'\nexport const KEY = '${await hashPassword(pass, salt)}'\n`)
writeFileSync(new URL('../MAT-KHAU-VIP.txt', import.meta.url), `${pass}\n`)
console.log('Đã đổi mật khẩu VIP, xem trong MAT-KHAU-VIP.txt')

// Xác nhận bằng tay là đã nhận tiền của một đơn, khi chưa có dịch vụ báo tiền vào:
//   npm run da-nhan-tien -- TUVI8K2PQ7
// Mở app ngân hàng, thấy khoản tiền có nội dung đó và đủ số tiền thì mới chạy lệnh này.
import { closePool } from '../src/db.js'
import { findCode, receivePayment } from '../src/orders.js'
import { sqlStore } from '../src/sessions.js'

const code = findCode(process.argv.slice(2).join(' '))
if (!code) {
  console.error('Cách dùng: npm run da-nhan-tien -- <mã đơn, ví dụ TUVI8K2PQ7>')
  process.exit(1)
}
const order = await sqlStore.findOrder(code)
if (!order) {
  console.error(`Không có đơn ${code}.`)
} else {
  const r = await receivePayment(sqlStore, { ref: `tay-${code}-${Date.now()}`, amount: order.amount, content: code, by: 'tay' })
  const say = { paid: `Đã mở VIP ${order.days} ngày cho đơn ${code}. Trang của khách sẽ tự mở trong vài giây.`, already_paid: `Đơn ${code} đã nhận tiền từ trước.` }
  console.log(say[r.result] || `Không mở được: ${r.result}`)
}
await closePool()

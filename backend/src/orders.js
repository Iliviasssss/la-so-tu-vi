// Đơn nạp VIP và xử lý báo tiền vào. Dùng chung cho API, lệnh xác nhận bằng tay và bài kiểm tra.
import { randomInt } from 'node:crypto'
import { planOf } from './plans.js'
import { newToken, tokenHash } from './sessions.js'
import { qrSvg, vietQrPayload } from './vietqr.js'

const DAY = 24 * 60 * 60 * 1000
// Bỏ các chữ dễ nhầm: I, O, 0, 1
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export const PREFIX = 'TUVI'
export const newCode = () => PREFIX + Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')

// Tìm mã đơn trong nội dung chuyển khoản. Ngân hàng hay thêm chữ hoặc bỏ dấu cách nên chỉ xét chữ và số.
export function findCode(content) {
  const text = String(content || '').toUpperCase().replace(/[^A-Z0-9]/g, '')
  return new RegExp(`${PREFIX}[${ALPHABET}]{6}`).exec(text)?.[0] || null
}

export const bankReady = (bank) => !!(bank.bin && bank.account)

export async function createOrder(store, { planKey, bank, minutes }) {
  const plan = planOf(planKey)
  if (!plan) return { error: 'bad_plan' }
  if (!bankReady(bank)) return { error: 'no_bank' }
  const token = newToken()
  const expiresAt = new Date(Date.now() + minutes * 60 * 1000)
  let code
  for (let i = 0; i < 5 && !code; i++) {
    const c = newCode()
    if (await store.createOrder({ code: c, planKey: plan.key, amount: plan.amount, days: plan.days, tokenHash: tokenHash(token), expiresAt })) code = c
  }
  if (!code) throw new Error('Không tạo được mã đơn')
  const payload = vietQrPayload({ bin: bank.bin, account: bank.account, amount: plan.amount, content: code })
  return {
    code, token, expiresAt, plan: plan.name, amount: plan.amount, days: plan.days,
    bank: { name: bank.name, account: bank.account, owner: bank.owner },
    qr: await qrSvg(payload),
  }
}

// Trạng thái đơn, chỉ người giữ mã phiên của đơn mới hỏi được
export async function orderStatus(store, code, token) {
  const o = await store.findOrder(code)
  if (!o || !token || o.tokenHash !== tokenHash(token)) return null
  if (o.status === 'paid') return { status: 'paid', paidAt: o.paidAt }
  return { status: o.expiresAt > new Date() ? 'pending' : 'expired' }
}

// Một khoản tiền vào. ref: mã giao dịch, trùng thì bỏ qua.
// Đơn đã hết hạn mà tiền vẫn tới thì vẫn mở VIP, vì khách đã trả tiền.
export async function receivePayment(store, { ref, amount, content, by }) {
  if (!(await store.insertPayment({ ref, amount, content }))) return { result: 'duplicate' }
  const code = findCode(content)
  const order = code && await store.findOrder(code)
  let result
  if (!order) result = 'no_order'
  else if (order.status === 'paid') result = 'already_paid'
  else if (amount < order.amount) result = 'too_little'
  else {
    const paid = await store.markPaid(code, by || ref)
    if (paid) {
      await store.create(paid.tokenHash, new Date(Date.now() + paid.days * DAY), 'Nạp VIP ' + code)
      result = 'paid'
    } else result = 'already_paid'
  }
  await store.setPaymentResult(ref, order ? code : null, result)
  return { result, code: order ? code : null }
}

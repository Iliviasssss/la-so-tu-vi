import { useEffect, useRef, useState } from 'react'
import { createOrder, getPlans, orderStatus, saveOrder, saveToken, savedOrder } from '../lib/api.js'
import './qr-pay.css'

const money = (n) => `${n.toLocaleString('vi-VN')}đ`
const left = (to, now) => {
  const s = Math.max(0, Math.round((new Date(to) - now) / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
const ERR = {
  offline: 'Chưa kết nối được máy chủ. Bạn thử lại sau ít phút.',
  no_bank: 'Trang chưa khai báo tài khoản nhận tiền nên chưa nạp được.',
}

function Copy({ text }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500) } catch { /* trình duyệt chặn chép */ }
  }
  return <button type="button" className="link" onClick={copy}>{done ? 'Đã chép' : 'Chép'}</button>
}

// Chọn gói, hiện mã QR chuyển khoản, chờ tiền về rồi mở VIP
export default function QrPay({ onOk }) {
  const [plans, setPlans] = useState(undefined)
  const [order, setOrder] = useState(savedOrder)
  const [status, setStatus] = useState('pending')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [now, setNow] = useState(Date.now())
  const done = useRef(onOk)
  done.current = onOk

  useEffect(() => { getPlans().then(setPlans) }, [])

  // Hỏi máy chủ mỗi 3 giây. Tiền về trễ sau khi mã hết hạn vẫn được mở.
  useEffect(() => {
    if (!order) return
    let stop = false
    const tick = async () => {
      setNow(Date.now())
      const s = await orderStatus(order.code, order.token)
      if (stop) return
      if (s === 'paid') {
        saveToken(order.token)
        saveOrder(null)
        done.current()
      } else if (s) setStatus(s)
    }
    tick()
    const id = setInterval(tick, 3000)
    const clock = setInterval(() => setNow(Date.now()), 1000)
    return () => { stop = true; clearInterval(id); clearInterval(clock) }
  }, [order])

  const pick = async (key) => {
    setBusy(true)
    setError('')
    const r = await createOrder(key)
    setBusy(false)
    if (r.error) return setError(r.error === 'wait' ? `Bạn đã tạo nhiều mã. Thử lại sau khoảng ${r.minutes} phút nhé.` : ERR[r.error])
    const { token, code, expiresAt, plan, amount, bank, qr } = r
    const o = { token, code, expiresAt, plan, amount, bank, qr }
    saveOrder(o)
    setStatus('pending')
    setOrder(o)
  }
  const again = () => { saveOrder(null); setOrder(null) }

  if (plans === undefined && !order) return <p className="muted">Đang tải các gói VIP...</p>
  if (!order) {
    if (!plans) return <p className="error">{ERR.offline}</p>
    if (!plans.ready) return <p className="muted">{ERR.no_bank}</p>
    return (
      <div className="qr-plans">
        <p>Chọn gói, rồi quét mã QR bằng ứng dụng ngân hàng. VIP tự mở khi tiền về.</p>
        {plans.plans.map((p) => (
          <button key={p.key} type="button" className="plan" disabled={busy} onClick={() => pick(p.key)}>
            <b>{p.name}</b><span>{money(p.amount)}</span>
          </button>
        ))}
        {error && <p className="error" role="alert">{error}</p>}
      </div>
    )
  }

  const expired = status === 'expired'
  return (
    <div className="qr-pay">
      <img className={expired ? 'faded' : ''} src={`data:image/svg+xml;utf8,${encodeURIComponent(order.qr)}`} alt={`Mã QR chuyển ${money(order.amount)} vào tài khoản ${order.bank.account}, nội dung ${order.code}`} />
      <dl>
        <div><dt>Gói</dt><dd>{order.plan}</dd></div>
        {order.bank.name && <div><dt>Ngân hàng</dt><dd>{order.bank.name}</dd></div>}
        <div><dt>Số tài khoản</dt><dd>{order.bank.account} <Copy text={order.bank.account} /></dd></div>
        {order.bank.owner && <div><dt>Chủ tài khoản</dt><dd>{order.bank.owner}</dd></div>}
        <div><dt>Số tiền</dt><dd><b>{money(order.amount)}</b> <Copy text={String(order.amount)} /></dd></div>
        <div><dt>Nội dung</dt><dd><b className="code">{order.code}</b> <Copy text={order.code} /></dd></div>
      </dl>
      <p className="qr-status" role="status" aria-live="polite">
        {expired
          ? 'Mã QR đã hết hạn. Nếu bạn đã chuyển khoản, VIP vẫn sẽ mở khi tiền về.'
          : <>Đang chờ tiền về... Mã còn hiệu lực <b>{left(order.expiresAt, now)}</b>.</>}
      </p>
      <p className="muted small">Giữ đúng nội dung chuyển khoản để trang nhận ra bạn. Có thể đóng hộp này, mở lại vẫn thấy mã cũ.</p>
      <button type="button" className="link" onClick={again}>{expired ? 'Tạo mã mới' : 'Chọn gói khác'}</button>
    </div>
  )
}

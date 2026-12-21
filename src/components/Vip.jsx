import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { KEY, SALT } from '../data/vipKey.js'
import { hashPassword, isUnlocked, remember } from '../lib/vip.js'
import { API, checkVip, lockVip, savedToken, unlockVip } from '../lib/api.js'
import QrPay from './QrPay.jsx'

// Có backend thì máy chủ kiểm tra mật khẩu. Không có thì kiểm tra ngay trên trình duyệt (bản thử).
async function tryPassword(pass) {
  if (API) return unlockVip(pass)
  try {
    return await hashPassword(pass, SALT) === KEY ? { ok: true } : { error: 'wrong' }
  } catch {
    return { error: 'browser' }
  }
}
const ERRORS = {
  wrong: () => 'Mật khẩu chưa đúng. Bạn kiểm tra rồi nhập lại.',
  wait: (r) => `Bạn đã nhập sai nhiều lần. Thử lại sau khoảng ${r.minutes} phút nhé.`,
  offline: () => 'Chưa kết nối được máy chủ. Bạn thử lại sau ít phút.',
  browser: () => 'Trình duyệt này chưa mở khóa được. Bạn thử Chrome hoặc Safari bản mới.',
}

const Ctx = createContext({ vip: false, ask: () => {}, lock: () => {} })
export const useVip = () => useContext(Ctx)

const PERKS = [
  ['Lời khuyên cho từng mặt cuộc sống', 'Công việc, tiền bạc, tình cảm, sức khỏe: nên làm gì, tránh gì, giải thích bằng lời dễ hiểu.'],
  ['Vận hạn từng tháng', 'Chuyện chính của mỗi tháng và ngày tốt theo tuổi.'],
  ['Xem hợp tuổi', 'Vợ chồng, làm ăn chung, gia đình và bạn bè.'],
]
const Perks = () => <ul className="perks">{PERKS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>

function UnlockDialog({ onClose, onOk }) {
  const ref = useRef(null)
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  // Có backend thì mặc định nạp bằng mã QR, vẫn chuyển sang nhập mật khẩu được
  const [mode, setMode] = useState(API ? 'qr' : 'pass')
  useEffect(() => { ref.current.showModal() }, [])
  const submit = async (e) => {
    e.preventDefault()
    if (mode === 'qr') return
    if (!pass.trim()) return setError('Bạn nhập mật khẩu VIP.')
    setBusy(true)
    const r = await tryPassword(pass)
    if (r.ok) return onOk()
    setError(ERRORS[r.error](r))
    setBusy(false)
  }
  return (
    <dialog className="vip-box" ref={ref} aria-labelledby="vip-title" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <form onSubmit={submit} noValidate>
        <h2 id="vip-title">Mở khóa VIP</h2>
        <Perks />
        {mode === 'qr' ? <QrPay onOk={onOk} /> : (
          <>
            <label className="field">
              <span>Mật khẩu VIP</span>
              <input type="password" value={pass} autoFocus autoComplete="off" autoCapitalize="none" aria-invalid={!!error} aria-describedby="vip-error" onChange={(e) => { setPass(e.target.value); setError('') }} />
            </label>
            <p className="error" id="vip-error" role="alert">{error}</p>
          </>
        )}
        {API && (
          <button type="button" className="link vip-switch" onClick={() => { setMode(mode === 'qr' ? 'pass' : 'qr'); setError('') }}>
            {mode === 'qr' ? 'Có mật khẩu VIP? Nhập mật khẩu' : 'Nạp VIP bằng mã QR'}
          </button>
        )}
        <div className="actions">
          {mode === 'pass' && <button type="submit" className="btn cta" disabled={busy}>{busy ? 'Đang kiểm tra...' : 'Mở khóa'}</button>}
          <button type="button" className="btn" onClick={() => ref.current.close()}>{mode === 'qr' ? 'Đóng' : 'Để sau'}</button>
        </div>
      </form>
    </dialog>
  )
}

export function VipProvider({ children }) {
  const [vip, setVip] = useState(() => (API ? !!savedToken() : isUnlocked(KEY)))
  const [open, setOpen] = useState(false)
  // Hỏi lại máy chủ xem phiên VIP còn hạn không. Máy chủ chưa trả lời thì giữ nguyên.
  useEffect(() => { if (API) checkVip().then((v) => v !== null && setVip(v)) }, [])
  const value = useMemo(() => ({
    vip, ask: () => setOpen(true), lock: () => { if (API) lockVip(); else remember(''); setVip(false); window.scrollTo(0, 0) },
  }), [vip])
  const ok = () => {
    if (!API) remember(KEY)
    setVip(true)
    setOpen(false)
    // Chờ phần VIP hiện ra rồi mới cuộn tới
    setTimeout(() => document.getElementById('giai-nghia')?.scrollIntoView({ behavior: 'smooth' }), 100)
  }
  return <Ctx.Provider value={value}>{children}{open && <UnlockDialog onClose={() => setOpen(false)} onOk={ok} />}</Ctx.Provider>
}

export function VipPanel({ title }) {
  const { ask } = useVip()
  return (
    <section className="wrap read" id="vip">
      <div className="vip-panel">
        <div><h2>{title}</h2><Perks /></div>
        <button type="button" className="btn cta" onClick={ask}>Mở khóa VIP</button>
      </div>
    </section>
  )
}

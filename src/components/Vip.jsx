import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { KEY, SALT } from '../data/vipKey.js'
import { hashPassword, isUnlocked, remember } from '../lib/vip.js'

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
  useEffect(() => { ref.current.showModal() }, [])
  const submit = async (e) => {
    e.preventDefault()
    if (!pass.trim()) return setError('Bạn nhập mật khẩu VIP.')
    setBusy(true)
    try {
      if (await hashPassword(pass, SALT) === KEY) return onOk()
      setError('Mật khẩu chưa đúng. Bạn kiểm tra rồi nhập lại.')
    } catch {
      setError('Trình duyệt này chưa mở khóa được. Bạn thử Chrome hoặc Safari bản mới.')
    }
    setBusy(false)
  }
  return (
    <dialog className="vip-box" ref={ref} aria-labelledby="vip-title" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <form onSubmit={submit} noValidate>
        <h2 id="vip-title">Mở khóa VIP</h2>
        <Perks />
        {/* Sau này thay ô mật khẩu bằng mã QR nạp VIP */}
        <label className="field">
          <span>Mật khẩu VIP</span>
          <input type="password" value={pass} autoFocus autoComplete="off" autoCapitalize="none" aria-invalid={!!error} aria-describedby="vip-error" onChange={(e) => { setPass(e.target.value); setError('') }} />
        </label>
        <p className="error" id="vip-error" role="alert">{error}</p>
        <div className="actions">
          <button type="submit" className="btn cta" disabled={busy}>{busy ? 'Đang kiểm tra...' : 'Mở khóa'}</button>
          <button type="button" className="btn" onClick={() => ref.current.close()}>Để sau</button>
        </div>
      </form>
    </dialog>
  )
}

export function VipProvider({ children }) {
  const [vip, setVip] = useState(() => isUnlocked(KEY))
  const [open, setOpen] = useState(false)
  const value = useMemo(() => ({
    vip, ask: () => setOpen(true), lock: () => { remember(''); setVip(false); window.scrollTo(0, 0) },
  }), [vip])
  const ok = () => {
    remember(KEY)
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

import { useMemo, useState } from 'react'
import { HOURS, napAm, yearCC } from '../lib/canchi.js'
import { resolveBirth } from '../lib/chart.js'
import { isValidSolar, leapMonthOf } from '../lib/lunar.js'
import { cleanName } from '../lib/link.js'

export function Segmented({ label, value, options, onChange }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map(([v, text]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}>{text}</button>
      ))}
    </div>
  )
}

const range = (n) => Array.from({ length: n }, (_, i) => i + 1)

export default function BirthForm({ initial, onSubmit, onCancel, unknownHour, submitLabel = 'Lập lá số', cancelLabel = 'Quay lại lá số' }) {
  const [f, setF] = useState(() => ({
    name: '', gender: 'nam', calendar: 'solar', day: '', month: '', year: '', leap: false, hour: '', ...initial,
  }))
  const [tried, setTried] = useState(false)
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }))

  const day = Number(f.day), month = Number(f.month), year = Number(f.year)
  const yearOk = Number.isInteger(year) && year >= 1900 && year <= 2100
  const filled = day && month && yearOk
  const leapMonth = useMemo(() => (f.calendar === 'lunar' && yearOk ? leapMonthOf(year) : 0), [f.calendar, year, yearOk])
  const leap = f.leap && leapMonth === month

  const { birth, dateError } = useMemo(() => {
    if (!filled) return { dateError: f.year && !yearOk ? 'Năm sinh cần nằm trong khoảng 1900 đến 2100.' : '' }
    if (f.calendar === 'solar' && !isValidSolar(day, month, year)) return { dateError: `Tháng ${month}/${year} không có ngày ${day}.` }
    const b = resolveBirth({ calendar: f.calendar, day, month, year, leap, hour: Math.max(0, Number(f.hour || 0)) })
    return b ? { birth: b } : { dateError: `Tháng ${month} âm lịch năm ${year} không có ngày ${day}.` }
  }, [filled, f.calendar, f.year, f.hour, day, month, year, yearOk, leap])

  const missing = !filled ? 'Bạn chọn đủ ngày, tháng, năm sinh.' : f.hour === '' ? 'Bạn chọn giờ sinh.' : ''

  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (!birth || f.hour === '') return
    onSubmit({ name: cleanName(f.name), gender: f.gender, calendar: f.calendar, day, month, year, leap, hour: Number(f.hour) })
  }

  const cc = birth && yearCC(birth.lunar.year)
  return (
    <form className="form" onSubmit={submit} noValidate>
      <label className="field">
        <span>Họ tên</span>
        <input value={f.name} maxLength={60} autoComplete="off" onChange={(e) => set('name', e.target.value)} placeholder="Nguyễn Minh An" />
      </label>

      <div className="row2">
        <div className="field">
          <span>Giới tính</span>
          <Segmented label="Giới tính" value={f.gender} onChange={(v) => set('gender', v)} options={[['nam', 'Nam'], ['nu', 'Nữ']]} />
        </div>
        <div className="field">
          <span>Ngày sinh theo</span>
          <Segmented label="Loại lịch" value={f.calendar} onChange={(v) => set('calendar', v)} options={[['solar', 'Dương lịch'], ['lunar', 'Âm lịch']]} />
        </div>
      </div>

      <div className="row3">
        <label className="field">
          <span>Ngày</span>
          <select value={f.day} onChange={(e) => set('day', e.target.value)}>
            <option value="" disabled>Ngày</option>
            {range(f.calendar === 'solar' ? 31 : 30).map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Tháng</span>
          <select value={f.month} onChange={(e) => set('month', e.target.value)}>
            <option value="" disabled>Tháng</option>
            {range(12).map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Năm</span>
          <input value={f.year} inputMode="numeric" maxLength={4} placeholder="1990" onChange={(e) => set('year', e.target.value.replace(/\D/g, ''))} />
        </label>
      </div>

      {leapMonth > 0 && leapMonth === month && (
        <label className="check"><input type="checkbox" checked={f.leap} onChange={(e) => set('leap', e.target.checked)} /> Sinh vào tháng {month} nhuận</label>
      )}

      <label className="field">
        <span>Giờ sinh</span>
        <select value={f.hour} onChange={(e) => set('hour', e.target.value)}>
          <option value="" disabled>Chọn khung giờ</option>
          {HOURS.map((h) => <option key={h.id} value={h.id}>{h.label}</option>)}
          {unknownHour && <option value={-1}>Không rõ giờ sinh</option>}
        </select>
      </label>

      <p className="convert" aria-live="polite">
        {birth ? (
          <>
            {f.calendar === 'solar'
              ? <>Âm lịch: <b>{birth.lunar.day}/{birth.lunar.month}{birth.lunar.leap ? ' nhuận' : ''}/{birth.lunar.year}</b></>
              : <>Dương lịch: <b>{birth.solar.day}/{birth.solar.month}/{birth.solar.year}</b></>}
            , năm <b>{cc.name}</b>, mệnh <b>{napAm(cc.can, cc.chi)}</b>
          </>
        ) : dateError ? <span className="error">{dateError}</span> : 'Ngày quy đổi sẽ hiện ở đây.'}
      </p>
      {tried && missing && !dateError && <p className="error" role="alert">{missing}</p>}

      <div className="actions">
        <button className="btn cta" type="submit">{submitLabel}</button>
        {onCancel && <button className="btn" type="button" onClick={onCancel}>{cancelLabel}</button>}
      </div>
    </form>
  )
}

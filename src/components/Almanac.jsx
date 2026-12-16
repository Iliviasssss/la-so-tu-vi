import { useMemo, useState } from 'react'
import { ACTIVITIES, WEEKDAYS, dayInfo, suits } from '../lib/almanac.js'
import { CHI, mod } from '../lib/canchi.js'
import { jdFromDate, jdToDate } from '../lib/lunar.js'

const today = () => { const t = new Date(); return { day: t.getDate(), month: t.getMonth() + 1, year: t.getFullYear() } }
const same = (a, b) => a.day === b.day && a.month === b.month && a.year === b.year

export default function Almanac({ initial, chart }) {
  const now = today()
  const [sel, setSel] = useState(initial || now)
  const [view, setView] = useState({ month: sel.month, year: sel.year })
  const [act, setAct] = useState('')
  const [chi, setChi] = useState(chart ? String(chart.pillars.year.chi) : '')

  const days = useMemo(() => {
    const first = jdFromDate(1, view.month, view.year)
    const start = first - mod(first, 7)
    const next = view.month === 12 ? jdFromDate(1, 1, view.year + 1) : jdFromDate(1, view.month + 1, view.year)
    const len = Math.ceil((next - start) / 7) * 7
    return Array.from({ length: len }, (_, i) => {
      const d = jdToDate(start + i)
      return dayInfo(d.day, d.month, d.year)
    })
  }, [view])

  const info = useMemo(() => dayInfo(sel.day, sel.month, sel.year), [sel])
  const clash = (d) => chi !== '' && d.xungChi === Number(chi)
  const match = (d) => act && suits(d, act) && !clash(d)
  const inMonth = days.filter((d) => d.month === view.month)
  const matches = act ? inMonth.filter(match) : []

  const move = (n) => setView((v) => {
    const k = v.year * 12 + v.month - 1 + n
    const year = Math.floor(k / 12)
    return year < 1900 || year > 2100 ? v : { year, month: mod(k, 12) + 1 }
  })
  const choose = (d) => {
    setSel({ day: d.day, month: d.month, year: d.year })
    if (d.month !== view.month) setView({ month: d.month, year: d.year })
  }

  const l = info.lunar
  return (
    <section className="wrap alm">
      <div className="alm-head">
        <h1>Lịch vạn niên</h1>
        <div className="stepper">
          <button type="button" className="btn" aria-label="Tháng trước" onClick={() => move(-1)}>‹</button>
          <select aria-label="Tháng" value={view.month} onChange={(e) => setView({ ...view, month: Number(e.target.value) })}>
            {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>Tháng {i + 1}</option>)}
          </select>
          <select aria-label="Năm" value={view.year} onChange={(e) => setView({ ...view, year: Number(e.target.value) })}>
            {Array.from({ length: 201 }, (_, i) => <option key={i}>{1900 + i}</option>)}
          </select>
          <button type="button" className="btn" aria-label="Tháng sau" onClick={() => move(1)}>›</button>
          <button type="button" className="btn" onClick={() => choose(now)}>Hôm nay</button>
        </div>
      </div>

      <div className="alm-filter">
        <label>Tìm ngày cho việc
          <select value={act} onChange={(e) => setAct(e.target.value)}>
            <option value="">Chưa chọn</option>
            {ACTIVITIES.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label>Tránh ngày xung với tuổi
          <select value={chi} onChange={(e) => setChi(e.target.value)}>
            <option value="">Chưa chọn</option>
            {CHI.map((c, i) => <option key={c} value={i}>{c}</option>)}
          </select>
        </label>
        {act && <p aria-live="polite">{matches.length ? <>Tháng {view.month} có <b>{matches.length} ngày</b> hợp: {matches.map((d) => d.day).join(', ')}.</> : <>Tháng {view.month} không có ngày nào hợp. Bạn thử tháng khác.</>}</p>}
      </div>

      <div className="alm-body">
        <div>
          <div className="cal">
            {WEEKDAYS.map((w, i) => <div key={w} className={`wd${i === 6 ? ' sun' : ''}`}><span>{w}</span><abbr title={w}>{i === 6 ? 'CN' : `T${i + 2}`}</abbr></div>)}
            {days.map((d) => {
              const cls = ['day']
              if (d.month !== view.month) cls.push('out')
              if (same(d, sel)) cls.push('sel')
              if (same(d, now)) cls.push('now')
              if (d.weekday === 6 || d.holidays.length) cls.push('sun')
              if (match(d)) cls.push('match')
              else if (act) cls.push('fade')
              return (
                <button
                  key={d.jd} type="button" className={cls.join(' ')} aria-pressed={same(d, sel)} onClick={() => choose(d)}
                  aria-label={`${d.day}/${d.month}/${d.year}, âm lịch ${d.lunar.day}/${d.lunar.month}, ${d.good ? 'hoàng đạo' : 'hắc đạo'}`}
                >
                  <span className="d-top"><b>{d.day}</b>{d.good && <i className="dot good" />}</span>
                  <span className={`d-lunar${d.lunar.day === 1 || d.lunar.day === 15 ? ' key' : ''}`}>{d.lunar.day === 1 || d.day === 1 ? `${d.lunar.day}/${d.lunar.month}` : d.lunar.day}</span>
                  <span className="d-cc">{d.holidays[0] || d.cc.name}</span>
                </button>
              )
            })}
          </div>
          <p className="cal-note"><i className="dot good" /> Ngày hoàng đạo. Số nhỏ là ngày âm lịch.</p>
        </div>

        <article className="day-info">
          <p className="muted">{WEEKDAYS[info.weekday]}, {info.day}/{info.month}/{info.year}</p>
          <h2>{l.day} tháng {l.month}{l.leap ? ' nhuận' : ''} năm {info.yearCC.name}</h2>
          <p>Ngày {info.cc.name}, tháng {info.monthCC.name}. Nạp âm {info.napAm}, tiết {info.tietKhi}.</p>
          {info.holidays.length > 0 && <p className="holi">{info.holidays.join(', ')}</p>}
          <p className="tags">
            <span className={`tag ${info.good ? 'gold' : ''}`}>{info.good ? 'Hoàng đạo' : 'Hắc đạo'} {info.god}</span>
            <span className="tag">Trực {info.truc}</span>
            <span className="tag">Sao {info.tu}</span>
            {info.warnings.map((w) => <span key={w} className="tag red">{w}</span>)}
          </p>
          {clash(info) && <p className="error">Ngày này xung với tuổi {CHI[Number(chi)]}, nên tránh việc lớn.</p>}

          <div className="two">
            <div><h3>Nên làm</h3><ul>{info.nen.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3>Nên kiêng</h3><ul>{info.ky.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          {(info.warnings.length > 0 || !info.good) && <p className="muted">Việc nên làm xét theo trực. Hôm nay {[!info.good && 'là ngày hắc đạo', info.warnings.length && `phạm ${info.warnings.join(', ')}`].filter(Boolean).join(' và ')}, việc lớn nên chọn ngày khác.</p>}

          <dl className="facts">
            <div><dt>Hướng xuất hành</dt><dd>Hỷ thần {info.hyThan}, Tài thần {info.taiThan}</dd></div>
            <div><dt>Tuổi xung</dt><dd>{CHI[info.xungChi]}, nặng nhất là {info.xung.join(' và ')}</dd></div>
          </dl>

          <h3>Giờ hoàng đạo</h3>
          <ul className="hours">
            {info.hours.filter((h) => h.good).map((h) => <li key={h.chi}><b>{CHI[h.chi]}</b> {h.range}<span>{h.god}</span></li>)}
          </ul>
        </article>
      </div>
    </section>
  )
}

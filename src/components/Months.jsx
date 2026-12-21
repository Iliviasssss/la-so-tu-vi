import { useEffect, useMemo, useState } from 'react'
import { solarToLunar } from '../lib/lunar.js'
import { currentMonth, monthRange, monthTones, readMonth } from '../lib/months.js'
import { Tone, YearStepper } from './Reading.jsx'

const dm = (d) => `${d.day}/${d.month}`
const today = () => {
  const t = new Date()
  return solarToLunar(t.getDate(), t.getMonth() + 1, t.getFullYear())
}
const Days = ({ list }) => <span className="days">{list.map((d) => <span key={dm(d)}><b>{dm(d)}</b> {d.weekday}</span>)}</span>

export default function Months({ chart, year, minYear, onYear, onWhy }) {
  const now = useMemo(today, [])
  const [month, setMonth] = useState(() => currentMonth(now, year))
  useEffect(() => setMonth(currentMonth(now, year)), [now, year])
  const all = useMemo(() => monthTones(chart, year), [chart, year])
  const m = useMemo(() => readMonth(chart, year, month, all), [chart, year, month, all])
  return (
    <section className="wrap read plain" id="tung-thang">
      <h2>Vận hạn từng tháng</h2>
      <div className="year-head">
        <h3>Năm {year}</h3>
        <YearStepper year={year} minYear={minYear} onYear={onYear} />
      </div>
      <div className="month-pick" role="group" aria-label="Chọn tháng âm lịch">
        {all.map((x) => {
          const r = monthRange(x.month, year)
          return (
            <button key={x.month} type="button" aria-pressed={x.month === month} onClick={() => setMonth(x.month)}>
              <b>Tháng {x.month}</b>
              <span>{dm(r.from)} - {dm(r.to)}</span>
              <i className={`dot ${x.tone.key}`} title={x.tone.label} />
            </button>
          )
        })}
      </div>
      <p className="keydots"><span><i className="dot good" /> Thuận lợi</span><span><i className="dot" /> Cân bằng</span><span><i className="dot hard" /> Nhiều thử thách</span><span>Tháng âm lịch, bên dưới là ngày dương</span></p>
      <div className="month-body" aria-live="polite">
        <div>
          <header className="art-head">
            <h3>Tháng {month} âm lịch: {m.area}</h3><Tone tone={m.tone} />
          </header>
          <p className="muted">Từ {dm(m.from)}/{m.from.year} đến {dm(m.to)}/{m.to.year} dương lịch{m.leap ? ', gồm cả tháng nhuận' : ''}{now.year === year && now.month === month ? '. Đây là tháng hiện tại' : ''}.</p>
          <p className="say">{m.focus}</p>
          <p><b>Việc nên làm:</b> {m.advice}</p>
          {m.deed && <p><b>Việc thiện nên làm:</b> {m.deed}</p>}
          <button type="button" className="link" onClick={() => onWhy(m.palace)}>Vì sao nói vậy?</button>
        </div>
        <dl className="month-facts">
          <div><dt>Dễ có tin tốt về {m.gain.area}</dt><dd>{m.gain.text}</dd></div>
          <div><dt>Cần để ý {m.watch.area}</dt><dd>{m.watch.text}</dd></div>
          <div><dt>Ngày tốt theo tuổi của bạn</dt><dd>{m.days.good.length ? <Days list={m.days.good} /> : 'Tháng này không có ngày nào thật đẹp.'}</dd></div>
          <div><dt>Ngày nên tránh việc lớn</dt><dd><Days list={m.days.clash} /></dd></div>
        </dl>
      </div>
    </section>
  )
}

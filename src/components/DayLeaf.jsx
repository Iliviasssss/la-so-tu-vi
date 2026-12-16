import { dayInfo, WEEKDAYS } from '../lib/almanac.js'

// Tờ lịch bloc của hôm nay
export default function DayLeaf() {
  const t = new Date()
  const d = dayInfo(t.getDate(), t.getMonth() + 1, t.getFullYear())
  return (
    <aside className="leaf" aria-label="Lịch hôm nay">
      <div className="leaf-stub">Tháng {d.month} năm {d.year}</div>
      <div className={`leaf-day${d.weekday === 6 ? ' sun' : ''}`}>{d.day}</div>
      <div className="leaf-week">{WEEKDAYS[d.weekday]}</div>
      <div className="leaf-lunar">
        <div><b>{d.lunar.day}</b><span>tháng {d.lunar.month}{d.lunar.leap ? ' nhuận' : ''}</span></div>
        <dl>
          <div><dt>Ngày</dt><dd>{d.cc.name}</dd></div>
          <div><dt>Tháng</dt><dd>{d.monthCC.name}</dd></div>
          <div><dt>Năm</dt><dd>{d.yearCC.name}</dd></div>
        </dl>
      </div>
      <p className="leaf-note">
        <span className={`tag ${d.good ? 'gold' : ''}`}>{d.good ? 'Hoàng đạo' : 'Hắc đạo'}</span> {d.god}, trực {d.truc}
      </p>
      <a href="#/lich">Xem việc nên làm hôm nay</a>
    </aside>
  )
}

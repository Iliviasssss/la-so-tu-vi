import { useEffect, useMemo, useState } from 'react'
import { buildChart } from './lib/chart.js'
import { HOURS } from './lib/canchi.js'
import { isValidSolar } from './lib/lunar.js'
import BirthForm from './components/BirthForm.jsx'
import DayLeaf from './components/DayLeaf.jsx'
import ChartPage from './components/ChartPage.jsx'
import Almanac from './components/Almanac.jsx'

// Dữ liệu lá số nằm sau dấu # nên không gửi lên máy chủ khi mở link
function parseHash() {
  const [path, query = ''] = location.hash.replace(/^#\/?/, '').split('?')
  const q = new URLSearchParams(query)
  const [year, month, day] = (q.get('ngay') || '').split('-').map(Number)
  const calendar = q.get('lich') === 'am' ? 'lunar' : 'solar'
  const hour = Number(q.get('gio') ?? NaN)
  const okDate = year >= 1900 && year <= 2100 && (calendar === 'lunar' || isValidSolar(day, month, year))
  const input = okDate && HOURS[hour]
    ? { name: (q.get('ten') || '').slice(0, 60), gender: q.get('gt') === 'nu' ? 'nu' : 'nam', calendar, day, month, year, leap: q.get('nhuan') === '1', hour }
    : null
  return { page: path === 'lich' ? 'lich' : 'la-so', input, date: okDate ? { day, month, year } : null, hadQuery: !!query }
}

export function chartHash(i) {
  const q = new URLSearchParams({ ten: i.name, gt: i.gender, ngay: `${i.year}-${i.month}-${i.day}`, gio: i.hour })
  if (i.calendar === 'lunar') q.set('lich', 'am')
  if (i.leap) q.set('nhuan', '1')
  return `#/la-so?${q}`
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const [lastInput, setLastInput] = useState(route.page === 'la-so' ? route.input : null)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    const on = () => {
      const r = parseHash()
      setRoute(r)
      setEditing(false)
      if (r.page === 'la-so' && r.input) setLastInput(r.input)
      window.scrollTo(0, 0)
    }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const chart = useMemo(() => (lastInput ? buildChart(lastInput) : null), [lastInput])
  const onChart = route.page === 'la-so' && route.input && chart
  const showForm = route.page === 'la-so' && (!onChart || editing)

  const submit = (input) => {
    const next = chartHash(input)
    if (next === location.hash) setEditing(false)
    else location.hash = next
  }

  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href={chart ? chartHash(lastInput) : '#/la-so'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 1h22v22H1zM1 8.3h22M1 15.7h22M8.3 1v22M15.7 1v22" /><path className="mid" d="M8.3 8.3h7.4v7.4H8.3z" /></svg>
            Lá số Tử Vi
          </a>
          <nav aria-label="Trang">
            <a href={chart ? chartHash(lastInput) : '#/la-so'} aria-current={route.page === 'la-so' ? 'page' : undefined}>Lá số</a>
            <a href="#/lich" aria-current={route.page === 'lich' ? 'page' : undefined}>Lịch vạn niên</a>
          </nav>
        </div>
      </header>

      <main>
        {showForm && (
          <section className="hero wrap">
            <div>
              <h1>Lập lá số Tử Vi</h1>
              <p className="lead">Nhập ngày giờ sinh để an sao, xem 12 cung và đọc luận giải. Dữ liệu được tính ngay trên máy của bạn.</p>
              {route.page === 'la-so' && route.hadQuery && !onChart && (
                <p className="error" role="alert">Link lá số này thiếu hoặc sai ngày giờ sinh. Bạn nhập lại bên dưới nhé.</p>
              )}
              <BirthForm initial={lastInput} onSubmit={submit} onCancel={onChart ? () => setEditing(false) : null} />
            </div>
            <DayLeaf />
          </section>
        )}
        {onChart && !editing && <ChartPage key={location.hash} chart={chart} onEdit={() => { setEditing(true); window.scrollTo(0, 0) }} />}
        {route.page === 'lich' && <Almanac initial={route.date} chart={chart} />}
      </main>

      <footer className="wrap foot">
        <p>Luận giải được ghép tự động từ ý nghĩa truyền thống của các sao, chỉ để tham khảo và chiêm nghiệm. Không thay cho lời khuyên y tế, pháp lý hay tài chính.</p>
        <p>An sao theo phái Việt Nam, âm lịch tính theo múi giờ +7. Tháng nhuận: từ ngày 16 tính sang tháng sau.</p>
      </footer>
    </>
  )
}

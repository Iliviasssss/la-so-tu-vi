import { list, plainPalace, readPlain } from '../lib/plain.js'
import { Tone } from './Reading.jsx'
import { Cautions, Talents } from './Talents.jsx'
import Flying from './Flying.jsx'
import { useVip } from './Vip.jsx'
import { KIND_NOTE } from '../data/kindness.js'
import { BOOK } from '../data/sources.js'

const cap = (s) => s[0].toUpperCase() + s.slice(1)

function Advice({ dos, avoids }) {
  return (
    <dl className="advice">
      {dos.length > 0 && <div className="do"><dt>Nên</dt><dd>{dos.map((x) => <p key={x}>{x}</p>)}</dd></div>}
      {avoids.length > 0 && <div className="avoid"><dt>Tránh</dt><dd>{avoids.map((x) => <p key={x}>{x}</p>)}</dd></div>}
    </dl>
  )
}

// Hóa giải bằng việc thiện
export function Deeds({ list: items }) {
  return (
    <div className="tip deeds">
      <b>Việc thiện nên làm</b>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
      <p className="muted small">{KIND_NOTE}</p>
    </div>
  )
}

// Phần lời thường ở đầu mỗi cung
export function PlainPalace({ chart, index }) {
  const r = plainPalace(chart, index)
  return (
    <div className="plain-lead">
      <p className="say">{r.headline}</p>
      <p>{r.text.join(' ')}</p>
      <Advice {...r} />
    </div>
  )
}

function Self({ self, tips }) {
  return (
    <div className="self">
      <div>
        <h3>{self.title}</h3>
        <p className="say">{self.lines.join(' ')}</p>
        <p>{self.life.join(' ')}</p>
        {tips && <div className="tip"><b>Điều giúp bạn đi xa hơn</b>{self.tips.map((t) => <p key={t}>{t}</p>)}</div>}
      </div>
      <div className="traits">
        <div><h4>Điểm mạnh</h4><ul>{self.good.map((s) => <li key={s}>{s}</li>)}</ul></div>
        <div><h4>Điểm cần lưu ý</h4><ul>{self.weak.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </div>
    </div>
  )
}

function Keys({ keys }) {
  return (
    <div className="keys">
      {keys.map((k) => (
        <div key={k.title} className={k.kind}>
          <span>{k.title}</span>
          <b>{cap(k.area)}</b>
          <p>{k.text}</p>
        </div>
      ))}
    </div>
  )
}

// Phần miễn phí: biết mình là người thế nào và điều đáng nhớ. Lời khuyên từng mặt nằm trong VIP
export function Summary({ chart, year }) {
  const { ask } = useVip()
  const r = readPlain(chart, year)
  const y = r.year
  return (
    <section className="wrap read plain" id="tom-tat">
      <h2>Lá số này nói gì về {chart.input.name || 'bạn'}?</h2>
      <Self self={r.self} />
      <h3>Ba điều đáng nhớ nhất</h3>
      <Keys keys={r.keys} />
      <h3 className="with-tag">Năm {y.year} của bạn: {y.area} <Tone tone={y.tone} /></h3>
      <p>{y.text.join(' ')}</p>
      <div className="more">
        <p><b>Muốn biết nên làm gì tiếp theo?</b> VIP có lời khuyên về {list(r.topics.map((t) => t.title.toLowerCase()))}, và từng tháng trong năm.</p>
        <button type="button" className="btn" onClick={ask}>Đọc tiếp với VIP</button>
      </div>
    </section>
  )
}

export default function Plain({ chart, year, onWhy, onAll, onMonths }) {
  const r = readPlain(chart, year)
  const { self, stage, year: y } = r
  const why = (i) => <button type="button" className="link" onClick={() => onWhy(i)}>Vì sao nói vậy?</button>
  return (
    <section className="wrap read plain" id="giai-nghia">
      <h2>Lá số này nói gì về {chart.input.name || 'bạn'}?</h2>

      <Self self={self} tips />

      <h3>Ba điều đáng nhớ nhất</h3>
      <Keys keys={r.keys} />

      <h3>Từng mặt trong cuộc sống</h3>
      <div className="topics">
        {r.topics.map((t) => (
          <article key={t.title}>
            <header><h4>{t.title}</h4><Tone tone={t.tone} /></header>
            <p className="say">{t.headline}</p>
            <p>{t.text.join(' ')}</p>
            <Advice {...t} />
            {why(t.palace.index)}
          </article>
        ))}
      </div>
      <button type="button" className="btn" onClick={onAll}>Xem đủ 12 mặt của cuộc sống</button>

      <Talents chart={chart} child={r.child} />

      <Flying chart={chart} child={r.child} />

      <h3>Bạn đang ở đâu trên đường đời</h3>
      <div className="now">
        {stage && (
          <article>
            <header><h4>Từ {stage.from} đến {stage.to} tuổi: {stage.area}</h4><Tone tone={stage.tone} /></header>
            <p>{stage.text.join(' ')}</p>
            <p><b>Việc nên làm:</b> {stage.todo}</p>
            {stage.next && <p className="muted">Từ {stage.next.from} tuổi, trọng tâm chuyển sang {stage.next.area}.</p>}
            {why(stage.index)}
          </article>
        )}
        <article>
          <header><h4>Năm {y.year}: {y.area}</h4><Tone tone={y.tone} /></header>
          <p>{y.text.join(' ')}</p>
          <p><b>Việc nên làm:</b> {y.todo}</p>
          <dl className="year-facts">
            <div><dt>Dễ có tin tốt về</dt><dd>{y.gain}</dd></div>
            <div><dt>Nên cẩn thận về</dt><dd>{y.watch}</dd></div>
            <div><dt>Tháng thuận hơn</dt><dd>{list(y.easy)} âm lịch</dd></div>
            <div><dt>Tháng nên chậm lại</dt><dd>{list(y.hard)} âm lịch</dd></div>
          </dl>
          {y.han && <p><b>{y.han.title}.</b> {y.han.text}</p>}
          <Deeds list={y.deeds} />
          <div className="links-row">{why(y.index)}<button type="button" className="link" onClick={onMonths}>Xem từng tháng</button></div>
        </article>
      </div>
      <Cautions chart={chart} child={r.child} />

      <p className="muted small">Tuổi ghi ở đây là tuổi mụ, lớn hơn tuổi tính theo ngày sinh khoảng một tuổi. Phần sức khỏe không phải chẩn đoán y tế. Năm tuổi, năm xung và việc thiện nên làm có tham khảo sách {BOOK}.</p>
    </section>
  )
}

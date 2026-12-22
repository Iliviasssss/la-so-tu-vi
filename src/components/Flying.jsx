import { readFlying } from '../lib/flying.js'
import { BOOK_HALAC } from '../data/sources.js'
import './talents.css'

export default function Flying({ chart, child }) {
  const groups = readFlying(chart, child)
  if (!groups.length) return null
  return (
    <>
      <h3>Tâm sức, công việc và tiền bạc đi về đâu</h3>
      <div className="talents fly">
        {groups.map((g) => (
          <section key={g.key}>
            <h4>{g.title}</h4>
            <dl>{g.items.map((x) => <div key={x.hoa}><dt>{x.label}: {x.area}</dt><dd>{x.text}</dd></div>)}</dl>
            {g.note && <p>{g.note}</p>}
          </section>
        ))}
      </div>
      <details className="expert">
        <summary>Căn cứ theo sao</summary>
        <ul>{groups.map((g) => <li key={g.key}><b>{g.from}</b>: {g.items.map((x) => x.basis).join(', ')}.</li>)}</ul>
      </details>
      <p className="muted small">Phần này đọc theo phi hóa, có tham khảo sách {BOOK_HALAC}. Đây là một cách xem khác, nên có thể không trùng hết với các mục khác. Lời văn do trang tự viết, không phải tư vấn tài chính.</p>
    </>
  )
}

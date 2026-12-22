import { readCautions, readTalents } from '../lib/talents.js'
import { CAUTION_NOTE } from '../data/cautions.js'
import { BOOK_TONGHOP } from '../data/sources.js'
import './talents.css'

export function Talents({ chart, child }) {
  const groups = readTalents(chart, child)
  if (!groups.length) return null
  return (
    <>
      <h3>Năng khiếu và sở trường</h3>
      <div className="talents">
        {groups.map((g) => (
          <section key={g.key}>
            <h4>{g.title}</h4>
            <dl>{g.items.map((x) => <div key={x.key}><dt>{x.name}</dt><dd>{x.text}</dd></div>)}</dl>
          </section>
        ))}
      </div>
      <details className="expert">
        <summary>Căn cứ theo sao</summary>
        <ul>{groups.flatMap((g) => g.items.map((x) => <li key={g.key + x.key}><b>{x.name}</b>: {x.basis.join(', ')}.</li>))}</ul>
      </details>
      <p className="muted small">Đây là gợi ý về năng khiếu, không phải giới hạn. Sở thích và công sức của bạn vẫn quyết định nhiều nhất.</p>
    </>
  )
}

// Ba lớp: lời nhắc theo đời nay, việc làm được ngay, và sách xưa ghi gì (đóng sẵn)
export function Cautions({ chart, child }) {
  return (
    <>
      <h3>Điều nên chuẩn bị trước</h3>
      <div className="cautions">
        {readCautions(chart, child).map((c) => (
          <article key={c.key}>
            <header><h4>{c.title}</h4><p className="muted small">{c.about}</p></header>
            {(c.signs.length ? c.signs : [c.calm]).map((s) => <p key={s}>{s}</p>)}
            <div className="tip"><b>Việc trong tầm tay bạn</b><ul>{c.todo.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <details className="expert">
              <summary>Sách xưa ghi gì</summary>
              <div className="old">
                <p>{c.old}</p>
                <p>{c.now}</p>
                {c.basis.length > 0 && <p>Căn cứ của lời nhắc trên: {c.basis.join(', ')}.</p>}
                <p className="muted small">{CAUTION_NOTE}</p>
              </div>
            </details>
          </article>
        ))}
      </div>
      <p className="muted small">Hai phần này có tham khảo sách {BOOK_TONGHOP}. Lời văn do trang tự viết. Phần sức khỏe không phải chẩn đoán y tế, phần giấy tờ không phải tư vấn pháp lý.</p>
    </>
  )
}

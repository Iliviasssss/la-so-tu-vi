import { useMemo, useState } from 'react'
import { HOURS } from '../lib/canchi.js'
import { matchHash } from '../lib/link.js'
import { UNKNOWN_HOUR, readMatch } from '../lib/match.js'
import { KINDS } from '../data/match.js'
import { BOOK } from '../data/sources.js'
import BirthForm, { Segmented } from './BirthForm.jsx'
import { Tone } from './Reading.jsx'

const todayOf = () => {
  const t = new Date()
  return { day: t.getDate(), month: t.getMonth() + 1, year: t.getFullYear() }
}
const when = (i) => `${i.day}/${i.month}/${i.year}${i.calendar === 'lunar' ? ' âm lịch' : ''}, ${i.hour === UNKNOWN_HOUR ? 'không rõ giờ sinh' : HOURS[i.hour].label.split(' (')[0].replace('Giờ', 'giờ')}`

function Person({ title, input, onEdit }) {
  return (
    <div className="person">
      <span>{title}</span>
      <b>{input.name || 'Chưa đặt tên'}</b>
      <p>{input.gender === 'nam' ? 'Nam' : 'Nữ'}, {when(input)}</p>
      <button type="button" className="link" onClick={onEdit}>Sửa</button>
    </div>
  )
}

export default function Match({ a: a0, b: b0, kind: k0 }) {
  const [a, setA] = useState(a0)
  const [b, setB] = useState(b0)
  const [kind, setKind] = useState(k0)
  const [edit, setEdit] = useState(!a0 ? 'a' : !b0 ? 'b' : '')
  const [note, setNote] = useState('')
  const r = useMemo(() => (a && b ? readMatch(a, b, kind, todayOf()) : null), [a, b, kind])

  const keep = (na, nb, nk) => {
    setNote('')
    if (na && nb) history.replaceState(null, '', matchHash(na, nb, nk))
  }
  const submit = (input) => {
    const na = edit === 'a' ? input : a
    const nb = edit === 'b' ? input : b
    setA(na)
    setB(nb)
    setEdit(nb ? '' : 'b')
    keep(na, nb, kind)
    window.scrollTo(0, 0)
  }
  const pickKind = (k) => { setKind(k); keep(a, b, k) }
  const share = async () => {
    try {
      await navigator.clipboard.writeText(location.href.split('#')[0] + matchHash(a, b, r.kind))
      setNote('Đã chép link. Link có chứa tên và ngày sinh của cả hai người.')
    } catch {
      setNote('Trình duyệt chặn việc chép. Bạn chép link trên thanh địa chỉ nhé.')
    }
  }

  return (
    <section className="wrap match plain">
      <h1>Xem hợp tuổi</h1>
      <p className="lead">So hai người theo tuổi, mệnh và lá số, giải thích bằng lời dễ hiểu. Dữ liệu được tính ngay trên máy của bạn.</p>

      <div className="pair">
        {a && edit !== 'a' && <Person title="Người thứ nhất" input={a} onEdit={() => setEdit('a')} />}
        {b && edit !== 'b' && <Person title="Người thứ hai" input={b} onEdit={() => setEdit('b')} />}
      </div>

      {edit && (
        <div className="match-form">
          <h2>{edit === 'a' ? 'Người thứ nhất' : 'Người thứ hai'}</h2>
          <BirthForm
            key={edit}
            initial={edit === 'a' ? a : b}
            unknownHour
            submitLabel={(edit === 'a' ? b : a) ? 'Xem hợp tuổi' : 'Tiếp tục'}
            cancelLabel="Quay lại"
            onSubmit={submit}
            onCancel={a && b ? () => setEdit('') : null}
          />
        </div>
      )}

      {r && !edit && (
        <>
          <div className="match-bar">
            {r.minor
              ? <p className="muted">Có người chưa đủ 18 tuổi nên trang chỉ xem theo gia đình, bạn bè.</p>
              : <Segmented label="Xem theo" value={kind} onChange={pickKind} options={KINDS} />}
            <button type="button" className="btn" onClick={share}>Chép link</button>
          </div>
          {note && <p role="status">{note}</p>}

          <div className={`verdict ${r.level}`}>
            <h2>{r.label}</h2>
            <p className="say">{r.line}</p>
            {r.pair && <p>{r.pair}</p>}
            {r.best && <p><b>Điểm mạnh nhất:</b> {r.best.title.toLowerCase()}.</p>}
            {r.care && <p><b>Cần để ý nhất:</b> {r.care.title.toLowerCase()}.</p>}
          </div>

          <h3>Từng điểm một</h3>
          <div className="topics">
            {r.items.map((x) => (
              <article key={x.title}>
                <header><h4>{x.title}</h4><Tone tone={x.tone} /></header>
                <p>{x.text}</p>
              </article>
            ))}
          </div>

          {r.messages.length > 0 && (
            <>
              <h3>Lời nhắn riêng cho mỗi người</h3>
              <div className="now">
                {r.messages.map((m, i) => (
                  <article key={i}>
                    <h4>{m.name}</h4>
                    <p className="say">{m.head}</p>
                    <p><b>Nên:</b> {m.text}</p>
                  </article>
                ))}
              </div>
            </>
          )}
          {!r.known && <p className="muted">Có người chưa rõ giờ sinh nên chưa so được tính cách theo lá số. Khi biết giờ sinh, bạn bấm Sửa để xem kỹ hơn.</p>}

          <h3>Ba việc giúp hai người thuận hơn</h3>
          <ol className="todo">{r.todo.map((t) => <li key={t}>{t}</li>)}</ol>

          <details className="expert">
            <summary>Căn cứ theo tuổi và mệnh</summary>
            <ul>{r.items.map((x) => <li key={x.title}>{x.basis}</li>)}</ul>
          </details>
          <p className="muted small">Hợp tuổi chỉ để tham khảo. Cách hai người đối xử với nhau quan trọng hơn kết quả ở đây.</p>
          <p className="muted small">Cách xét can chi và nạp âm có tham khảo sách {BOOK}. Lời giải thích do trang tự viết.</p>
        </>
      )}
    </section>
  )
}

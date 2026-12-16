import { useEffect, useRef } from 'react'
import { BRIGHT_LABEL, starInfo } from '../data/stars.js'
import { MAJOR_AT } from '../data/palaceReadings.js'
import { readPalace, readTerms, readTrangSinh } from '../lib/reading.js'
import { SYMBOLS, TRANG_SINH_INFO } from '../data/terms.js'
import { PalaceReading, Tone } from './Reading.jsx'
import { hanhClass } from './ChartGrid.jsx'

const KIND = { chinh: 'Chính tinh', cat: 'Phụ tinh thiên về tốt', hung: 'Phụ tinh thiên về xấu' }

function StarDetail({ chart, name, onPalace }) {
  const info = starInfo(name)
  const p = chart.palaces[chart.where[name]]
  const s = [...p.majors, ...p.minors].find((x) => x.name === name)
  return (
    <div className="prose">
      <p className="info">{KIND[info.kind]}, hành <b className={hanhClass[info.hanh]}>{info.hanh}</b></p>
      <p>{info.text}</p>
      <h4>Trong lá số này</h4>
      <p>
        Đóng tại cung {p.name} ({p.canChi}){s.bright ? `, ở thế ${BRIGHT_LABEL[s.bright].toLowerCase()}` : ''}
        {s.hoa.length ? `, có Hóa ${s.hoa.join(', Hóa ')}` : ''}.
      </p>
      {info.kind === 'chinh' && <p>{MAJOR_AT[name][p.order]}</p>}
      <button type="button" className="link" onClick={() => onPalace(p.index)}>Xem cả cung {p.name}</button>
    </div>
  )
}

function InfoDetail({ chart, luck, target, onStar }) {
  const p = target.palace != null && chart.palaces[target.palace]
  const ts = p && readTrangSinh(p)
  return (
    <div className="prose terms">
      {p && <section><h4>{ts.name} tại cung {p.name}</h4><p>{ts.stage} {ts.text}</p></section>}
      {!p && readTerms(chart, luck).map((t) => (
        <section key={t.key} id={`t-${t.key}`}>
          <h4>{t.title}: {t.star ? <button type="button" className="star-link" onClick={() => onStar(t.star)}>{t.value}</button> : t.value}</h4>
          {t.text.map((x) => <p key={x}>{x}</p>)}
        </section>
      ))}
      <section id="t-trang-sinh">
        <h4>Vòng Tràng Sinh</h4>
        <p>Mười hai giai đoạn lên xuống của khí, chia đều cho 12 cung, in đậm ở đáy mỗi ô. Vòng này chỉ cho biết cung đang mạnh hay yếu, không tự quyết định tốt xấu. Phải xem cùng các sao trong cung.</p>
        <dl className="facts">
          {Object.entries(TRANG_SINH_INFO).map(([k, [stage]]) => (
            <div key={k}><dt>{k}<span className="muted"> ở cung {chart.palaces.find((x) => x.trangSinh === k).name}</span></dt><dd>{stage}</dd></div>
          ))}
        </dl>
      </section>
      {!p && (
        <section id="t-ky-hieu">
          <h4>Ký hiệu trong mỗi ô</h4>
          <dl className="facts">{SYMBOLS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
      )}
    </div>
  )
}

export default function Drawer({ chart, luck, target, onClose, onStar, onPalace, onReadFull, onStep }) {
  const ref = useRef(null)
  const isStar = !!target.star
  const isInfo = !!target.info
  const isPalace = !isStar && !isInfo
  const p = isPalace ? chart.palaces[target.palace] : null
  const title = isStar ? target.star : isPalace ? `Cung ${p.name}` : target.palace != null ? 'Vòng Tràng Sinh' : 'Giải thích lá số'

  useEffect(() => {
    const before = document.activeElement
    const on = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', on)
    ref.current.focus({ preventScroll: true })
    return () => { removeEventListener('keydown', on); before?.focus?.({ preventScroll: true }) }
    // chỉ chạy khi mở và đóng
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    const body = ref.current.querySelector('.d-body')
    const el = target.info && body.querySelector(`#t-${target.info}`)
    body.scrollTop = el && target.palace == null ? el.offsetTop - body.offsetTop - 12 : 0
  }, [target])

  return (
    <aside className="drawer" ref={ref} tabIndex={-1} role="dialog" aria-label={title}>
      <header>
        <div>
          <h3>{title}</h3>
          {isPalace && <Tone tone={readPalace(chart, target.palace).tone} />}
        </div>
        <button type="button" className="btn" onClick={onClose}>Đóng</button>
      </header>
      <div className="d-body">
        {isStar && <StarDetail chart={chart} name={target.star} onPalace={onPalace} />}
        {isInfo && <InfoDetail chart={chart} luck={luck} target={target} onStar={onStar} />}
        {isPalace && <PalaceReading key={`${target.palace}${!!target.why}`} chart={chart} index={target.palace} onStar={onStar} brief why={target.why} />}
      </div>
      {isPalace && (
        <footer>
          <button type="button" className="btn" onClick={() => onStep(-1)}>Cung trước</button>
          <button type="button" className="btn" onClick={() => onStep(1)}>Cung sau</button>
          <button type="button" className="link" onClick={() => onReadFull(target.palace)}>Đọc ở phần luận giải</button>
        </footer>
      )}
    </aside>
  )
}

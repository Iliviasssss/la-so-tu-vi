import { useEffect, useRef } from 'react'
import { BRIGHT_LABEL, starInfo } from '../data/stars.js'
import { MAJOR_AT } from '../data/palaceReadings.js'
import { readPalace } from '../lib/reading.js'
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

export default function Drawer({ chart, target, onClose, onStar, onPalace, onReadFull, onStep }) {
  const ref = useRef(null)
  const isStar = !!target.star
  const p = isStar ? null : chart.palaces[target.palace]

  useEffect(() => {
    const before = document.activeElement
    const on = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', on)
    ref.current.focus({ preventScroll: true })
    return () => { removeEventListener('keydown', on); before?.focus?.({ preventScroll: true }) }
    // chỉ chạy khi mở và đóng
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { ref.current.querySelector('.d-body').scrollTop = 0 }, [target])

  return (
    <aside className="drawer" ref={ref} tabIndex={-1} role="dialog" aria-label={isStar ? `Sao ${target.star}` : `Cung ${p.name}`}>
      <header>
        <div>
          <h3>{isStar ? target.star : `Cung ${p.name}`}</h3>
          {!isStar && <Tone tone={readPalace(chart, target.palace).tone} />}
        </div>
        <button type="button" className="btn" onClick={onClose}>Đóng</button>
      </header>
      <div className="d-body">
        {isStar
          ? <StarDetail chart={chart} name={target.star} onPalace={onPalace} />
          : <PalaceReading chart={chart} index={target.palace} onStar={onStar} brief />}
      </div>
      {!isStar && (
        <footer>
          <button type="button" className="btn" onClick={() => onStep(-1)}>Cung trước</button>
          <button type="button" className="btn" onClick={() => onStep(1)}>Cung sau</button>
          <button type="button" className="link" onClick={() => onReadFull(target.palace)}>Đọc ở phần luận giải</button>
        </footer>
      )}
    </aside>
  )
}

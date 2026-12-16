import { useEffect, useState } from 'react'
import { readDecade, readOverview, readPalace, readYear } from '../lib/reading.js'
import { BRIGHT_LABEL } from '../data/stars.js'
import { hanhClass } from './ChartGrid.jsx'
import { PlainPalace } from './Plain.jsx'
import { AREA } from '../data/plain.js'

const toneClass = { good: 'gold', mid: '', hard: 'red' }
export const Tone = ({ tone }) => <span className={`tag ${toneClass[tone.key]}`}>{tone.label}</span>

export function Overview({ chart, onInfo }) {
  const o = readOverview(chart)
  return (
    <section className="wrap read" id="tong-quan">
      <details className="expert">
      <summary>Tổng quan theo thuật ngữ Tử Vi</summary>
      <div className="over">
        <div className="over-main">
          <h3>{o.headline}</h3>
          <p>{o.core}</p>
          <div className="two">
            <div><h4>Điểm mạnh</h4><ul>{o.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>
            <div><h4>Điểm cần lưu ý</h4><ul>{o.weaknesses.map((s) => <li key={s}>{s}</li>)}</ul></div>
          </div>
        </div>
        <dl className="facts">
          {o.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          <div>
            <dt>Chủ mệnh {chart.menhChu}, chủ thân {chart.thanChu}</dt>
            <dd>Hai sao chủ quản theo tuổi của bạn. <button type="button" className="link" onClick={() => onInfo('chu-menh')}>Xem giải thích</button></dd>
          </div>
        </dl>
      </div>
      </details>
    </section>
  )
}

const SetLine = ({ s }) => <li><b>{s.stars.join(', ')}</b>: {s.text}</li>

export function PalaceReading({ chart, index, onStar, brief, why = false }) {
  const r = readPalace(chart, index)
  const p = r.palace
  return (
    <div className="prose">
      <p className="info">{r.info}</p>
      <PlainPalace chart={chart} index={index} />
      <details className="expert" open={why}>
      <summary>Căn cứ theo các sao trong cung</summary>
      <div className="prose">
      {r.borrowed && <p>Cung không có chính tinh, nên xét theo chính tinh mượn từ cung {r.opp.name} đối diện, lực nhẹ hơn.</p>}
      {r.main.map((m) => (
        <div className="main-star" key={m.star}>
          <button type="button" className={`star-link ${hanhClass[m.hanh]}`} onClick={() => onStar(m.star)}>{m.star}</button>
          <span className="muted"> {BRIGHT_LABEL[m.bright]} địa</span>
          <p>{m.text} {m.note}</p>
        </div>
      ))}
      {(r.hoa.length > 0 || r.voids.length > 0) && <ul>{[...r.hoa, ...r.voids].map((t) => <li key={t}>{t}</li>)}</ul>}

      {(r.own.length > 0 || r.singles.length > 0) && (
        <>
          <h4>Phụ tinh trong cung</h4>
          <ul>
            {r.own.map((s) => <SetLine key={s.stars[0]} s={s} />)}
            {r.singles.map((s) => <li key={s.star}><button type="button" className={`star-link ${hanhClass[s.hanh]}`} onClick={() => onStar(s.star)}>{s.star}</button>: {s.text}</li>)}
          </ul>
        </>
      )}

      <h4>Vòng Tràng Sinh: {r.trangSinh.name}</h4>
      <p>{r.trangSinh.stage} {r.trangSinh.text}</p>

      <h4>Các cung hội chiếu</h4>
      <p>
        Tam hợp với {r.tam.map((t) => `${t.name} (${t.chi})`).join(' và ')}, xung chiếu với {r.opp.name} ({r.opp.chi}), nằm giữa {r.giapPalaces.map((g) => g.name).join(' và ')}.
      </p>
      {r.hoi.length > 0 && <ul>{r.hoi.map((s) => <SetLine key={s.stars[0]} s={s} />)}</ul>}
      {r.giap.map((s) => <p key={s.stars[0]}><b>Giáp {s.stars.join(', ')}</b>: hai cung hai bên kẹp vào, {s.text}</p>)}
      {!brief && <p className="muted">Đại vận qua cung này: {p.ageFrom} đến {p.ageTo} tuổi.</p>}
      </div>
      </details>
    </div>
  )
}

export function PalaceSection({ chart, index, onIndex, onStar }) {
  const order = [...chart.palaces].sort((a, b) => a.order - b.order)
  const p = chart.palaces[index]
  const { tone } = readPalace(chart, index)
  return (
    <section className="wrap read" id="cung">
      <h2>Đủ 12 mặt của cuộc sống</h2>
      <div className="split">
        <nav className="plist" aria-label="Mười hai cung">
          {order.map((x) => {
            const t = readPalace(chart, x.index).tone
            return (
              <button key={x.index} type="button" aria-pressed={x.index === index} onClick={() => onIndex(x.index)}>
                <span>{x.name}<small>{AREA[x.name]}</small></span><i className={`dot ${t.key}`} title={t.label} />
              </button>
            )
          })}
        </nav>
        <article>
          <header className="art-head"><h3>Cung {p.name} tại {p.canChi}</h3><Tone tone={tone} /></header>
          <PalaceReading key={index} chart={chart} index={index} onStar={onStar} />
        </article>
      </div>
    </section>
  )
}

export function LuckSection({ chart, luck, year, minYear, onYear, onPalace }) {
  const decades = [...chart.palaces].sort((a, b) => a.ageFrom - b.ageFrom)
  const [pick, setPick] = useState(luck.daiVan >= 0 ? luck.daiVan : decades[0].index)
  useEffect(() => { if (luck.daiVan >= 0) setPick(luck.daiVan) }, [luck.daiVan])
  const d = readDecade(chart, pick)
  const y = readYear(chart, year)
  const maxYear = Math.min(2100, minYear + 120)
  return (
    <section className="wrap read" id="van-han">
      <h2>Vận hạn từng giai đoạn</h2>
      <h3>Đại vận 10 năm</h3>
      <div className="decades" role="group" aria-label="Chọn đại vận">
        {decades.map((p) => (
          <button key={p.index} type="button" aria-pressed={p.index === pick} onClick={() => setPick(p.index)}>
            <b>{p.ageFrom} - {p.ageTo}</b>
            <span>{p.name}</span>
            <i className={`dot ${readDecade(chart, p.index).tone.key}`} />
          </button>
        ))}
      </div>
      <div className="luck-cols">
      <article className="luck-art">
        <header className="art-head">
          <h4>Từ {d.palace.ageFrom} đến {d.palace.ageTo} tuổi ({minYear + d.palace.ageFrom - 1} đến {minYear + d.palace.ageTo - 1})</h4>
          <Tone tone={d.tone} />
        </header>
        <p>{d.text}</p>
        {d.sets.length > 0 && <ul>{d.sets.map((s) => <SetLine key={s.stars[0]} s={s} />)}</ul>}
        <button type="button" className="link" onClick={() => onPalace(pick)}>Xem cung {d.palace.name}</button>
      </article>

      <div>
      <div className="year-head">
        <h3>Năm {year}, {luck.cc.name}</h3>
        <div className="stepper">
          <button type="button" className="btn" disabled={year <= minYear} onClick={() => onYear(year - 1)} aria-label="Năm trước">‹</button>
          <select aria-label="Năm xem" value={year} onChange={(e) => onYear(Number(e.target.value))}>
            {Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i).map((n) => <option key={n}>{n}</option>)}
          </select>
          <button type="button" className="btn" disabled={year >= maxYear} onClick={() => onYear(year + 1)} aria-label="Năm sau">›</button>
        </div>
        <Tone tone={y.tone} />
      </div>
      <article className="luck-art">
        <p className="muted">Tuổi mụ {luck.age}</p>
        {y.notes.map((n) => <p key={n}>{n}</p>)}
        <h4>Mười hai tháng âm lịch</h4>
        <ol className="months">
          {[...luck.cells.keys()].sort((a, b) => luck.cells[a].month - luck.cells[b].month).map((i) => (
            <li key={i}>
              <button type="button" onClick={() => onPalace(i)}>
                <b>Tháng {luck.cells[i].month}</b><span>{chart.palaces[i].name}</span><i className={`dot ${readPalace(chart, i).tone.key}`} title={readPalace(chart, i).tone.label} />
              </button>
            </li>
          ))}
        </ol>
        <h4>Tứ hóa của năm</h4>
        <ul>
          {y.hoa.map((h) => <li key={h.hoa}><b>Lưu Hóa {h.hoa}</b> ({h.star}) vào cung {h.palaceName}: {h.text}.</li>)}
        </ul>
      </article>
      </div>
      </div>
    </section>
  )
}

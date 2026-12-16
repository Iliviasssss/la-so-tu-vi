import { flyingHoa, related } from '../lib/chart.js'
import { BRIGHT_LABEL, KEY_MINORS, YANG_STARS, starInfo } from '../data/stars.js'
import { menhCucText } from '../lib/reading.js'

// Vị trí [hàng, cột] của 12 cung địa chi trên lưới 4x4
const CELL = [[4, 3], [4, 2], [4, 1], [3, 1], [2, 1], [1, 1], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [4, 4]]
// Điểm nối của mỗi cung trên viền Thiên bàn, tính theo %
const ANCHOR = [[75, 100], [25, 100], [0, 100], [0, 75], [0, 25], [0, 0], [25, 0], [75, 0], [100, 0], [100, 25], [100, 75], [100, 100]]
export const hanhClass = { Kim: 'kim', Mộc: 'moc', Thủy: 'thuy', Hỏa: 'hoa', Thổ: 'tho' }
const hoaClass = { Lộc: 'h-loc', Quyền: 'h-quyen', Khoa: 'h-khoa', Kỵ: 'h-ky' }

export function Star({ star, onStar, major, fly }) {
  const bright = star.bright && (
    <abbr className={star.bright === 'M' || star.bright === 'V' ? 'up' : ''} title={BRIGHT_LABEL[star.bright]}>({star.bright})</abbr>
  )
  return (
    <button
      type="button"
      className={`star ${hanhClass[star.hanh]}${major ? ' major' : ''}`}
      onClick={(e) => { e.stopPropagation(); onStar?.(star.name) }}
    >
      {major && dau(YANG_STARS.has(star.name))}{star.name} {bright}
      {star.hoa.map((h) => <i key={h} className={`hoa ${hoaClass[h]}`}>{h}</i>)}
      {fly && <i className={`hoa fly ${hoaClass[fly]}`}>{fly}</i>}
    </button>
  )
}

const dau = (yang) => (yang ? '+' : '−')

export function PalaceHead({ palace: p, luck, title }) {
  return (
    <div className="p-head">
      <span>{p.canChi}</span>
      {title}
      <span title="Đại vận">{p.ageFrom} - {p.ageTo}</span>
      <span className={hanhClass[p.hanh]}>{dau(p.index % 2 === 0)}{p.hanh}</span>
      <span className="marks">
        {p.isThan && <b className="tag blue">Thân</b>}
        {p.index === luck.daiVan && <b className="tag gold">Đại vận</b>}
        {p.index === luck.tieuVan && <b className="tag">Tiểu vận</b>}
      </span>
      <span title={`Tháng hạn năm ${luck.year}`}>Th.{luck.cells[p.index].month}</span>
    </div>
  )
}

export function PalaceBody({ palace: p, luck, full, onStar, onInfo, showLuu, flyMap = {} }) {
  const minors = full ? p.minors : p.minors.filter((s) => KEY_MINORS.has(s.name) || s.hoa.length)
  const luu = showLuu ? luuByPalace(luck, p.index) : []
  const c = luck.cells[p.index]
  return (
    <>
      <div className="majors">
        {p.majors.length
          ? p.majors.map((s) => <Star key={s.name} star={s} major onStar={onStar} fly={flyMap[s.name]} />)
          : <span className="vcd">Vô chính diệu</span>}
      </div>
      <div className="minors">
        {['cat', 'hung'].map((k) => (
          <div key={k}>
            {minors.filter((s) => s.kind === k).map((s) => <Star key={s.name} star={s} onStar={onStar} fly={flyMap[s.name]} />)}
            {luu.filter((s) => s.kind === k).map((s) => <span key={s.name} className={`luu ${s.cls}`}>{s.name}</span>)}
          </div>
        ))}
      </div>
      <div className="p-foot">
        <span title={`Cung của đại vận hiện tại`}>{c.dv && `ĐV.${c.dv}`}</span>
        <b><button type="button" className="term" title={`${p.trangSinh} là gì?`} onClick={(e) => { e.stopPropagation(); onInfo?.('trang-sinh', p.index) }}>{p.trangSinh}</button></b>
        <span title={`Cung của lưu niên đại vận ${luck.year}`}>{c.ln && `LN.${c.ln}`}</span>
        <span>{p.tuan && <i className="void">Tuần</i>}{p.triet && <i className="void">Triệt</i>}</span>
        <span title="Tiểu vận vào cung này ở các năm mang chi này">năm {c.tieu}</span>
      </div>
    </>
  )
}

// Sao lưu của năm xem tại một cung
function luuByPalace(luck, i) {
  const stars = Object.entries(luck.stars).filter(([, k]) => k === i).map(([name]) => {
    const info = starInfo(name.slice(3))
    return { name, kind: info.kind, cls: hanhClass[info.hanh] }
  })
  const hoa = luck.hoa.filter((h) => h.palace === i).map((h) => ({ name: `L. Hóa ${h.hoa}`, kind: h.hoa === 'Kỵ' ? 'hung' : 'cat', cls: `luu-hoa ${hoaClass[h.hoa]}` }))
  return [...stars, ...hoa]
}

function Center({ chart, selected, lines, year, onInfo }) {
  const term = (key, label) => <button type="button" className="term" title={`${label} là gì?`} onClick={(e) => { e.stopPropagation(); onInfo?.(key) }}>{label}</button>
  const { birth, input, pillars } = chart
  const l = birth.lunar
  const hourText = input.hour === 12 ? '23h - 24h' : input.hour === 0 ? '00h - 01h' : `${2 * input.hour - 1}h - ${2 * input.hour + 1}h`
  const r = selected != null && related(selected)
  const fly = selected != null && lines === 'phi' ? flyingHoa(chart, selected) : null
  const at = (i) => ({ x: `${ANCHOR[i][0]}%`, y: `${ANCHOR[i][1]}%` })
  const line = (a, b, cls, extra) => {
    const [p, q] = [at(a), at(b)]
    return <line key={`${a}-${b}-${cls}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className={cls} {...extra} />
  }
  return (
    <div className={`center${fly ? ' dim' : r ? ' lit' : ''}`} onClick={() => onInfo?.()}>
      <svg className="links" aria-hidden="true">
        <defs>
          {Object.values(hoaClass).map((c) => (
            <marker key={c} id={`m-${c}`} className={c} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 10 5 0 10z" /></marker>
          ))}
        </defs>
        {r && !fly && (
          <>
            {line(selected, r.tamHop[0], 'tam')}
            {line(r.tamHop[0], r.tamHop[1], 'tam')}
            {line(r.tamHop[1], selected, 'tam')}
            {line(selected, r.xung, 'xung')}
          </>
        )}
        {fly?.filter((f) => f.to !== f.from).map((f) => line(f.from, f.to, `phi ${hoaClass[f.hoa]}`, { markerEnd: `url(#m-${hoaClass[f.hoa]})` }))}
      </svg>
      <div className="center-in">
        <h3>{input.name || 'Lá số Tử Vi'}</h3>
        <p className="sub">Số trong ngoặc là ngày âm lịch{input.hour === 12 ? ', giờ Tý khuya tính sang ngày sau' : ''}</p>
        <div className="pillars">
          {[
            ['Năm', birth.solar.year, l.year !== birth.solar.year && l.year, pillars.year],
            ['Tháng', birth.solar.month, `${l.month}${l.leap ? ' nhuận' : ''}`, pillars.month],
            ['Ngày', birth.solar.day, l.day, pillars.day],
            ['Giờ', hourText, '', pillars.hour],
          ].map(([k, solar, lunar, v]) => (
            <div key={k}><span>{k}</span><em>{solar}{lunar ? ` (${lunar})` : ''}</em><b>{v.name}</b></div>
          ))}
        </div>
        <dl>
          <div><dt>{term('nam-xem', 'Năm xem')}</dt><dd>{year.cc.name} ({year.year}), {year.age} tuổi</dd></div>
          <div><dt>{term('am-duong', 'Âm dương')}</dt><dd>{chart.amDuong}, {chart.thuanLy ? 'thuận lý' : 'nghịch lý'}</dd></div>
          <div><dt>{term('ban-menh', 'Bản mệnh')}</dt><dd className={hanhClass[chart.menhHanh]}>{chart.napMenh}</dd></div>
          <div><dt>{term('cuc', 'Cục')}</dt><dd><span className={hanhClass[chart.cucHanh]}>{chart.cucName}</span> ({menhCucText(chart)[0]})</dd></div>
          <div><dt>{term('can-luong', 'Cân lượng')}</dt><dd>{Math.floor(chart.canLuong / 10)} lượng {chart.canLuong % 10} chỉ</dd></div>
          <div><dt>{term('chu-menh', 'Chủ mệnh')}</dt><dd>{chart.menhChu}</dd></div>
          <div><dt>{term('chu-than', 'Chủ thân')}</dt><dd>{chart.thanChu}</dd></div>
          <div><dt>{term('lai-nhan', 'Lai nhân cung')}</dt><dd>{chart.laiNhan}</dd></div>
        </dl>
      </div>
    </div>
  )
}

export default function ChartGrid({ chart, luck, selected = null, hovered = null, onPalace, onHover, onStar, onInfo, full = true, showLuu = true, lines = 'tam' }) {
  const active = hovered ?? selected
  const r = active != null && related(active)
  const flyMap = {}
  if (active != null && lines === 'phi') flyingHoa(chart, active).forEach((f) => { flyMap[f.star] = f.hoa })

  return (
    <div className="grid" onMouseLeave={() => onHover?.(null)}>
      {chart.palaces.map((p) => {
        const cls = ['cell']
        if (p.index === active) cls.push('on')
        else if (r && lines === 'tam' && (r.tamHop.includes(p.index) || r.xung === p.index)) cls.push('near')
        if (p.order === 0) cls.push('menh')
        return (
          <div
            key={p.index}
            className={cls.join(' ')}
            style={{ gridRow: CELL[p.index][0], gridColumn: CELL[p.index][1] }}
            onClick={() => onPalace?.(p.index)}
            onMouseEnter={() => onHover?.(p.index)}
          >
            <PalaceHead
              palace={p} luck={luck}
              title={<button type="button" className="p-name" onClick={(e) => { e.stopPropagation(); onPalace?.(p.index) }}>{p.name}</button>}
            />
            <PalaceBody palace={p} luck={luck} full={full} onStar={onStar} onInfo={onInfo} showLuu={showLuu} flyMap={flyMap} />
          </div>
        )
      })}
      <Center chart={chart} selected={active} lines={lines} year={luck} onInfo={onInfo} />
    </div>
  )
}

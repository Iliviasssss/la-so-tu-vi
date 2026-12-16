import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { mod } from '../lib/canchi.js'
import { yearLuck } from '../lib/chart.js'
import { solarToLunar } from '../lib/lunar.js'
import { chartHash } from '../lib/link.js'
import { chartToPng } from '../lib/exportImage.js'
import ChartGrid, { PalaceBody, PalaceHead, hanhClass } from './ChartGrid.jsx'
import { Segmented } from './BirthForm.jsx'
import Drawer from './Drawer.jsx'
import { SITE } from '../data/site.js'
import Plain, { Summary } from './Plain.jsx'
import Months from './Months.jsx'
import { VipPanel, useVip } from './Vip.jsx'
import { LuckSection, Overview, PalaceSection } from './Reading.jsx'

function useMedia(q) {
  const [m, setM] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const mq = matchMedia(q)
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

function Cards({ chart, luck, full, showLuu, onPalace, onStar, onInfo }) {
  const ref = useRef(null)
  const tabs = useRef(null)
  const [cur, setCur] = useState(0)
  const order = useMemo(() => [...chart.palaces].sort((a, b) => a.order - b.order), [chart])
  const go = (i) => ref.current.scrollTo({ left: i * ref.current.clientWidth, behavior: 'smooth' })
  useEffect(() => {
    const box = tabs.current
    const el = box.children[cur]
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
  }, [cur])
  return (
    <div className="cards">
      <div className="chips" ref={tabs} role="group" aria-label="Chọn cung">
        {order.map((p, i) => <button key={p.index} type="button" aria-pressed={i === cur} onClick={() => go(i)}>{p.name}</button>)}
      </div>
      <div className="track" ref={ref} onScroll={(e) => setCur(Math.round(e.target.scrollLeft / e.target.clientWidth))}>
        {order.map((p) => (
          <div className="slide" key={p.index}>
            <div className="cell">
              <PalaceHead palace={p} luck={luck} title={<span className="p-name">{p.name}</span>} />
              <PalaceBody palace={p} luck={luck} full={full} onStar={onStar} onInfo={onInfo} showLuu={showLuu} />
              <button type="button" className="btn wide" onClick={() => onPalace(p.index)}>Đọc luận giải cung {p.name}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Đặt trọn lá số vào màn hình với cỡ chữ lớn nhất còn vừa.
// Dùng transform thay cho zoom: Safari trên iPhone không thu chữ theo zoom nên chữ đè lên nhau.
const overflows = (el) => el.scrollWidth > el.clientWidth + 1
function Fit({ deps, phone, scale = 1, children }) {
  const outer = useRef(null)
  useLayoutEffect(() => {
    const box = outer.current
    const sizer = box.firstElementChild
    const inner = sizer.firstElementChild
    let lastWidth = 0
    const run = () => {
      const width = box.clientWidth
      lastWidth = width
      const room = phone
        ? Math.max(480, innerHeight * 0.92)
        : Math.max(420, innerHeight - (box.getBoundingClientRect().top + scrollY) - 12)
      const layout = (width, z) => {
        inner.style.width = `${width / z}px`
        box.classList.toggle('narrow', width / z < 1240)
      }
      const fits = (width, z) => {
        layout(width, z)
        return inner.offsetHeight * z <= room && ![...inner.querySelectorAll('.cell, .minors > div, .center-in')].some(overflows)
      }
      const largest = (width, min, max) => {
        let z = max
        while (z > min && !fits(width, z)) z = Math.max(min, z * 0.98)
        return z
      }
      inner.style.height = 'auto'
      const z = largest(width, phone ? 0.3 : 0.5, phone ? 1 : 1.35)
      layout(width, z)
      if (!phone && inner.offsetHeight * z <= room) inner.style.height = `${room / z}px`
      inner.style.transform = `scale(${z * scale})`
      sizer.style.width = `${width * scale}px`
      sizer.style.height = `${inner.offsetHeight * z * scale}px`
    }
    run()
    let live = true
    document.fonts.ready.then(() => live && run())
    // Trên điện thoại, thanh địa chỉ ẩn hiện cũng báo resize nên chỉ tính lại khi bề ngang đổi
    const onResize = () => { if (!phone || box.clientWidth !== lastWidth) run() }
    addEventListener('resize', onResize)
    return () => { live = false; removeEventListener('resize', onResize) }
  }, [...deps, phone, scale])
  return <div className={`fit${phone ? ' phone' : ''}`} ref={outer}><div className="fit-size"><div className="fit-in">{children}</div></div></div>
}

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()

export default function ChartPage({ chart, onEdit }) {
  const { vip, ask } = useVip()
  const birthYear = chart.birth.lunar.year
  const [year, setYear] = useState(() => {
    const t = new Date()
    return Math.max(birthYear, solarToLunar(t.getDate(), t.getMonth() + 1, t.getFullYear()).year)
  })
  const luck = useMemo(() => yearLuck(chart, year), [chart, year])
  const mobile = useMedia('(max-width: 719px), (max-width: 899px) and (not (pointer: coarse))')
  const coarse = useMedia('(pointer: coarse)')
  const [view, setView] = useState('cards')
  const [zoom, setZoom] = useState(1) // 1 là vừa bề ngang điện thoại
  const [lines, setLines] = useState('tam')
  const [full, setFull] = useState(true)
  const [showLuu, setShowLuu] = useState(true)
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [drawer, setDrawer] = useState(null) // { palace } hoặc { star }
  const [reading, setReading] = useState(chart.menh)
  const [busy, setBusy] = useState('')
  const [toast, setToast] = useState('')
  const exportRef = useRef(null)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 5000)
    return () => clearTimeout(t)
  }, [toast])

  const openPalace = (i) => { setSelected(i); setReading(i); setDrawer({ palace: i }) }
  const openWhy = (i) => { setSelected(i); setReading(i); setDrawer({ palace: i, why: true }) }
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const openStar = (name) => { setSelected(chart.where[name]); setDrawer({ star: name }) }
  const openInfo = (info = 'chu-menh', palace) => { setSelected(palace ?? null); setDrawer({ info, palace }) }
  const closeDrawer = () => { setDrawer(null); setSelected(null) }
  const readFull = (i) => {
    setReading(i)
    setDrawer(null)
    requestAnimationFrame(() => document.getElementById('cung')?.scrollIntoView({ behavior: 'smooth' }))
  }

  const save = async (kind) => {
    flushSync(() => setBusy(kind))
    try {
      const el = exportRef.current
      const url = await chartToPng(el)
      const file = `la-so-${slug(chart.input.name) || 'tu-vi'}`
      if (kind === 'pdf') {
        const { jsPDF } = await import('jspdf')
        const landscape = el.offsetWidth > el.offsetHeight
        const pdf = new jsPDF({ orientation: landscape ? 'l' : 'p', unit: 'mm', format: 'a4' })
        const W = pdf.internal.pageSize.getWidth() - 16
        const H = pdf.internal.pageSize.getHeight() - 16
        const k = Math.min(W / el.offsetWidth, H / el.offsetHeight)
        const w = el.offsetWidth * k
        const h = el.offsetHeight * k
        pdf.addImage(url, 'PNG', 8 + (W - w) / 2, 8 + (H - h) / 2, w, h, undefined, 'FAST')
        pdf.save(`${file}.pdf`)
      } else {
        const a = document.createElement('a')
        a.href = url
        a.download = `${file}.png`
        a.click()
      }
      setToast(`Đã tạo tệp ${kind.toUpperCase()}.`)
    } catch (e) {
      console.error(e)
      setToast('Chưa tạo được tệp. Bạn thử lại hoặc dùng trình duyệt khác.')
    } finally {
      setBusy('')
    }
  }

  const share = async () => {
    try {
      await navigator.clipboard.writeText(location.href.split('#')[0] + chartHash(chart.input))
      setToast('Đã chép link. Link có chứa họ tên và ngày giờ sinh.')
    } catch {
      setToast('Trình duyệt chặn việc chép. Bạn chép link trên thanh địa chỉ nhé.')
    }
  }

  const gridProps = { chart, luck, full, showLuu, lines, selected, onPalace: openPalace, onStar: openStar, onInfo: openInfo }

  // Máy tính: chú thích nằm trên lá số. Điện thoại và máy tính bảng: nằm dưới.
  const desk = !mobile && !coarse
  const legend = (
    <div className="legend">
      <button type="button" className="btn" onClick={() => openInfo()}>Giải thích các mục trên lá số</button>
      {Object.entries(hanhClass).map(([h, c]) => <span key={h} className={c}><i />{h}</span>)}
      <span>(M) Miếu, (V) Vượng, (Đ) Đắc, (B) Bình, (H) Hãm</span>
      <span className="note">Th. là tháng hạn, ĐV. là cung theo đại vận, LN. là cung theo lưu niên đại vận {year}. Chữ "năm" ở đáy ô là năm tiểu vận đi qua cung.</span>
      {!mobile && <span className="note">{lines === 'tam' ? 'Rê chuột vào một cung để xem tam hợp và xung chiếu.' : 'Rê chuột vào một cung để xem cung đó phát Lộc, Quyền, Khoa, Kỵ đi đâu.'}</span>}
    </div>
  )

  return (
    <>
      <section className={`wrap chart-sec${mobile ? ' phone' : coarse ? ' tablet' : ' desk'}`}>
        <div className="chart-bar">
          <div className="chart-title">
            <h1 title={chart.input.name || undefined}>{chart.input.name ? `Lá số của ${chart.input.name}` : 'Lá số của bạn'}</h1>
            <p className="lead">{chart.amDuong}, {chart.napMenh}, {chart.cucName}</p>
          </div>
          <div className="actions">
            {vip
              ? <button className="btn cta" type="button" onClick={() => goTo('giai-nghia')}>Đọc giải nghĩa</button>
              : <button className="btn cta" type="button" onClick={ask}>Mở khóa VIP</button>}
            <button className="btn" type="button" onClick={onEdit}>Sửa ngày sinh</button>
            <button className="btn" type="button" onClick={share}>Chép link</button>
            <button className="btn" type="button" disabled={!!busy} onClick={() => save('pdf')}>{busy === 'pdf' ? 'Đang tạo...' : 'Tải PDF'}</button>
            <button className="btn" type="button" disabled={!!busy} onClick={() => save('png')}>{busy === 'png' ? 'Đang tạo...' : 'Tải ảnh'}</button>
          </div>

        <div className="tools">
          {mobile && <Segmented label="Kiểu xem" value={view} onChange={setView} options={[['cards', 'Từng cung'], ['grid', 'Lưới 4x4']]} />}
          {(!mobile || view === 'grid') && <Segmented label="Đường nối" value={lines} onChange={setLines} options={[['tam', 'Tam hợp'], ['phi', 'Phi hóa']]} />}
          <label className="check"><input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} /> Hiện đủ sao</label>
          <label className="check"><input type="checkbox" checked={showLuu} onChange={(e) => setShowLuu(e.target.checked)} /> Sao lưu {year}</label>
          {mobile && view === 'grid' && (
            <div className="zoom">
              <button type="button" className="btn" aria-label="Thu nhỏ" disabled={zoom === 1} onClick={() => setZoom((z) => Math.max(1, z - 0.5))}>−</button>
              <button type="button" className="btn" aria-label="Phóng to" disabled={zoom === 3} onClick={() => setZoom((z) => Math.min(3, z + 0.5))}>+</button>
            </div>
          )}
        </div>
        </div>

        {desk && legend}
        {mobile && view === 'cards' && <Cards chart={chart} luck={luck} full={full} showLuu={showLuu} onPalace={openPalace} onStar={openStar} onInfo={openInfo} />}
        {mobile && view === 'grid' && <Fit phone scale={zoom} deps={[chart, luck, full, showLuu]}><ChartGrid {...gridProps} /></Fit>}
        {!mobile && <Fit deps={[chart, luck, full, showLuu]}><ChartGrid {...gridProps} hovered={hovered} onHover={setHovered} /></Fit>}
        {!desk && legend}
      </section>

      {vip ? (
        <>
      <Plain chart={chart} year={year} onWhy={openWhy} onAll={() => goTo('cung')} onMonths={() => goTo('tung-thang')} />
      <Months chart={chart} year={year} minYear={birthYear} onYear={setYear} onWhy={openWhy} />
        </>
      ) : (
        <>
          <Summary chart={chart} year={year} />
          <Overview chart={chart} onInfo={openInfo} />
        </>
      )}
      <PalaceSection chart={chart} index={reading} onIndex={setReading} onStar={openStar} />
      <LuckSection chart={chart} luck={luck} year={year} minYear={birthYear} onYear={setYear} onPalace={openPalace} />
      {vip ? <Overview chart={chart} onInfo={openInfo} /> : <VipPanel title="Đọc kỹ hơn với VIP" />}

      {drawer && (
        <Drawer
          chart={chart}
          luck={luck}
          target={drawer}
          onClose={closeDrawer}
          onStar={openStar}
          onPalace={openPalace}
          onReadFull={readFull}
          onStep={(d) => openPalace(mod(drawer.palace + d, 12))}
        />
      )}

      {busy && (
        <div className="offscreen" aria-hidden="true">
          <div ref={exportRef} className="export"><ChartGrid chart={chart} luck={luck} full={full} showLuu={showLuu} />
            <p className="brand-line"><b>{SITE.name}</b><span>Xem miễn phí tại {SITE.url}</span></p>
          </div>
        </div>
      )}
      <div className="toast" role="status">{toast && <span>{toast}</span>}</div>
    </>
  )
}

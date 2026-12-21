import { mod } from './canchi.js'
import { related, yearLuck } from './chart.js'
import { BRIGHT_LABEL, MAJOR_PROFILE, starInfo } from '../data/stars.js'
import { MAJOR_AT, PALACE_INFO } from '../data/palaceReadings.js'
import { NAP_AM_INFO, TRANG_SINH_INFO } from '../data/terms.js'

const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} và ${a.at(-1)}`)
const allStars = (p) => [...p.majors, ...p.minors]
export const majorsText = (p) => list(p.majors.map((s) => s.name))

// Các cặp phụ tinh được luận chung
export const SETS = [
  { stars: ['Tả Phù', 'Hữu Bật'], text: 'dễ có người giúp sức, làm việc theo nhóm thuận.' },
  { stars: ['Văn Xương', 'Văn Khúc'], text: 'lợi cho học hành, giấy tờ và diễn đạt.' },
  { stars: ['Thiên Khôi', 'Thiên Việt'], text: 'được người trên hoặc người có kinh nghiệm nâng đỡ.' },
  { stars: ['Lộc Tồn', 'Thiên Mã'], text: 'càng năng động, đi nhiều càng có lợi.' },
  { stars: ['Đào Hoa', 'Hồng Loan'], text: 'quan hệ rộng, có duyên, chuyện tình cảm sôi động.' },
  { stars: ['Long Trì', 'Phượng Các'], text: 'thêm nét trang nhã và tin vui.' },
  { stars: ['Địa Không', 'Địa Kiếp'], text: 'dễ có lúc mất mát hoặc đổ vỡ kế hoạch, nên chừa đường lui.' },
  { stars: ['Kình Dương', 'Đà La'], text: 'việc hay gặp cản trở, lúc gấp gáp lúc dây dưa.' },
  { stars: ['Hỏa Tinh', 'Linh Tinh'], text: 'dễ nóng ruột và quyết định vội.' },
  { stars: ['Tang Môn', 'Bạch Hổ'], text: 'có giai đoạn nhiều lo nghĩ, nên giữ gìn sức khỏe.' },
  { stars: ['Thiên Khốc', 'Thiên Hư'], text: 'tâm trạng dễ xuống, cần người tâm sự.' },
]

export const HOA_TEXT = {
  Lộc: 'mang đến thuận lợi và nguồn lợi',
  Quyền: 'tăng tính chủ động và quyền hạn',
  Khoa: 'thêm danh tiếng, quý nhân và sự hóa giải',
  Kỵ: 'là nơi dễ vướng mắc, cần để tâm nhiều hơn',
}

export const MINOR_W = {
  'Tả Phù': 1, 'Hữu Bật': 1, 'Văn Xương': 1, 'Văn Khúc': 1, 'Thiên Khôi': 1, 'Thiên Việt': 1, 'Lộc Tồn': 1.5,
  'Thiên Mã': 0.5, 'Thiên Đức': 0.5, 'Nguyệt Đức': 0.5, 'Phúc Đức': 0.5, 'Long Đức': 0.5, 'Giải Thần': 0.5,
  'Địa Không': -1.5, 'Địa Kiếp': -1.5, 'Kình Dương': -1, 'Đà La': -1, 'Hỏa Tinh': -1, 'Linh Tinh': -1,
  'Tang Môn': -0.5, 'Bạch Hổ': -0.5, 'Thiên Hình': -0.5, 'Thiên Khốc': -0.5, 'Thiên Hư': -0.5, 'Đại Hao': -0.5,
}
export const HOA_W = { Lộc: 2, Quyền: 1, Khoa: 1.5, Kỵ: -2 }
export const BRIGHT_W = { M: 2, V: 1.5, Đ: 1, B: 0, H: -1.5 }

function rawScore(p) {
  let s = 0
  for (const st of p.majors) s += BRIGHT_W[st.bright] / p.majors.length
  for (const st of p.minors) {
    let w = MINOR_W[st.name] || 0
    if (w < 0 && st.bright === 'Đ') w *= 0.3 // sát tinh đắc địa bớt xấu
    s += w
  }
  for (const st of allStars(p)) for (const h of st.hoa) s += HOA_W[h]
  return s
}

// Cung chính tính đủ, xung chiếu một nửa, mỗi cung tam hợp 30%
export const TONE_CUTS = { good: 3.2, hard: 0 }
export function palaceScore(chart, i) {
  const r = related(i)
  const at = (k) => rawScore(chart.palaces[k])
  return at(i) + 0.5 * at(r.xung) + 0.3 * (at(r.tamHop[0]) + at(r.tamHop[1]))
}
export function palaceTone(chart, i) {
  const s = palaceScore(chart, i)
  if (s >= TONE_CUTS.good) return { key: 'good', label: 'Thuận lợi' }
  if (s <= TONE_CUTS.hard) return { key: 'hard', label: 'Nhiều thử thách' }
  return { key: 'mid', label: 'Cân bằng' }
}

function setsIn(palaces) {
  const names = new Set(palaces.flatMap((p) => allStars(p).map((s) => s.name)))
  return SETS.filter((s) => s.stars.every((n) => names.has(n)))
}

// Tầng 2: luận một cung
export function readPalace(chart, i) {
  const p = chart.palaces[i]
  const r = related(i)
  const opp = chart.palaces[r.xung]
  const tam = r.tamHop.map((k) => chart.palaces[k])
  const borrowed = p.majors.length === 0
  const src = borrowed ? opp : p

  const main = src.majors.map((s) => ({
    star: s.name, bright: s.bright, hanh: s.hanh,
    text: MAJOR_AT[s.name][p.order],
    note:
      s.bright === 'H' ? 'Sao hãm địa nên mặt tốt khó bộc lộ, kết quả thường đến muộn và cần nhiều công sức.'
      : s.bright === 'M' || s.bright === 'V' ? `Sao ở thế ${BRIGHT_LABEL[s.bright].toLowerCase()} nên mặt tốt phát huy rõ.`
      : '',
  }))

  const own = setsIn([p])
  const hoi = setsIn([p, opp, ...tam]).filter((s) => !own.includes(s))
  const giap = SETS.filter((s) => {
    const [a, b] = r.giap
    const [x, y] = s.stars.map((n) => chart.where[n])
    return (x === a && y === b) || (x === b && y === a)
  })

  const ownHoa = allStars(p).flatMap((s) => s.hoa.map((h) => `Hóa ${h} đi cùng ${s.name}, ${HOA_TEXT[h]}.`))
  const oppHoa = allStars(opp).flatMap((s) => s.hoa.map((h) => `Hóa ${h} (${s.name}) từ cung ${opp.name} chiếu sang, ${HOA_TEXT[h]}.`))
  const voids = []
  if (p.tuan && p.triet) voids.push('Cung gặp cả Tuần và Triệt: khởi đầu chậm, sao tốt lẫn sao xấu đều giảm lực.')
  else if (p.triet) voids.push('Cung bị Triệt: nửa đầu đời hay gián đoạn, sau tuổi trung niên nhẹ dần.')
  else if (p.tuan) voids.push('Cung có Tuần: tác động của các sao giảm bớt, việc đến chậm nhưng kéo dài.')

  const singles = p.minors
    .filter((s) => MINOR_W[s.name] && !own.some((o) => o.stars.includes(s.name)))
    .map((s) => ({ star: s.name, hanh: s.hanh, text: starInfo(s.name).text }))

  return {
    palace: p, tone: palaceTone(chart, i), trangSinh: readTrangSinh(p), info: PALACE_INFO[p.name], borrowed, opp, tam,
    main, singles, own, hoi, giap, hoa: [...ownHoa, ...oppHoa], voids,
    giapPalaces: r.giap.map((k) => chart.palaces[k]),
  }
}

// Cách cục nhận diện theo chính tinh ở Mệnh, tam hợp và xung chiếu
function patterns(chart) {
  const r = related(chart.menh)
  const names = (ks) => new Set(ks.flatMap((k) => chart.palaces[k].majors.map((s) => s.name)))
  const m = names([chart.menh])
  const tri = names([chart.menh, ...r.tamHop])
  const all = names([chart.menh, ...r.tamHop, r.xung])
  const has = (s, ...n) => n.every((x) => s.has(x))
  const out = []
  if (has(all, 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng')) out.push(['Tử Phủ Vũ Tướng', 'Thiên về quản lý và tổ chức, hợp môi trường ổn định, có thứ bậc.'])
  if (has(tri, 'Thất Sát', 'Phá Quân', 'Tham Lang')) out.push(['Sát Phá Tham', 'Thiên về hành động và khai phá, đời nhiều biến động nhưng cũng nhiều cơ hội.'])
  if (has(all, 'Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương')) out.push(['Cơ Nguyệt Đồng Lương', 'Thiên về chuyên môn, hoạch định và phục vụ, hợp công việc bền lâu.'])
  if (has(m, 'Cự Môn', 'Thái Dương')) out.push(['Cự Nhật đồng cung', 'Có tài ăn nói và lòng nhiệt thành, hợp nghề dùng lời.'])
  if (has(m, 'Thái Dương', 'Thái Âm')) out.push(['Nhật Nguyệt đồng cung', 'Trong người có cả nóng và lạnh, lúc cởi mở lúc khép kín.'])
  return out
}

export const MENH_CUC = {
  same: ['Mệnh và Cục cùng hành', 'Con người và hoàn cảnh ăn khớp, làm gì cũng khá thuận tay.'],
  generated: ['Cục sinh Mệnh', 'Hoàn cảnh nuôi dưỡng con người, thường gặp thời và được hỗ trợ.'],
  generates: ['Mệnh sinh Cục', 'Phải bỏ nhiều công sức cho hoàn cảnh, lo cho người khác trước mình.'],
  controls: ['Mệnh khắc Cục', 'Vất vả nhưng làm chủ được hoàn cảnh, càng khó càng có bản lĩnh.'],
  controlled: ['Cục khắc Mệnh', 'Hoàn cảnh hay gây sức ép, cần chọn môi trường phù hợp để bớt hao sức.'],
}
export const menhCucText = (chart) => MENH_CUC[chart.menhCuc]

export const THAN_CU = {
  'Mệnh': 'Thân và Mệnh ở cùng một cung, tính cách trước sau như một, tự quyết định đời mình.',
  'Phúc Đức': 'Nửa sau cuộc đời hướng về dòng họ và đời sống tinh thần.',
  'Quan Lộc': 'Nửa sau cuộc đời đặt trọng tâm vào sự nghiệp.',
  'Thiên Di': 'Nửa sau cuộc đời gắn với việc đi xa, giao tiếp rộng.',
  'Tài Bạch': 'Nửa sau cuộc đời quan tâm nhiều đến tài chính và của cải.',
  'Phu Thê': 'Nửa sau cuộc đời chịu ảnh hưởng lớn từ hôn nhân và người bạn đời.',
}

// Tầng 1
export function readOverview(chart) {
  const p = chart.palaces[chart.menh]
  const borrowed = p.majors.length === 0
  const src = borrowed ? chart.palaces[mod(chart.menh + 6, 12)] : p
  const profiles = src.majors.map((s) => MAJOR_PROFILE[s.name])
  const thanName = chart.palaces[chart.than].name
  return {
    headline: borrowed ? `Mệnh vô chính diệu, mượn ${majorsText(src)} từ cung Thiên Di` : `${majorsText(src)} thủ Mệnh tại ${p.chi}`,
    core: `Bạn ${profiles.map((x) => x.core).join('; đồng thời ')}.${borrowed ? ' Vì Mệnh không có chính tinh, bạn dễ thích nghi và chịu ảnh hưởng của môi trường nhiều hơn người khác.' : ''}`,
    strengths: profiles.flatMap((x) => x.good),
    weaknesses: profiles.flatMap((x) => x.weak),
    facts: [
      menhCucText(chart),
      chart.thuanLy
        ? ['Âm Dương thuận lý', 'Cung Mệnh hợp với âm dương của năm sinh, việc thường đi đúng hướng.']
        : ['Âm Dương nghịch lý', 'Cung Mệnh trái với âm dương của năm sinh, việc hay phải đi đường vòng.'],
      [thanName === 'Mệnh' ? 'Thân Mệnh đồng cung' : `Thân cư ${thanName}`, THAN_CU[thanName]],
      ...patterns(chart),
    ],
  }
}

export const THEME = {
  'Mệnh': 'bản thân, hình ảnh cá nhân và những khởi đầu mới',
  'Phụ Mẫu': 'cha mẹ, cấp trên, giấy tờ và học tập',
  'Phúc Đức': 'đời sống tinh thần, họ hàng và sự nghỉ ngơi',
  'Điền Trạch': 'nhà cửa, chỗ ở và tài sản',
  'Quan Lộc': 'công việc và vị trí nghề nghiệp',
  'Nô Bộc': 'bạn bè, cộng sự và các mối hợp tác',
  'Thiên Di': 'đi xa, môi trường mới và quan hệ bên ngoài',
  'Tật Ách': 'sức khỏe và việc dọn lại những gì tồn đọng',
  'Tài Bạch': 'thu nhập, chi tiêu và đầu tư',
  'Tử Tức': 'con cái và những sản phẩm mình làm ra',
  'Phu Thê': 'tình cảm và hôn nhân',
  'Huynh Đệ': 'anh chị em và những người ngang hàng',
}
export const TONE_TEXT = {
  good: 'Các sao hội về nhìn chung thuận, có thể chủ động mở rộng.',
  mid: 'Thuận và khó đan xen, nên đi từng bước và giữ dự phòng.',
  hard: 'Sao gây cản trở khá nhiều, nên giữ thế thủ và tránh quyết định vội.',
}

export function readTrangSinh(p) {
  const [stage, effect] = TRANG_SINH_INFO[p.trangSinh]
  return { name: p.trangSinh, stage, text: `Ở cung ${p.name}, chuyện ${THEME[p.name]} ${effect}` }
}

// Sao chủ mệnh, chủ thân: sao đó đóng ở đâu trong lá số
function chuText(chart, name, part) {
  const p = chart.palaces[chart.where[name]]
  const s = allStars(p).find((x) => x.name === name)
  const bright = s.bright ? `, ở thế ${BRIGHT_LABEL[s.bright].toLowerCase()}` : ''
  return [
    starInfo(name).text,
    `Trong lá số này, ${name} đóng tại cung ${p.name} (${p.chi})${bright}. Vì vậy ${part} thường gắn với chuyện ${THEME[p.name]}.`,
  ]
}

// Giải thích các mục ở giữa lá số
export function readTerms(chart, luck) {
  const thanName = chart.palaces[chart.than].name
  const sole = chart.palaces.filter((p) => p.can === chart.pillars.year.can).length === 1
  return [
    { key: 'chu-menh', title: 'Chủ mệnh', value: chart.menhChu, star: chart.menhChu, text: [
      'Sao chủ quản phần Mệnh, tức con người bẩm sinh và hướng đi ở nửa đầu đời. Sao này lấy theo con giáp của năm sinh, nên người cùng tuổi có chung chủ mệnh. Nó khác với chính tinh đóng ở cung Mệnh.',
      ...chuText(chart, chart.menhChu, 'hướng đi nửa đầu đời'),
    ] },
    { key: 'chu-than', title: 'Chủ thân', value: chart.thanChu, star: chart.thanChu, text: [
      `Sao chủ quản phần Thân, tức cách bạn hành động và cuộc sống ở nửa sau đời, từ khoảng 30 tuổi trở đi. Sao này cũng lấy theo con giáp của năm sinh. Cung Thân của bạn nằm ở cung ${thanName}.`,
      ...chuText(chart, chart.thanChu, 'nửa sau cuộc đời'),
      'Các phái chưa thống nhất chủ mệnh, chủ thân nặng nhẹ ra sao. Nên xem như ý phụ, sau chính tinh ở cung Mệnh và cung Thân.',
    ] },
    { key: 'lai-nhan', title: 'Lai nhân cung', value: chart.laiNhan, text: [
      'Cung có thiên can trùng với thiên can của năm sinh. Đây được xem là nơi khởi nguồn những điều bạn bận tâm nhất.',
      `Lai nhân cung của bạn là ${chart.laiNhan}, nên chuyện ${THEME[chart.laiNhan]} dễ là động lực lớn trong đời.`,
      ...(sole ? [] : ['Năm sinh này có hai cung trùng can. Trang chọn cung tính từ Tý trước, có phái chọn cung còn lại.']),
    ] },
    { key: 'ban-menh', title: 'Bản mệnh', value: chart.napMenh, text: [
      `Ngũ hành nạp âm của năm sinh. ${chart.napMenh} nghĩa là ${NAP_AM_INFO[chart.napMenh]}, thuộc hành ${chart.menhHanh}.`,
    ] },
    { key: 'cuc', title: 'Cục', value: chart.cucName, text: [
      `Ngũ hành của hoàn cảnh, đi cùng một con số. Số ${chart.cuc} cho biết đại vận đầu tiên bắt đầu lúc ${chart.cuc} tuổi mụ.`,
      `${menhCucText(chart)[0]}: ${menhCucText(chart)[1]}`,
    ] },
    { key: 'am-duong', title: 'Âm dương', value: `${chart.amDuong}, ${chart.thuanLy ? 'thuận lý' : 'nghịch lý'}`, text: [
      `Năm sinh ${chart.pillars.year.name} là năm ${chart.pillars.year.can % 2 === 0 ? 'dương' : 'âm'}. Yếu tố này cùng với giới tính quyết định đại vận đi theo chiều nào.`,
      chart.thuanLy ? 'Thuận lý: cung Mệnh hợp với âm dương của năm sinh, việc thường đi đúng hướng.' : 'Nghịch lý: cung Mệnh trái với âm dương của năm sinh, việc hay phải đi đường vòng.',
    ] },
    { key: 'can-luong', title: 'Cân lượng', value: `${Math.floor(chart.canLuong / 10)} lượng ${chart.canLuong % 10} chỉ`, text: [
      'Phép cân xương đoán số: mỗi phần năm, tháng, ngày, giờ sinh có một trọng lượng, cộng lại thành tổng. Theo cách xem dân gian, tổng càng cao thì số càng nhẹ nhàng.',
      'Đây là phép xem riêng, không thuộc Tử Vi, nên chỉ để tham khảo thêm.',
    ] },
    { key: 'nam-xem', title: 'Năm xem', value: `${luck.cc.name} (${luck.year}), ${luck.age} tuổi`, text: [
      'Năm dùng để tính sao lưu, tiểu vận và tháng hạn. Tuổi ở đây là tuổi mụ, tính cả năm sinh. Bạn đổi năm ở phần Vận hạn.',
    ] },
  ]
}

// Tầng 3
export function readDecade(chart, i) {
  const p = chart.palaces[i]
  const tone = palaceTone(chart, i)
  const r = related(i)
  const src = p.majors.length ? p : chart.palaces[r.xung]
  const lead = p.majors.length ? `${majorsText(src)} dẫn vận` : `Cung không có chính tinh, mượn ${majorsText(src)} từ cung ${src.name}`
  return {
    palace: p, tone,
    text: `Mười năm này đi qua cung ${p.name}, trọng tâm là ${THEME[p.name]}. ${lead}. ${TONE_TEXT[tone.key]}`,
    sets: setsIn([p, chart.palaces[r.xung], ...r.tamHop.map((k) => chart.palaces[k])]),
  }
}

export function readYear(chart, year) {
  const luck = yearLuck(chart, year)
  const tv = chart.palaces[luck.tieuVan]
  const tt = chart.palaces[luck.thaiTue]
  const tone = palaceTone(chart, luck.tieuVan)
  const notes = [
    `Tiểu vận vào cung ${tv.name} (${tv.chi}): năm nghiêng về ${THEME[tv.name]}. ${TONE_TEXT[tone.key]}`,
    `Lưu Thái Tuế đóng tại cung ${tt.name}: chuyện ${THEME[tt.name]} dễ được nhắc tới nhiều trong năm.`,
  ]
  if (luck.tieuVan === luck.daiVan) notes.push('Tiểu vận trùng cung với đại vận, nên ảnh hưởng tốt hay xấu đều rõ hơn năm thường.')
  return {
    luck, tone, notes,
    hoa: luck.hoa.map((h) => {
      const name = chart.palaces[h.palace].name
      return { ...h, palaceName: name, text: `${HOA_TEXT[h.hoa]}, rơi vào chuyện ${THEME[name]}` }
    }),
  }
}

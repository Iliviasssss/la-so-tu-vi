// Đọc năng khiếu và điều nên chuẩn bị từ tổ hợp sao. Lời văn ở data/talents.js và data/cautions.js.
import { TALENT, TALENT_GROUP } from '../data/talents.js'
import { CAUTION, CAUTION_SIGN } from '../data/cautions.js'
import { related } from './chart.js'

const TY = 0, SUU = 1, MAO = 3, THIN = 4, NGO = 6, MUI = 7, DAU = 9, TUAT = 10
const MAX = { career: 3 }

function tools(chart) {
  const { where, palaces, menh, than } = chart
  const cung = Object.fromEntries(palaces.map((p) => [p.name, p.index]))
  const r = related(menh)
  const stars = (i) => [...palaces[i].majors, ...palaces[i].minors]
  // Tứ hóa được gọi như một sao: 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'
  const pos = (n) => (n.startsWith('Hóa ') ? palaces.findIndex((p) => stars(p.index).some((s) => s.hoa.includes(n.slice(4)))) : where[n])
  const bright = (n) => stars(where[n]).find((s) => s.name === n).bright
  return {
    palaces, cung, pos,
    core: [...new Set([menh, than, cung['Quan Lộc']])],
    self: [...new Set([menh, than])], // Mệnh luôn đứng đầu
    chieu: [menh, ...r.tamHop, r.xung],
    sang: (n) => ['M', 'V', 'Đ'].includes(bright(n)),
    ham: (n) => bright(n) === 'H',
    // Các sao trong danh sách có mặt ở nhóm cung ks
    any: (ks, ...names) => names.filter((n) => ks.includes(pos(n))),
    // Đủ mọi sao thì trả về danh sách, thiếu thì rỗng
    all: (ks, ...names) => (names.every((n) => ks.includes(pos(n))) ? names : []),
    same: (...names) => names.every((n) => pos(n) === pos(names[0])),
  }
}
const both = (a, b) => (a.length && b.length ? [...new Set([...a, ...b])] : [])
const need = (a, n) => (a.length >= n ? a : [])

// Mỗi luật trả về các sao làm căn cứ, rỗng là không có
function talentRules(t) {
  const { core, self, chieu, any, all, same, sang, ham, pos, cung, palaces } = t
  const tai = [cung['Tài Bạch']]
  const cua = [...tai, cung['Điền Trạch']]
  const phuc = [...self, cung['Phúc Đức']]
  const where = (n, ...chis) => chis.includes(pos(n))
  const together = (...names) => (same(...names) && chieu.includes(pos(names[0])) ? names : [])
  const gap = (i) => [...(palaces[i].tuan ? ['Tuần'] : []), ...(palaces[i].triet ? ['Triệt'] : [])]
  const hao = any(tai, 'Đại Hao', 'Tiểu Hao')
  const haoSang = hao.length > 0 && [MAO, DAU].includes(tai[0])
  return {
    career: {
      yDuoc: both(any(core, 'Thiên Y'), any(core, 'Thiên Quan', 'Thiên Phúc', 'Thiên Giải', 'Địa Giải', 'Giải Thần', 'Thiên Lương', 'Thiên Đồng', 'Thiên Tướng')),
      duocPham: all(chieu, 'Thiên Y', 'Hóa Kỵ'),
      luat: both(any(core, 'Thiên Hình', 'Cự Môn'), any(core, 'Thái Tuế', 'Quan Phù', 'Quan Phủ')),
      dich: both(all(chieu, 'Tả Phù', 'Hữu Bật'), any(chieu, 'Văn Xương', 'Văn Khúc', 'Hóa Khoa')),
      viet: both(any(core, 'Tấu Thư'), any(core, 'Văn Xương', 'Văn Khúc', 'Thiên Tướng')),
      dayHoc: both(any(core, 'Lưu Hà', 'Tấu Thư', 'Thái Tuế'), any(core, 'Hóa Khoa', 'Văn Tinh', 'Thiên Khôi', 'Thiên Việt', 'Bác Sĩ')),
      amNhac: all(chieu, 'Phượng Các', 'Tấu Thư'),
      myThuat: both(any(core, 'Hồng Loan'), any(core, 'Tấu Thư', 'Thiên Cơ', 'Long Trì')),
      kienTruc: both(any(core, 'Thái Âm'), any(core, 'Long Trì', 'Phượng Các')),
      lamDep: any(core.filter((i) => ['Mộc Dục', 'Đế Vượng'].includes(palaces[i].trangSinh)), 'Đào Hoa', 'Hồng Loan'),
      sanKhau: both(any(core, 'Đào Hoa'), any(core, 'Thiên Hỷ', 'Hỷ Thần', 'Vũ Khúc', 'Tấu Thư')),
      amThuc: both(any(chieu, 'Thiên Trù'), any(chieu, 'Hóa Lộc', 'Tấu Thư')),
      vanTai: all(chieu, 'Thiên Cơ', 'Thiên Mã'),
      kyThuat: both(any(core, 'Thiên Cơ'), any(core, 'Hỏa Tinh', 'Linh Tinh', 'Thiên Hình', 'Kiếp Sát')),
      thuongMai: together('Vũ Khúc', 'Tham Lang'),
      giaoThuong: both(any(chieu, 'Thiên Mã'), any(chieu, 'Lộc Tồn', 'Hóa Lộc')),
      taiChinh: both(any(core, 'Vũ Khúc'), any(chieu, 'Thiên Phủ')),
      kyLuat: need(any(core, 'Thất Sát', 'Phá Quân', 'Tham Lang'), 2),
      hanhChinh: all(chieu, 'Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'),
      toChuc: any(core, 'Lộc Tồn'),
    },
    study: {
      sangDa: sang('Thái Dương') && sang('Thái Âm') ? all(chieu, 'Thái Dương', 'Thái Âm') : [],
      mauLuoc: together('Thiên Cơ', 'Thiên Lương'),
      nghienCuu: together('Thiên Cơ', 'Cự Môn'),
      rong: any(core, 'Hóa Khoa'),
      sau: all(chieu, 'Văn Xương', 'Văn Khúc'),
      doiHuong: same('Hóa Kỵ', 'Thanh Long') ? [] : any(self, 'Hóa Kỵ'),
      chamMaChac: gap(t.self[0]),
      danDau: any(self, 'Thiên Khôi', 'Thiên Việt'),
      phanBien: any(core, 'Thiên Hình'),
      hamHoc: any(core, 'Văn Tinh', 'Bác Sĩ'),
    },
    speech: {
      luuLoatKheo: all(chieu, 'Lưu Hà', 'Tấu Thư'),
      hieuBiet: both(any(core, 'Hóa Khoa'), any(chieu, 'Văn Xương', 'Văn Khúc')),
      lua: sang('Bạch Hổ') ? any(core, 'Bạch Hổ') : [],
      itMaSau: where('Thiên Khốc', TY, NGO) ? any(core, 'Thiên Khốc', 'Thiên Hư') : [],
      luuLoat: any(core, 'Lưu Hà'),
      diuDang: any(core, 'Tấu Thư'),
      lyLe: [...any(self, 'Thái Tuế'), ...(sang('Cự Môn') ? any(core, 'Cự Môn') : [])],
      chanTinh: any(self, 'Văn Xương', 'Văn Khúc'),
    },
    money: {
      tuTay: any(tai, 'Lộc Tồn'),
      locTuNhien: any(tai, 'Hóa Lộc'),
      quayVong: haoSang ? hao : [],
      vePhiaSau: [TY, NGO].includes(tai[0]) ? any(tai, 'Thiên Khốc', 'Thiên Hư') : [],
      diChuyen: any(tai, 'Thiên Mã'),
      lamChung: any(tai, 'Tả Phù', 'Hữu Bật'),
      rongTay: haoSang ? [] : hao,
      nguoiThan: any(cua, 'Ân Quang', 'Thiên Quý'),
      chatChiu: any(cua, 'Cô Thần', 'Quả Tú'),
      ungDung: any(tai, 'Tam Thai', 'Bát Tọa'),
    },
    temper: {
      camLai: any(self, 'Hóa Quyền'),
      vuotMinh: any(self, 'Thiên Khôi', 'Thiên Việt'),
      nongAm: need(any(self, 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Kình Dương', 'Đại Hao'), 2),
      tuTrong: any(self, 'Liêm Trinh', 'Thiên Tướng', 'Tướng Quân'),
      kinDao: any(self, 'Cô Thần', 'Quả Tú', 'Đẩu Quân'),
      canTrong: any(self, 'Lộc Tồn'),
      nghiaTinh: any(self, 'Ân Quang', 'Thiên Quý'),
      viCongDong: any(self, 'Thiên Quan', 'Thiên Phúc'),
      nhanHau: any(self, 'Thiên Đức', 'Nguyệt Đức', 'Long Đức', 'Phúc Đức'),
    },
    help: {
      anLanh: any(phuc, 'Ân Quang', 'Thiên Quý'),
      taiDuc: any(phuc, 'Hóa Khoa'),
      quyNhan: [SUU, THIN, MUI, TUAT].includes(pos('Tả Phù')) || same('Tả Phù', 'Hữu Bật') ? any(phuc, 'Tả Phù', 'Hữu Bật') : all(chieu, 'Tả Phù', 'Hữu Bật'),
      giaiKho: any([self[0], cung['Phúc Đức']], 'Thiên Giải', 'Địa Giải', 'Giải Thần'),
      longTot: any(phuc, 'Thiên Quan', 'Thiên Phúc', ...(ham('Thiên Lương') ? [] : ['Thiên Lương'])),
      banLinh: any(phuc, ...['Vũ Khúc', 'Thiên Tướng', 'Tử Vi', 'Thiên Phủ'].filter((n) => !ham(n))),
    },
  }
}

const spot = (t, n) => {
  const i = n === 'Tuần' || n === 'Triệt' ? t.self[0] : t.pos(n)
  return `${n} ở cung ${t.palaces[i].name}`
}

// [{ key, title, items: [{ key, name, text, basis }] }], nhóm trống thì bỏ. Trẻ em không có phần tiền bạc
export function readTalents(chart, child = false) {
  const t = tools(chart)
  const rules = talentRules(t)
  return Object.keys(TALENT_GROUP).filter((g) => !(child && g === 'money')).map((g) => ({
    key: g,
    title: child && g === 'career' ? 'Việc sau này có thể hợp' : TALENT_GROUP[g],
    items: Object.entries(rules[g]).filter(([, stars]) => stars.length).slice(0, MAX[g] || 2)
      .map(([k, stars]) => ({ key: k, name: TALENT[g][k][0], text: TALENT[g][k][1], basis: stars.map((n) => spot(t, n)) })),
  })).filter((g) => g.items.length)
}

function cautionRules(t) {
  const { any, ham, cung, palaces } = t
  const [tai, quan, dien, di, tat, phu, menh] = ['Tài Bạch', 'Quan Lộc', 'Điền Trạch', 'Thiên Di', 'Tật Ách', 'Phu Thê', 'Mệnh'].map((n) => [cung[n]])
  const gap = ([i]) => [...(palaces[i].tuan ? ['Tuần'] : []), ...(palaces[i].triet ? ['Triệt'] : [])].map((n) => ({ n, i }))
  const khongKiep = ['Địa Không', 'Địa Kiếp']
  return {
    liem: {
      khuatTat: any(tai, 'Phục Binh'),
      laiNhanh: any(tai, ...khongKiep.filter(ham)),
      apLucChi: [MAO, DAU].includes(tai[0]) ? [] : any(tai, 'Đại Hao', 'Tiểu Hao'),
      hieuLam: any([...tai, ...quan], 'Hóa Kỵ'),
      giayTo: any([...tai, ...quan], 'Quan Phù', 'Quan Phủ', 'Thái Tuế'),
    },
    duyen: {
      muon: gap(phu),
      loiNoi: any(phu, 'Cự Môn', 'Hóa Kỵ'),
      ghen: any(phu, 'Thiên Hình', 'Thiên Riêu'),
      kyVong: any(phu, 'Phá Quân', 'Thất Sát', 'Tham Lang'),
      khoangRieng: any(phu, 'Cô Thần', 'Quả Tú'),
      xaCach: any(phu, 'Thiên Mã', 'Thiên Đồng'),
    },
    khoe: {
      tieuHoa: any(tat, 'Thiên Đồng', 'Thiên Trù', 'Đại Hao', 'Tiểu Hao'),
      mat: any(tat, 'Thái Dương', 'Thái Âm'),
      giacNgu: any(tat, 'Hỏa Tinh', 'Linh Tinh'),
      chanTay: any(tat, 'Kình Dương', 'Đà La', 'Thiên Mã'),
      thoiTiet: any(tat, 'Thiên Cơ'),
      tamTrang: any(tat, 'Thiên Khốc', 'Thiên Hư', 'Tang Môn', 'Hóa Kỵ'),
    },
    nghen: {
      diDuong: any(di, 'Kình Dương', 'Đà La', 'Thiên Hình', 'Kiếp Sát', ...khongKiep),
      songNuoc: any([...menh, ...di, ...tat], 'Lưu Hà'),
      luaDien: any(dien, 'Hỏa Tinh', 'Linh Tinh'),
      congViec: any(quan, 'Thiên Không', ...khongKiep),
      nhaDat: any(dien, 'Quan Phù', 'Quan Phủ', 'Thái Tuế', 'Hóa Kỵ'),
      khoaCua: any(dien, 'Phục Binh'),
      suaNha: any(dien, 'Đại Hao', 'Tiểu Hao', 'Phá Quân'),
    },
  }
}

// Bốn mục ba lớp. Trẻ em chỉ có sức khỏe và an toàn
export function readCautions(chart, child = false) {
  const t = tools(chart)
  const rules = cautionRules(t)
  const kidSafe = ['diDuong', 'songNuoc', 'luaDien']
  return Object.keys(CAUTION).filter((k) => !child || k === 'khoe' || k === 'nghen').map((k) => {
    const signs = Object.entries(rules[k])
      .filter(([s, stars]) => stars.length && (!child || k === 'khoe' || kidSafe.includes(s))).slice(0, 2)
    return {
      ...CAUTION[k], key: k,
      signs: signs.map(([s]) => CAUTION_SIGN[k][s]),
      basis: signs.flatMap(([, stars]) => stars.map((x) => (x.n ? `${x.n} ở cung ${t.palaces[x.i].name}` : spot(t, x)))),
    }
  })
}

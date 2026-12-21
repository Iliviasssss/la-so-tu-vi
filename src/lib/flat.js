// Trải dữ liệu lồng nhau thành dòng bảng và dựng lại, dùng chung cho backend (nạp vào SQL Server) và trang (đọc ra).

// Mỗi giá trị lá thành một dòng {Khoa1, Khoa2, Khoa3, ThuTu, NoiDung, So}.
// Chỉ số cuối cùng của mảng thành ThuTu, các khóa còn lại thành Khoa1..Khoa3 (từ khóa thứ ba nối bằng ' / ').
export function flatten(value) {
  const rows = []
  const walk = (v, path) => {
    if (v instanceof Set) v = [...v]
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, [...path, i]))
    if (v && typeof v === 'object') return Object.entries(v).forEach(([k, x]) => walk(x, [...path, k]))
    const last = path.at(-1)
    const order = typeof last === 'number' ? last : null
    const keys = (order === null ? path : path.slice(0, -1)).map(String)
    const [Khoa1 = null, Khoa2 = null, ...rest] = keys
    rows.push({
      Khoa1, Khoa2, Khoa3: rest.length ? rest.join(' / ') : null, ThuTu: order,
      NoiDung: typeof v === 'string' ? v : null,
      So: typeof v === 'number' ? v : typeof v === 'boolean' ? Number(v) : null,
    })
  }
  walk(value, [])
  return rows
}

const isBox = (v) => v instanceof Set || (v !== null && typeof v === 'object')
// Bộ khung giống mẫu: giữ mảng và đối tượng, bỏ hết giá trị lá
const skeleton = (t) => {
  if (t instanceof Set) t = [...t]
  if (Array.isArray(t)) return t.map((x) => (isBox(x) ? skeleton(x) : undefined))
  return Object.fromEntries(Object.entries(t).map(([k, x]) => [k, isBox(x) ? skeleton(x) : undefined]))
}
// Bỏ chỗ trống của các dòng đã xóa trong bảng
const compact = (v) => {
  if (Array.isArray(v)) return v.filter((x) => x !== undefined).map(compact)
  if (isBox(v)) return Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => [k, compact(x)]))
  return v
}
const pathOf = (r) => [
  ...[r.Khoa1, r.Khoa2].filter((k) => k !== null && k !== undefined),
  ...(r.Khoa3 ? r.Khoa3.split(' / ') : []),
  ...(r.ThuTu !== null && r.ThuTu !== undefined ? [r.ThuTu] : []),
]

// Dựng lại giá trị từ các dòng, theo hình dạng của mẫu (giá trị gốc trong mã)
export function unflatten(rows, template) {
  const root = skeleton(template)
  for (const r of rows) {
    const path = pathOf(r)
    if (!path.length) continue
    let cur = root
    let tmpl = template instanceof Set ? [...template] : template
    path.forEach((k, i) => {
      const key = Array.isArray(cur) ? Number(k) : k
      const t = tmpl?.[key]
      if (i === path.length - 1) {
        cur[key] = typeof t === 'boolean' ? Boolean(r.So) : typeof t === 'number' ? r.So : r.NoiDung ?? r.So
        return
      }
      if (!isBox(cur[key])) cur[key] = isBox(t) ? skeleton(t) : typeof path[i + 1] === 'number' ? [] : {}
      cur = cur[key]
      tmpl = t instanceof Set ? [...t] : t
    })
  }
  return compact(root)
}

// Thay ruột một mảng, Set hoặc đối tượng mà vẫn giữ nguyên nó, để mọi chỗ đang dùng thấy dữ liệu mới
export function replaceIn(target, fresh) {
  if (target instanceof Set) {
    target.clear()
    for (const x of fresh) target.add(x)
  } else if (Array.isArray(target)) {
    target.splice(0, target.length, ...fresh)
  } else {
    for (const k of Object.keys(target)) delete target[k]
    Object.assign(target, fresh)
  }
}

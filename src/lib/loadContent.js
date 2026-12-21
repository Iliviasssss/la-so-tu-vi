// Khi chạy trên máy cùng backend: đọc dữ liệu từ SQL Server trước khi vẽ trang.
// Bản trên GitHub Pages không có backend nên dùng dữ liệu sẵn trong mã.
import { API } from './api.js'
import { applyContent } from './content.js'

export let contentSource = 'mã nguồn'

if (API) {
  try {
    const res = await fetch(`${API}/noi-dung`, { signal: AbortSignal.timeout(4000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const n = applyContent(await res.json())
    contentSource = 'SQL Server'
    console.info(`Đã đọc ${n} bộ dữ liệu từ SQL Server`)
  } catch (e) {
    console.warn('Không đọc được dữ liệu từ SQL Server, dùng dữ liệu trong mã:', e.message)
  }
}

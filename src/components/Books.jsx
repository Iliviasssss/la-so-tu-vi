import { BOOK_LIMITS, BOOK_POINTS, BOOK_TABLES } from '../data/books.js'
import './books.css'

// Trên điện thoại mỗi dòng xếp thành một khối, nên vai trò bảng được ghi rõ cho trình đọc màn hình
function Table({ id, table: { title, note, head, rows } }) {
  return (
    <section aria-labelledby={`sach-${id}`}>
      <h2 id={`sach-${id}`}>{title}</h2>
      {note && <p className="note">{note}</p>}
      <table role="table" aria-labelledby={`sach-${id}`} className={head.length > 3 ? 'wide' : undefined}>
        <thead role="rowgroup"><tr role="row">{head.map((h, i) => <th key={i} role="columnheader" scope="col">{h}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {rows.map((r) => (
            <tr key={r[0]} role="row">
              {r.map((cell, i) => (i
                ? <td key={i} role="cell" data-label={head[i]}>{cell}</td>
                : <th key={i} role="rowheader" scope="row">{cell}</th>))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default function Books() {
  return (
    <div className="wrap books">
      <header>
        <h1>So sánh các sách Tử Vi</h1>
        <p className="lead">Trang này đối chiếu bốn cuốn sách. Đây là những chỗ các sách giống nhau, khác nhau, và trang đang theo cách nào.</p>
      </header>
      <ul className="points">{BOOK_POINTS.map((x) => <li key={x}>{x}</li>)}</ul>
      {Object.entries(BOOK_TABLES).map(([id, table]) => <Table key={id} id={id} table={table} />)}
      <section>
        <h2>Giới hạn của bản so sánh</h2>
        <ul className="points">{BOOK_LIMITS.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="note">Nội dung do trang tự tóm ý và viết lại. Bản quyền các cuốn sách thuộc về tác giả và nhà xuất bản.</p>
      </section>
    </div>
  )
}

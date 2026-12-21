// Mã QR chuyển khoản theo chuẩn VietQR (NAPAS, dựa trên EMVCo).
// Mọi ứng dụng ngân hàng ở Việt Nam quét được, tự điền số tài khoản, số tiền và nội dung.
import QRCode from 'qrcode'

const field = (id, value) => `${id}${String(value.length).padStart(2, '0')}${value}`

// CRC-16/CCITT-FALSE, bốn chữ số hex in hoa
export function crc16(text) {
  let crc = 0xffff
  for (const byte of Buffer.from(text, 'utf8')) {
    crc ^= byte << 8
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

// bin: mã ngân hàng 6 số (ví dụ Vietcombank 970436), account: số tài khoản, content: nội dung chuyển khoản
export function vietQrPayload({ bin, account, amount, content }) {
  const bank = field('00', 'A000000727') + field('01', field('00', bin) + field('01', account)) + field('02', 'QRIBFTTA')
  const body = field('00', '01') + field('01', '12') + field('38', bank) + field('53', '704') +
    field('54', String(amount)) + field('58', 'VN') + field('62', field('08', content)) + '6304'
  return body + crc16(body)
}

export const qrSvg = (payload) => QRCode.toString(payload, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' })

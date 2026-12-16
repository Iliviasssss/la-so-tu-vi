const RATIO = 2.5
const BG = '#FAF8F5'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const sameAs = (a, b) => {
  if (!a) return false
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false
  return true
}

// Lần đầu tải ảnh, trình duyệt báo ảnh đã sẵn sàng trước khi nạp xong phông nhúng,
// làm mất hoặc lệch các chữ như ễ, ệ, ế, ố. Vì vậy vẽ lại cho đến khi hình không đổi nữa.
export async function chartToPng(el) {
  const { toSvg } = await import('html-to-image')
  await document.fonts.ready
  const svg = await toSvg(el, { backgroundColor: BG })
  const canvas = document.createElement('canvas')
  canvas.width = el.offsetWidth * RATIO
  canvas.height = el.offsetHeight * RATIO
  const ctx = canvas.getContext('2d')
  // Bản nhỏ để so hai lần vẽ, nhẹ cho điện thoại
  const probe = document.createElement('canvas')
  probe.width = el.offsetWidth / 2
  probe.height = el.offsetHeight / 2
  const small = probe.getContext('2d', { willReadFrequently: true })
  let last = null
  let steady = 0
  for (let n = 1; n <= 12 && steady < 2; n++) {
    const img = new Image()
    img.src = svg
    await img.decode()
    ctx.fillStyle = BG
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    small.drawImage(canvas, 0, 0, probe.width, probe.height)
    const now = new Uint32Array(small.getImageData(0, 0, probe.width, probe.height).data.buffer)
    steady = sameAs(last, now) ? steady + 1 : 0
    last = now
    if (steady < 2) await wait(300)
  }
  return canvas.toDataURL('image/png')
}

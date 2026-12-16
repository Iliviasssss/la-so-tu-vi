const RATIO = 2.5
const BG = '#FAF8F5'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
// Mọi trình duyệt trên iPhone, iPad và Safari trên máy Mac
const isWebKit = () => /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|Android|Edg\//.test(navigator.userAgent)

// Safari vẽ ảnh trước khi nạp xong phông nhúng, làm mất các chữ như ễ, ệ, ế.
// Vì vậy vẽ lại vài lần, lần cuối phông đã sẵn sàng.
export async function chartToPng(el) {
  const { toSvg } = await import('html-to-image')
  await document.fonts.ready
  const svg = await toSvg(el, { backgroundColor: BG })
  const canvas = document.createElement('canvas')
  canvas.width = el.offsetWidth * RATIO
  canvas.height = el.offsetHeight * RATIO
  const ctx = canvas.getContext('2d')
  for (let left = isWebKit() ? 4 : 1; left > 0; left--) {
    const img = new Image()
    img.src = svg
    await img.decode()
    if (left > 1) await wait(300)
    ctx.fillStyle = BG
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  }
  return canvas.toDataURL('image/png')
}

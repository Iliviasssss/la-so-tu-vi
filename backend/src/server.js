import { config } from './config.js'
import { createApp } from './app.js'
import { closePool } from './db.js'
import { sqlStore } from './sessions.js'

if (!config.vip.salt || !config.vip.hash) {
  console.error('Chưa có mật khẩu VIP. Chạy: npm run mat-khau -- <mật khẩu>')
  process.exit(1)
}

const app = createApp({ store: sqlStore, vip: config.vip, origins: config.origins })
// Chỉ nghe trên máy này. Muốn mở ra ngoài thì đặt sau Cloudflare Tunnel hoặc máy chủ thật.
const server = app.listen(config.port, '127.0.0.1', () => {
  console.log(`Máy chủ đang chạy: http://localhost:${config.port}/api/health`)
})

const stop = () => server.close(async () => { await closePool(); process.exit(0) })
process.on('SIGINT', stop)
process.on('SIGTERM', stop)

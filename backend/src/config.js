// Đọc cấu hình từ tệp .env (nếu có) và biến môi trường
import { existsSync } from 'node:fs'

const file = new URL('../.env', import.meta.url)
if (existsSync(file)) process.loadEnvFile(file)

const env = process.env
export const config = {
  port: Number(env.PORT || 4000),
  db: { server: env.DB_SERVER || 'localhost', name: env.DB_NAME || 'TuVi', user: env.DB_USER || '', password: env.DB_PASSWORD || '' },
  origins: (env.CORS_ORIGIN || 'http://localhost:5183').split(',').map((s) => s.trim()).filter(Boolean),
  vip: { salt: env.VIP_SALT || '', hash: env.VIP_HASH || '', days: Number(env.VIP_DAYS || 30) },
  bank: { bin: env.BANK_BIN || '', account: env.BANK_ACCOUNT || '', owner: env.BANK_OWNER || '', name: env.BANK_NAME || '' },
  webhookKey: env.WEBHOOK_KEY || '',
  orderMinutes: Number(env.ORDER_MINUTES || 15),
}

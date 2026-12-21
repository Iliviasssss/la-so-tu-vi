import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  // Khi chạy trên máy, gọi /api sẽ đi tới backend (thư mục backend, cổng 4000)
  server: { proxy: { '/api': 'http://127.0.0.1:4000' } },
})

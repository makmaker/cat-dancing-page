import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 상대 경로로 빌드해야 GitHub Pages의 하위 경로에서도 파일을 찾을 수 있다.
export default defineConfig({
  base: './',
  plugins: [react()],
})

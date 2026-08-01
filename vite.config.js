import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Required for https://USERNAME.github.io/REPO/
  base: '/fefe/',
  plugins: [react(), tailwindcss()],
})

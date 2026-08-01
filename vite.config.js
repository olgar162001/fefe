import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative paths so GitHub Pages works from any repo name
  base: './',
  plugins: [react(), tailwindcss()],
})

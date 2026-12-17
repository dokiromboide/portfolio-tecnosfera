import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Cloudflare Pages sirve el sitio desde la raíz del dominio.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})

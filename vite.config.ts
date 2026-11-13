import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The production build is served from GitHub Pages at /amsterdam-weekend/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/amsterdam-weekend/' : '/',
  plugins: [react(), tailwindcss()],
}))

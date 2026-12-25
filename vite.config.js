import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `base` must match the GitHub repository name so assets load on
// https://clovertreaves237.github.io/MyPortfolio/
export default defineConfig({
  base: '/MyPortfolio/',
  plugins: [react(), tailwindcss()],
})

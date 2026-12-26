import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { basePath, siteUrl } from './site.config.mjs'

// Netlify serves the site at the root ("/"); GitHub Pages under "/MyPortfolio/".
// See site.config.mjs.
export default defineConfig({
  base: basePath,
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  plugins: [react(), tailwindcss()],
})

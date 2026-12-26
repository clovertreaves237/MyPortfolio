// Tiny router: home, one page per case study, and the CV page.
// Every page is a real HTML file after `npm run build` (see scripts/postbuild.mjs),
// so links are plain <a href> and work on GitHub Pages without tricks.
export const BASE = import.meta.env.BASE_URL // '/' on Netlify, '/MyPortfolio/' on GitHub Pages

export const homeAnchor = (id) => `${BASE}#${id}`
export const caseStudyPath = (slug) => `${BASE}work/${slug}/`
export const cvPagePath = `${BASE}cv/`
// The PDF only exists after a build; during `npm run dev` the CV page is used instead.
export const cvDownload = import.meta.env.DEV ? cvPagePath : `${BASE}Clovert-Reaves-CV.pdf`

export function currentRoute() {
  let path = window.location.pathname
  if (`${path}/` === BASE) path = BASE
  path = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, '')
  path = path.replace(/index\.html$/, '').replace(/\/+$/, '')

  if (path === '') return { page: 'home' }
  if (path === 'cv') return { page: 'cv' }
  const match = path.match(/^work\/([a-z0-9-]+)$/)
  if (match) return { page: 'case', slug: match[1] }
  return { page: 'notfound' }
}

export const formatDate = (iso, opts = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', opts)

// True while scripts/postbuild.mjs renders pages to static HTML.
export const isPrerendering = typeof window !== 'undefined' && window.__PRERENDER__ === true

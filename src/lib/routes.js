// Tiny router: the site has a home page and one page per case study.
// Every page is a real HTML file after `npm run build` (see scripts/postbuild.mjs),
// so links are plain <a href> and work on GitHub Pages without tricks.
export const BASE = import.meta.env.BASE_URL // '/MyPortfolio/'

export const homeAnchor = (id) => `${BASE}#${id}`
export const caseStudyPath = (slug) => `${BASE}work/${slug}/`

export function currentRoute() {
  let path = window.location.pathname
  if (`${path}/` === BASE) path = BASE
  path = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, '')
  path = path.replace(/index\.html$/, '').replace(/\/+$/, '')

  if (path === '') return { page: 'home' }
  const match = path.match(/^work\/([a-z0-9-]+)$/)
  if (match) return { page: 'case', slug: match[1] }
  return { page: 'notfound' }
}

export const formatDate = (iso, opts = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', opts)

// Runs after `vite build`.
// GitHub Pages serves files, not routes, so every case study needs its own
// dist/work/<slug>/index.html. Each copy gets its own title and description
// so search engines and link previews show the right page.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { caseStudies } from '../src/data/caseStudies.js'
import { projects } from '../src/data/projects.js'

const SITE = 'https://clovertreaves237.github.io/MyPortfolio/'
const html = await readFile('dist/index.html', 'utf8')

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function withMeta(page, { title, description, url }) {
  return page
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
}

for (const project of projects) {
  const study = caseStudies[project.slug]
  if (!study) continue
  const url = `${SITE}work/${project.slug}/`
  await mkdir(`dist/work/${project.slug}`, { recursive: true })
  await writeFile(
    `dist/work/${project.slug}/index.html`,
    withMeta(html, { title: `${project.title}: case study | Clovert Reaves`, description: study.seoDescription, url }),
  )
  console.log(`wrote dist/work/${project.slug}/index.html`)
}

// Unknown addresses show the app's own "page not found" screen.
await writeFile('dist/404.html', html.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'))
console.log('wrote dist/404.html')

// Sitemap for search engines.
const urls = [SITE, ...projects.filter((p) => caseStudies[p.slug]).map((p) => `${SITE}work/${p.slug}/`)]
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`)
console.log('wrote dist/sitemap.xml and dist/robots.txt')

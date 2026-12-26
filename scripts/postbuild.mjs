// Runs after `vite build`. GitHub Pages serves files, not routes, so this script:
//   1. renders every page in headless Chrome and saves the finished HTML
//      (search engines and link previews read it without running JavaScript)
//   2. prints the CV page to dist/Clovert-Reaves-CV.pdf
//   3. draws a 1200×630 preview image for each page (dist/og/*.png),
//      shown when the link is shared on LinkedIn, WhatsApp, X, etc.
//   4. writes per-page titles/descriptions, 404.html, sitemap.xml and robots.txt
// If Chrome isn't available, steps 1–3 are skipped and the site still works.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { preview } from 'vite'
import { chromium } from 'playwright-core'
import { caseStudies } from '../src/data/caseStudies.js'
import { projects } from '../src/data/projects.js'

const SITE = 'https://clovertreaves237.github.io/MyPortfolio/'
const CV_FILE = 'Clovert-Reaves-CV.pdf'
const template = await readFile('dist/index.html', 'utf8')

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// ---------- Pages to produce ----------
const pages = [
  {
    route: '',
    file: 'dist/index.html',
    og: 'home',
    title: null, // keep the title/description already in index.html
  },
  ...projects
    .filter((p) => caseStudies[p.slug])
    .map((p) => ({
      route: `work/${p.slug}/`,
      file: `dist/work/${p.slug}/index.html`,
      og: p.slug,
      project: p,
      title: `${p.title}: case study | Clovert Reaves`,
      description: caseStudies[p.slug].seoDescription,
    })),
  {
    route: 'cv/',
    file: 'dist/cv/index.html',
    og: 'home',
    title: 'CV: Choe Clovert Nsoh (Clovert Reaves)',
    description: 'CV of Choe Clovert Nsoh (Clovert Reaves), frontend engineer: projects, experience, skills and education.',
  },
]

// ---------- Preview images ----------
const dataUri = async (path, type) => `data:${type};base64,${(await readFile(path)).toString('base64')}`
const fonts = `
  @font-face { font-family: 'SG'; src: url(${await dataUri('node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2', 'font/woff2')}) format('woff2'); font-weight: 300 700; }
  @font-face { font-family: 'IN'; src: url(${await dataUri('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'font/woff2')}) format('woff2'); font-weight: 100 900; }
`
const ogShell = (body) => `<!doctype html><html><head><style>${fonts}
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #0a0a0f; color: #f4f4f5; font-family: 'IN', sans-serif; position: relative; }
  .glow { position: absolute; border-radius: 50%; filter: blur(110px); }
  .brand { font-family: 'SG'; font-weight: 600; font-size: 26px; letter-spacing: -0.01em; }
  .brand b { color: #8b5cf6; }
  .kicker { font-family: 'SG'; font-size: 20px; letter-spacing: 0.18em; text-transform: uppercase; color: #a78bfa; }
</style></head><body>
  <div class="glow" style="width:700px;height:700px;left:-200px;top:-300px;background:#8b5cf6;opacity:.35"></div>
  <div class="glow" style="width:500px;height:500px;right:-150px;bottom:-250px;background:#22d3ee;opacity:.18"></div>
  ${body}</body></html>`

async function homeCard() {
  const portrait = await dataUri('src/assets/portrait.webp', 'image/webp')
  return ogShell(`
    <div style="position:absolute;left:80px;top:72px;width:640px">
      <div style="display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(16,185,129,.4);background:rgba(16,185,129,.12);border-radius:999px;padding:8px 16px;font-size:19px">
        <span style="width:10px;height:10px;border-radius:50%;background:#10b981"></span> Open to freelance &amp; full-time roles
      </div>
      <h1 style="font-family:'SG';font-weight:700;font-size:112px;line-height:.92;letter-spacing:-0.03em;margin-top:34px">Clovert<br>Reaves</h1>
      <p style="font-family:'SG';font-size:32px;color:#a1a1aa;margin-top:26px">The AI-Empowered Frontend Engineer</p>
      <p style="font-size:22px;margin-top:22px"><span>Understand the technology.</span> <span style="color:#a78bfa">Challenge the output.</span> <span style="color:#22d3ee">Engineer the experience.</span></p>
    </div>
    <svg style="position:absolute;right:40px;top:40px" width="460" height="460" viewBox="0 0 400 400">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
      <circle cx="200" cy="200" r="190" fill="none" stroke="url(#g)" stroke-width="1.5" stroke-dasharray="2 10" stroke-linecap="round"/>
      <circle cx="200" cy="200" r="150" fill="none" stroke="url(#g)" stroke-width="1.25" opacity=".55"/>
      <circle cx="200" cy="200" r="108" fill="none" stroke="url(#g)" stroke-width="1" opacity=".35"/>
    </svg>
    <img src="${portrait}" style="position:absolute;right:70px;bottom:0;width:400px">`)
}

async function projectCard(p) {
  const shot = await dataUri(`src/assets/live/${p.slug}.webp`, 'image/webp').catch(() => null)
  const study = caseStudies[p.slug]
  return ogShell(`
    <div style="position:absolute;left:72px;top:64px;width:470px;bottom:64px;display:flex;flex-direction:column">
      <div class="brand">Clovert Reaves<b>.</b></div>
      <div style="margin-top:auto">
        <div class="kicker">Case study · ${escape(study.kicker.split('·')[0].trim())}</div>
        <h1 style="font-family:'SG';font-weight:700;font-size:${p.title.length > 14 ? 66 : 84}px;line-height:.95;letter-spacing:-0.03em;margin-top:18px">${escape(p.title)}</h1>
        <p style="font-size:22px;line-height:1.45;color:#a1a1aa;margin-top:22px">${escape(p.role)} · ${escape(p.tags.slice(0, 3).join(' · '))}</p>
      </div>
    </div>
    ${shot ? `<div style="position:absolute;left:600px;top:70px;width:680px;height:490px;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 80px rgba(0,0,0,.5)">
      <img src="${shot}" style="width:100%;height:100%;object-fit:cover;object-position:left top">
    </div>` : ''}`)
}

// ---------- Render with Chrome ----------
const rendered = {}
let ogMade = false
let server, browser
try {
  server = await preview({ preview: { port: 4399, strictPort: false, open: false }, logLevel: 'silent' })
  const base = server.resolvedUrls.local[0] // e.g. http://localhost:4399/MyPortfolio/
  browser = await chromium.launch({ channel: 'chrome', headless: true })

  for (const page of pages) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', colorScheme: 'light' })
    await ctx.addInitScript(() => {
      window.__PRERENDER__ = true
    })
    const tab = await ctx.newPage()
    await tab.goto(base + page.route, { waitUntil: 'networkidle' })
    await tab.waitForTimeout(1200)
    rendered[page.route] = await tab.evaluate(() => document.getElementById('root').innerHTML)

    if (page.route === 'cv/') {
      await tab.emulateMedia({ media: 'print', colorScheme: 'light' })
      await tab.pdf({ path: `dist/${CV_FILE}`, format: 'A4', printBackground: true, preferCSSPageSize: true })
      console.log(`wrote dist/${CV_FILE}`)
    }
    await ctx.close()
    console.log(`rendered /${page.route}`)
  }

  await mkdir('dist/og', { recursive: true })
  const ogTab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const [name, html] of [['home', await homeCard()], ...(await Promise.all(projects.map(async (p) => [p.slug, await projectCard(p)])))]) {
    await ogTab.setContent(html, { waitUntil: 'load' })
    await ogTab.evaluate(() => document.fonts.ready)
    await ogTab.screenshot({ path: `dist/og/${name}.png` })
  }
  ogMade = true
  console.log('wrote dist/og/*.png')
} catch (error) {
  console.warn(`Skipped pre-rendering, CV PDF and preview images: ${error.message.split('\n')[0]}`)
} finally {
  await browser?.close()
  await new Promise((r) => (server ? server.httpServer.close(r) : r()))
}

// ---------- Write the pages ----------
function build(page) {
  const url = SITE + page.route
  let html = template
  if (page.title) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escape(page.description)}$2`)
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${escape(page.title)}$2`)
      .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${escape(page.description)}$2`)
  }
  html = html
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
  if (ogMade) {
    const img = `${SITE}og/${page.og}.png`
    html = html
      .replace('<meta name="twitter:card" content="summary" />', '<meta name="twitter:card" content="summary_large_image" />')
      .replace(
        '</head>',
        `    <meta property="og:image" content="${img}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta name="twitter:image" content="${img}" />\n  </head>`,
      )
  }
  if (rendered[page.route]) {
    html = html.replace('<div id="root"></div>', `<div id="root" data-prerendered>${rendered[page.route]}</div>`)
  }
  return html
}

for (const page of pages) {
  await mkdir(page.file.replace(/\/[^/]+$/, ''), { recursive: true })
  await writeFile(page.file, build(page))
  console.log(`wrote ${page.file}${rendered[page.route] ? ' (pre-rendered)' : ''}`)
}

// Unknown addresses show the app's own "page not found" screen.
await writeFile('dist/404.html', template.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'))

const urls = pages.map((p) => SITE + p.route)
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`)
console.log('wrote dist/404.html, dist/sitemap.xml and dist/robots.txt')

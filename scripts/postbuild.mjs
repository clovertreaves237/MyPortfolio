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

import { siteUrl } from '../site.config.mjs'
import { launchBrowser } from './launch-browser.mjs'
import { caseStudies } from '../src/data/caseStudies.js'
import { projects } from '../src/data/projects.js'

const SITE = siteUrl // e.g. https://your-site.netlify.app/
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
    description:
      'CV of Choe Clovert Nsoh (Clovert Reaves), frontend engineer: projects, experience, skills and education.',
  },
]

// ---------- Preview images ----------

const FONT_FILES = {
  display:
    'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  body: 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
}

async function dataUri(path, type) {
  const file = await readFile(path)
  return `data:${type};base64,${file.toString('base64')}`
}

const fontFaces = `
  @font-face {
    font-family: 'Display';
    src: url(${await dataUri(FONT_FILES.display, 'font/woff2')}) format('woff2');
    font-weight: 300 700;
  }
  @font-face {
    font-family: 'Body';
    src: url(${await dataUri(FONT_FILES.body, 'font/woff2')}) format('woff2');
    font-weight: 100 900;
  }
`

// Shared look for every preview card: brand colours, glows, type styles.
const ogStyles = `
  ${fontFaces}

  * { margin: 0; box-sizing: border-box; }

  body {
    position: relative;
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #080c1c;
    color: #f3f4f8;
    font-family: 'Body', sans-serif;
  }

  .glow { position: absolute; border-radius: 50%; filter: blur(110px); }
  .glow--blue { width: 700px; height: 700px; left: -200px; top: -300px; background: #3651d4; opacity: 0.45; }
  .glow--gold { width: 500px; height: 500px; right: -150px; bottom: -250px; background: #fdbe2b; opacity: 0.16; }

  .display { font-family: 'Display', sans-serif; }
  .muted { color: #a3abc2; }
  .gold { color: #fdc94f; }
  .blue { color: #8fa8ff; }

  .brand { font-family: 'Display'; font-weight: 600; font-size: 26px; letter-spacing: -0.01em; }
  .brand b { color: #fdbe2b; }

  .kicker {
    font-family: 'Display';
    font-size: 20px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #fdc94f;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    border: 1px solid rgba(16, 185, 129, 0.4);
    border-radius: 999px;
    background: rgba(16, 185, 129, 0.12);
    font-size: 19px;
  }
  .badge__dot { width: 10px; height: 10px; border-radius: 50%; background: #10b981; }

  .headline { font-family: 'Display'; font-weight: 700; letter-spacing: -0.03em; }

  /* Home card */
  .home__text { position: absolute; left: 80px; top: 72px; width: 640px; }
  .home__name { font-size: 112px; line-height: 0.92; margin-top: 34px; }
  .home__title { font-size: 32px; margin-top: 26px; }
  .home__tagline { font-size: 22px; margin-top: 22px; }
  .home__rings { position: absolute; right: 40px; top: 40px; }
  .home__portrait { position: absolute; right: 70px; bottom: 0; width: 400px; }

  /* Project card */
  .project__text {
    position: absolute;
    left: 72px;
    top: 64px;
    bottom: 64px;
    width: 470px;
    display: flex;
    flex-direction: column;
  }
  .project__bottom { margin-top: auto; }
  .project__title { line-height: 0.95; margin-top: 18px; }
  .project__meta { font-size: 22px; line-height: 1.45; margin-top: 22px; }
  .project__shot {
    position: absolute;
    left: 600px;
    top: 70px;
    width: 680px;
    height: 490px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 22px;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
  }
  .project__shot img { width: 100%; height: 100%; object-fit: cover; object-position: left top; }
`

function ogPage(body) {
  return `<!doctype html>
<html>
  <head>
    <style>${ogStyles}</style>
  </head>
  <body>
    <div class="glow glow--blue"></div>
    <div class="glow glow--gold"></div>
    ${body}
  </body>
</html>`
}

const rings = `
  <svg class="home__rings" width="460" height="460" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fdbe2b" />
        <stop offset="1" stop-color="#8fa8ff" />
      </linearGradient>
    </defs>
    <circle cx="200" cy="200" r="190" fill="none" stroke="url(#g)"
      stroke-width="1.5" stroke-dasharray="2 10" stroke-linecap="round" />
    <circle cx="200" cy="200" r="150" fill="none" stroke="url(#g)" stroke-width="1.25" opacity=".55" />
    <circle cx="200" cy="200" r="108" fill="none" stroke="url(#g)" stroke-width="1" opacity=".35" />
  </svg>
`

async function homeCard() {
  const portrait = await dataUri('src/assets/portrait.webp', 'image/webp')

  return ogPage(`
    <div class="home__text">
      <div class="badge">
        <span class="badge__dot"></span>
        Open to freelance &amp; full-time roles
      </div>

      <h1 class="headline home__name">Clovert<br />Reaves</h1>

      <p class="display muted home__title">The AI-Empowered Frontend Engineer</p>

      <p class="home__tagline">
        <span>Understand the technology.</span>
        <span class="gold">Challenge the output.</span>
        <span class="blue">Engineer the experience.</span>
      </p>
    </div>

    ${rings}

    <img class="home__portrait" src="${portrait}" />
  `)
}

async function projectCard(project) {
  const study = caseStudies[project.slug]
  const shot = await dataUri(`src/assets/live/${project.slug}.webp`, 'image/webp').catch(() => null)

  const kind = study.kicker.split('·')[0].trim()
  const titleSize = project.title.length > 14 ? 66 : 84
  const meta = [project.role, ...project.tags.slice(0, 3)].join(' · ')

  return ogPage(`
    <div class="project__text">
      <div class="brand">Clovert Reaves<b>.</b></div>

      <div class="project__bottom">
        <div class="kicker">Case study · ${escape(kind)}</div>
        <h1 class="headline project__title" style="font-size: ${titleSize}px">
          ${escape(project.title)}
        </h1>
        <p class="muted project__meta">${escape(meta)}</p>
      </div>
    </div>

    ${shot ? `<div class="project__shot"><img src="${shot}" /></div>` : ''}
  `)
}

// ---------- Render with Chrome ----------
const rendered = {}
let ogMade = false
let server, browser
try {
  server = await preview({
    preview: { port: 4399, strictPort: false, open: false },
    logLevel: 'silent',
  })
  const base = server.resolvedUrls.local[0] // e.g. http://localhost:4399/MyPortfolio/
  browser = await launchBrowser()

  for (const page of pages) {
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      reducedMotion: 'reduce',
      colorScheme: 'light',
    })
    await ctx.addInitScript(() => {
      window.__PRERENDER__ = true
    })
    const tab = await ctx.newPage()
    await tab.goto(base + page.route, { waitUntil: 'networkidle' })
    await tab.waitForTimeout(1200)
    rendered[page.route] = await tab.evaluate(() => document.getElementById('root').innerHTML)

    if (page.route === 'cv/') {
      await tab.emulateMedia({ media: 'print', colorScheme: 'light' })
      await tab.pdf({
        path: `dist/${CV_FILE}`,
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
      })
      console.log(`wrote dist/${CV_FILE}`)
    }
    await ctx.close()
    console.log(`rendered /${page.route}`)
  }

  await mkdir('dist/og', { recursive: true })
  const ogTab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const [name, html] of [
    ['home', await homeCard()],
    ...(await Promise.all(projects.map(async (p) => [p.slug, await projectCard(p)]))),
  ]) {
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
      .replace(
        /(<meta\s+name="description"\s+content=")[^"]*(")/,
        `$1${escape(page.description)}$2`,
      )
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${escape(page.title)}$2`)
      .replace(
        /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
        `$1${escape(page.description)}$2`,
      )
  }
  html = html
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
    // The "url" in the structured data (JSON-LD) always points at the home page.
    .replace(/("url":\s*")[^"]*(")/, `$1${SITE}$2`)
  if (ogMade) {
    const image = `${SITE}og/${page.og}.png`
    const imageTags = [
      `<meta property="og:image" content="${image}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta name="twitter:image" content="${image}" />`,
    ]

    html = html
      .replace(
        '<meta name="twitter:card" content="summary" />',
        '<meta name="twitter:card" content="summary_large_image" />',
      )
      .replace('</head>', `    ${imageTags.join('\n    ')}\n  </head>`)
  }
  if (rendered[page.route]) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered>${rendered[page.route]}</div>`,
    )
  }
  return html
}

for (const page of pages) {
  await mkdir(page.file.replace(/\/[^/]+$/, ''), { recursive: true })
  await writeFile(page.file, build(page))
  console.log(`wrote ${page.file}${rendered[page.route] ? ' (pre-rendered)' : ''}`)
}

// Unknown addresses show the app's own "page not found" screen.
await writeFile(
  'dist/404.html',
  template.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'),
)

const sitemapEntries = pages.map((page) => `  <url><loc>${SITE}${page.route}</loc></url>`)

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries,
  '</urlset>',
  '',
].join('\n')

const robots = ['User-agent: *', 'Allow: /', `Sitemap: ${SITE}sitemap.xml`, ''].join('\n')

await writeFile('dist/sitemap.xml', sitemap)
await writeFile('dist/robots.txt', robots)
console.log('wrote dist/404.html, dist/sitemap.xml and dist/robots.txt')

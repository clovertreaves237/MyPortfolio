// Keeps the project cards in step with the live sites.
//
// For every project with a `link` in src/data/projects.js it:
//   1. opens the site in headless Chrome (desktop size, reduced motion)
//   2. takes a screenshot and saves it as src/assets/live/<slug>.webp
//   3. reads the page title and meta description
//   4. records the date in src/generated/live-projects.json, but only when
//      the page actually LOOKS different, so tiny changes (a clock, a map
//      tile) don't count as an update.
//
// A site that is down never breaks the build: its last good data is kept.
// Usage: npm run sync          (needs Google Chrome installed)
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { appendFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { projects } from '../src/data/projects.js'

const SHOT_DIR = 'src/assets/live'
const DATA_FILE = 'src/generated/live-projects.json'
const VIEWPORT = { width: 1440, height: 900 }
const CHANGE_THRESHOLD = 3 // average difference (0–255) on a 48×30 thumbnail

const previous = JSON.parse(await readFile(DATA_FILE, 'utf8').catch(() => '{}'))
const next = { ...previous }
let changed = false

// A tiny greyscale fingerprint of the screenshot, used to spot real visual changes.
async function fingerprint(buffer) {
  const raw = await sharp(buffer).resize(48, 30, { fit: 'fill' }).greyscale().raw().toBuffer()
  return raw.toString('base64')
}

function difference(a, b) {
  if (!a || !b) return Infinity
  const x = Buffer.from(a, 'base64')
  const y = Buffer.from(b, 'base64')
  if (x.length !== y.length) return Infinity
  let sum = 0
  for (let i = 0; i < x.length; i++) sum += Math.abs(x[i] - y[i])
  return sum / x.length
}

await mkdir(SHOT_DIR, { recursive: true })
await mkdir('src/generated', { recursive: true })

const browser = await chromium.launch({ channel: 'chrome', headless: true })

for (const project of projects) {
  if (!project.link) continue
  const url = project.previewUrl || project.link
  const context = await browser.newContext({
    viewport: VIEWPORT,
    reducedMotion: 'reduce',
    colorScheme: 'light',
  })
  const page = await context.newPage()

  try {
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 45_000 })
    if (!response || !response.ok()) throw new Error(`HTTP ${response?.status()}`)
    await page.waitForTimeout(2000) // let fonts, maps and entrance animations settle

    // Hide the floating "Powered by Netlify" badge so it isn't in the screenshot.
    await page.evaluate(() => {
      for (const el of document.querySelectorAll('body *')) {
        if (
          getComputedStyle(el).position === 'fixed' &&
          /Powered by Netlify/i.test(el.textContent || '')
        )
          el.remove()
      }
      document
        .querySelectorAll(
          '#nl-badge-frame, iframe[id*="badge" i], netlify-badge, [id*="netlify-badge" i], [class*="netlify-badge" i]',
        )
        .forEach((el) => el.remove())
    })

    const meta = await page.evaluate(() => ({
      title: document.title.trim(),
      description:
        document.querySelector('meta[name="description"]')?.content?.trim() ||
        document.querySelector('meta[property="og:description"]')?.content?.trim() ||
        '',
    }))

    const png = await page.screenshot({ type: 'png' })
    const print = await fingerprint(png)
    const before = previous[project.slug]
    const diff = difference(before?.fingerprint, print)
    const looksDifferent = diff > CHANGE_THRESHOLD
    const metaDifferent = before?.title !== meta.title || before?.description !== meta.description

    if (looksDifferent) {
      await sharp(png)
        .resize({ width: 1200 })
        .webp({ quality: 80 })
        .toFile(`${SHOT_DIR}/${project.slug}.webp`)
    }

    if (looksDifferent || metaDifferent) {
      next[project.slug] = {
        url,
        title: meta.title,
        description: meta.description,
        updatedAt: looksDifferent ? new Date().toISOString().slice(0, 10) : before.updatedAt,
        fingerprint: looksDifferent ? print : before.fingerprint,
      }
      changed = true
      console.log(
        `UPDATED  ${project.slug}  (visual difference ${diff === Infinity ? 'new' : diff.toFixed(1)})`,
      )
    } else {
      console.log(`same     ${project.slug}  (visual difference ${diff.toFixed(1)})`)
    }
  } catch (error) {
    console.warn(`SKIPPED  ${project.slug}: ${error.message} (keeping the last good screenshot)`)
  } finally {
    await context.close()
  }
}

await browser.close()

if (changed) await writeFile(DATA_FILE, JSON.stringify(next, null, 2) + '\n')
console.log(changed ? 'Live project data updated.' : 'No changes on the live sites.')

// Tell GitHub Actions whether anything changed.
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`)

import { chromium } from 'playwright-core'

/**
 * Starts a headless browser for the build scripts.
 *
 * 1. Google Chrome, if it's installed (your computer, GitHub Actions).
 * 2. Otherwise Playwright's own Chromium, which the Netlify build downloads
 *    with `playwright-core install chromium` (see netlify.toml).
 */
export async function launchBrowser() {
  try {
    return await chromium.launch({ channel: 'chrome', headless: true })
  } catch (chromeError) {
    try {
      return await chromium.launch({ headless: true })
    } catch {
      throw new Error(`No browser available (${chromeError.message.split('\n')[0]})`)
    }
  }
}

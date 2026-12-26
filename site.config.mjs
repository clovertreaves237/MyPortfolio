// Where the site is hosted. Read by vite.config.js and the build scripts.
//
// Netlify (default)  ->  served at the root: https://<your-site>.netlify.app/
//                        Netlify sets URL automatically during the build.
// GitHub Pages       ->  served under the repo name. The GitHub Actions
//                        workflow sets BASE_PATH and SITE_URL.
//
// To use a custom domain, set SITE_URL in Netlify (e.g. https://clovert.dev).

const GITHUB_PAGES_ORIGIN = 'https://clovertreaves237.github.io'

/** Path the site is served under, always with leading and trailing slashes. */
export const basePath = normalizeBase(process.env.BASE_PATH || '/')

/** Public origin, without a trailing slash. */
export const siteOrigin = (process.env.SITE_URL || process.env.URL || GITHUB_PAGES_ORIGIN).replace(
  /\/+$/,
  '',
)

/** Full public URL of the home page, e.g. https://example.netlify.app/ */
export const siteUrl = `${siteOrigin}${basePath}`

function normalizeBase(path) {
  const trimmed = path.replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

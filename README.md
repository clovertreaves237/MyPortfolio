# MyPortfolio

This repo is about me walking my way into the tech ecosystem with a bigger dream.

Live site: on Netlify (see "Deploy to Netlify" below). Mirror: https://clovertreaves237.github.io/MyPortfolio/

Built with React, Vite, Tailwind CSS v4, Motion and Lucide.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # once, downloads the libraries
npm run dev      # starts a local preview at http://localhost:5173/MyPortfolio/
npm run build    # makes the final site in the dist/ folder
npm run preview  # previews the built site
```

## Edit your content

Everything you write lives in `src/data/`. You never need to touch the components to update text.

| File                      | What it holds                                                                 |
| ------------------------- | ----------------------------------------------------------------------------- |
| `src/data/profile.js`     | Name, full name, title, tagline, About paragraphs, photo, email, social links |
| `src/data/skills.js`      | Skill groups                                                                  |
| `src/data/projects.js`    | Project cards (the first one is featured)                                     |
| `src/data/caseStudies.js` | The full case study page for each project (`/work/<slug>/`)                   |
| `src/data/journey.js`     | Journey timeline: what you started and when                                   |

Your photo lives in `src/assets/portrait.webp` (the original is `src/assets/clo.png`).

### Project screenshots update themselves

Each project in `src/data/projects.js` has a `link`. `npm run sync` opens every link in headless Chrome, takes a screenshot (`src/assets/live/<slug>.webp`) and reads the page title and description (`src/generated/live-projects.json`). It only counts a change when the page actually looks different.

On GitHub this runs automatically:

- every 6 hours, redeploying only if a site changed
- on every push to `main`
- when you click **Run workflow** on the Actions tab

To add a project, add an entry with a new `slug` and `link`, then run `npm run sync`. Set `link: null` to show "Coming soon".

**Optional: instant refresh.** To update the portfolio the moment you push to the project repo (instead of waiting up to 6 hours), add this step to a workflow in that repo. It needs a fine-grained token with _Contents: read & write_ on `MyPortfolio`, saved as the secret `PORTFOLIO_TOKEN`:

```yaml
- name: Ask the portfolio to refresh (after Netlify finishes deploying)
  run: |
    sleep 120
    curl -X POST -H "Authorization: Bearer ${{ secrets.PORTFOLIO_TOKEN }}" \
      -H "Accept: application/vnd.github+json" \
      https://api.github.com/repos/clovertreaves237/MyPortfolio/dispatches \
      -d '{"event_type":"projects-updated"}'
```

### CV

`npm run build` creates `Clovert-Reaves-CV.pdf` from your data files (`profile.js`, `projects.js`, `skills.js`, `education.js`, `cv.js`), so the CV updates whenever the site does. It's also viewable at `/cv/`. Your original Word CV stays private (`*.docx` is ignored by git).

### Contact form

Messages are delivered to your email by [FormSubmit](https://formsubmit.co), with no account needed. **The first message sent through the form triggers an "Activate Form" email to choeclovert39@gmail.com: open it and click the link once.** Until then, the form shows a friendly error and points visitors to email or WhatsApp.

### Search engines and link previews

After the Vite build, `scripts/postbuild.mjs` renders every page in Chrome and saves the finished HTML, prints the CV to PDF, and draws a preview image for each page (`og/*.png`) for LinkedIn, WhatsApp and X. If Chrome is missing it skips these steps and the site still works.

## Code style

The code is formatted automatically with [Prettier](https://prettier.io) (100-character lines, Tailwind classes sorted).

```bash
npm run format        # format every file
npm run format:check  # check without changing anything
```

Long Tailwind class lists are written with the small `cn()` helper (`src/lib/cn.js`), one group per line:
layout, then box (size, spacing, border), then text, then colour, then states (hover, focus, motion).

## Deploy to Netlify (main host)

Everything Netlify needs is in `netlify.toml`, so the dashboard settings can stay empty.

1. Sign in at [app.netlify.com](https://app.netlify.com) and choose **Add new site → Import an existing project**.
2. Pick **GitHub** and select the `MyPortfolio` repository.
3. Leave **Build command** and **Publish directory** as Netlify fills them in from `netlify.toml`
   (`npx playwright-core install chromium && npm run build`, publish `dist`). Click **Deploy**.
4. Optional: **Site configuration → Change site name** (for example `clovert-reaves`), or add a custom domain
   under **Domain management**. If you use a custom domain, add an environment variable
   `SITE_URL` with that address (for example `https://clovert.dev`) so links and previews use it.

Every push to `main` redeploys automatically, including the screenshot refreshes that GitHub Actions commits.
The first build takes a few minutes longer while Netlify downloads Chromium; after that it's cached.

## Deploy to GitHub Pages (optional mirror)

The site deploys itself whenever you push to `main`.

**One-time setup:** on GitHub, open the repository, go to **Settings → Pages**, and under **Build and deployment → Source** choose **GitHub Actions**.

After that:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Open the **Actions** tab to watch it build. In about a minute the site is live at the link above.

> If you rename the repository, also change `base` in `vite.config.js` to `'/<new-name>/'`.

## Folder structure

```
.github/workflows/deploy.yml   automatic GitHub Pages deployment
public/favicon.svg             browser tab icon
scripts/optimize-images.mjs    converts images to small .webp files
scripts/sync-projects.mjs      screenshots the live project sites (npm run sync)
scripts/postbuild.mjs          writes a real page per case study, 404.html and sitemap.xml
src/
  assets/                      photo and project images
  components/                  Navbar, Hero, About, Skills, Projects, ProjectCard,
                               Journey, Contact, Footer + small helpers
  pages/                       CaseStudy and NotFound pages
  lib/                         routes (page addresses) and screenshot helpers
  data/                        your content (edit these)
  hooks/useTheme.js            light / dark mode
  App.jsx                      puts the sections together
  index.css                    colours, fonts and global styles
index.html                     page title and search engine description
vite.config.js                 build settings (base path for GitHub Pages)
```

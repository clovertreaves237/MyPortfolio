// Your projects. The FIRST project is shown as the large featured card.
//
// Screenshots update themselves: `npm run sync` (and the GitHub Actions
// schedule) opens every `link`, takes a fresh screenshot and saves it to
// src/assets/live/<slug>.webp. You only edit the words below.
//
//   slug        short id, also the case study address: /work/<slug>/
//   link        live site, opened in a new tab (null shows "Coming soon")
//   previewUrl  optional: a different page to screenshot (defaults to `link`)
//
// The full write-up for each project lives in src/data/caseStudies.js.
// This file is also read by scripts, so keep it free of imports.

export const projects = [
  {
    slug: 'devradar',
    title: 'Clovert Dev Radar',
    description:
      'My learning, engineering and publishing system: a two-year frontend curriculum of 99 topics across 8 domains, tracked with evidence and turned into videos. It includes an on-device Thumbnail Studio and works offline as an installable app.',
    role: 'Creator',
    started: '2026-11-20',
    tags: ['React 19', 'Vite', 'Tailwind 4', 'Node.js', 'PWA', 'MediaPipe'],
    link: 'https://devrader.netlify.app/',
  },
  {
    slug: 'taxica',
    title: 'Taxica',
    description:
      'A cab booking website for Mile 17, Buea and the surrounding area. Riders set their own pick-up and drop-off on a live map, then get the nearest available driver or choose one themselves.',
    role: 'Designer & developer',
    started: '2025-02-13',
    tags: ['Eleventy 3', 'JavaScript', 'Leaflet', 'OpenStreetMap', 'Netlify'],
    link: 'https://taxica.netlify.app/myprofile',
  },
  {
    slug: 'weavonix',
    title: 'Weavonix Textile',
    description:
      'A concept online store I designed and built for a household and institutional textiles brand. Shoppers filter 19 products across 11 categories and send their order through WhatsApp, and a no-code dashboard manages the catalogue.',
    role: 'Designer & developer',
    started: '2024-11-28',
    tags: ['HTML', 'CSS', 'JavaScript', 'Leaflet', 'Netlify'],
    link: 'https://weavonix.netlify.app/',
  },
]

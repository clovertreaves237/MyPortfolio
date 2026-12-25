// Skill groups. `evidence` lists the projects where each skill is used,
// taken from the "About" documents, so every skill points to real work.
// Leave `evidence` empty (or out) for skills without a project yet.
export const skills = [
  {
    group: 'Frontend foundations',
    items: [
      { name: 'HTML5', evidence: ['Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'CSS3 · responsive design', evidence: ['Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'JavaScript', evidence: ['Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'Accessibility', evidence: ['Dev Radar', 'Weavonix', 'Taxica'] },
    ],
  },
  {
    group: 'Frameworks & tooling',
    items: [
      { name: 'React 19', evidence: ['Dev Radar'] },
      { name: 'Vite', evidence: ['Dev Radar'] },
      { name: 'Tailwind CSS 4', evidence: ['Dev Radar'] },
      { name: 'Eleventy 3', evidence: ['Taxica'] },
      { name: 'Node.js scripts', evidence: ['Dev Radar'] },
    ],
  },
  {
    group: 'Web platform',
    items: [
      { name: 'Maps · Leaflet + OpenStreetMap', evidence: ['Taxica', 'Weavonix'] },
      { name: 'Offline apps · PWA', evidence: ['Dev Radar'] },
      { name: 'Browser storage', evidence: ['Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'On-device ML · MediaPipe', evidence: ['Dev Radar'] },
    ],
  },
  {
    group: 'Quality & delivery',
    items: [
      { name: 'Automated tests', evidence: ['Dev Radar'] },
      { name: 'UI audits · WCAG 2.2 AA', evidence: ['Dev Radar'] },
      { name: 'Git & GitHub', evidence: ['Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'Netlify', evidence: ['Taxica', 'Weavonix', 'Dev Radar'] },
    ],
  },
  {
    group: 'Ways of working',
    items: [
      { name: 'Scrum' },
      { name: 'Two-week build cycles', evidence: ['Dev Radar'] },
      { name: 'AI-assisted development', evidence: ['Dev Radar'] },
      { name: 'Technical writing & video', evidence: ['Dev Radar'] },
    ],
  },
]

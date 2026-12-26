// Skill groups. `evidence` lists where each skill is used (projects and roles
// from your documents and CV), so every skill points to real work.
// Leave `evidence` empty (or out) for skills without a project yet.
export const skills = [
  {
    group: 'Frontend foundations',
    items: [
      { name: 'HTML5', evidence: ['AIDIFY', 'Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'CSS3 · responsive design', evidence: ['AIDIFY', 'Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'JavaScript', evidence: ['AIDIFY', 'Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'Accessibility', evidence: ['AIDIFY', 'Dev Radar', 'Weavonix', 'Taxica'] },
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
      { name: 'Browser storage', evidence: ['AIDIFY', 'Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'Multilingual UI · English/French', evidence: ['AIDIFY'] },
      { name: 'On-device ML · MediaPipe', evidence: ['Dev Radar'] },
    ],
  },
  {
    group: 'Quality & delivery',
    items: [
      { name: 'Automated tests', evidence: ['Dev Radar'] },
      { name: 'UI audits · WCAG 2.2 AA', evidence: ['Dev Radar'] },
      { name: 'Git & GitHub', evidence: ['AIDIFY', 'Taxica', 'Weavonix', 'Dev Radar'] },
      { name: 'Netlify', evidence: ['AIDIFY', 'Taxica', 'Weavonix', 'Dev Radar'] },
    ],
  },
  {
    group: 'Ways of working',
    items: [
      { name: 'Scrum' },
      { name: 'Team projects', evidence: ['AIDIFY'] },
      { name: 'Two-week build cycles', evidence: ['Dev Radar'] },
      { name: 'AI-assisted development', evidence: ['Dev Radar'] },
      { name: 'Technical writing & video', evidence: ['Dev Radar'] },
      { name: 'Peer mentoring & debugging', evidence: ['Academic Tech Cycle'] },
    ],
  },
]

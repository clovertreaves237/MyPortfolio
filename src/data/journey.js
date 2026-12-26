// Your journey, newest first.
//   date   ISO date used for ordering (YYYY-MM-DD)
//   label  optional: what to show instead of the formatted date
//   slug   optional: links the entry to its case study
//   kind   'project' | 'internship' | 'community' | 'event'
// Details come from your CV and the project documents.
export const journey = [
  {
    date: '2026-11-20',
    kind: 'project',
    title: 'Started Clovert Dev Radar',
    role: 'Creator',
    summary:
      'Began building the system behind my learning and publishing: a two-year frontend curriculum, an evidence tracker and a thumbnail studio, all in one installable web app.',
    slug: 'devradar',
  },
  {
    date: '2026-01-01',
    label: '2026',
    kind: 'event',
    title: 'Code4Safety Hackathon',
    role: 'Participant',
    summary: 'Took part in an eight-hour hackathon.',
  },
  {
    date: '2025-07-01',
    label: '1 July – 1 September 2025',
    kind: 'internship',
    title: 'Full Stack Development Hub internship',
    role: 'Intern · Landmark Software Solution',
    summary: 'A two-month full stack development internship.',
  },
  {
    date: '2025-02-13',
    kind: 'project',
    title: 'Started Taxica',
    role: 'Designer & developer',
    summary:
      'Began a cab booking website for Mile 17, Buea, with a live map, nearest-driver matching and a Driver Portal that checks every driver before they can go online.',
    slug: 'taxica',
  },
  {
    date: '2024-11-28',
    kind: 'project',
    title: 'Founded Weavonix Textile',
    role: 'Founder & developer',
    summary:
      'Started a household and institutional textiles business in Molyko, Buea, and began building its online store, where orders are sent through WhatsApp.',
    slug: 'weavonix',
  },
  {
    date: '2024-01-01',
    label: '2024 – Present',
    kind: 'community',
    title: 'Peer mentor & community collaborator',
    role: 'Academic Tech Cycle',
    summary:
      'I help fellow students find and fix problems in their code and projects, and explain technical solutions clearly to people at every level.',
  },
]

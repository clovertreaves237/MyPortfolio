import { profile } from '../data/profile'
import Marquee from './fx/Marquee'
import { cn } from '../lib/cn'

const tools = [
  'React',
  'Vite',
  'Tailwind CSS',
  'JavaScript',
  'Accessibility',
  'Eleventy',
  'Leaflet',
  'Node.js',
  'PWA',
]

// Two slightly tilted bands moving in opposite directions: your method, then your tools.
export default function MarqueeBand() {
  return (
    <div className="overflow-hidden py-8 print:hidden">
      <div
        className={cn(
          '-mx-6 -rotate-[1.5deg] border-y border-border py-6 md:py-8',
          'bg-surface/80 backdrop-blur',
        )}
      >
        <Marquee
          items={profile.tagline.map((t) => t.replace('.', ''))}
          className={cn(
            'font-display text-3xl font-semibold',
            'tracking-tight sm:text-5xl md:text-6xl',
          )}
          speed={40}
        />
        <Marquee
          items={tools}
          reverse
          speed={55}
          className={cn(
            'mt-4',
            'font-display text-xl font-medium sm:text-2xl md:text-3xl',
            'text-muted',
          )}
        />
      </div>
    </div>
  )
}

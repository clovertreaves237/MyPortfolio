import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { caseStudies } from '../data/caseStudies'
import { caseStudyPath } from '../lib/routes'
import { screenshotFor } from '../lib/screenshots'

// Moves the soft spotlight with the cursor.
function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

// variant: 'featured' (full-width tile) | 'wide' (full-width, smaller) | 'default'
// The whole card opens the live site in a new tab (a "stretched" link).
// The case study button sits above it, so both can be clicked.
export default function ProjectCard({ project, variant = 'default', reverse = false }) {
  const { slug, title, description, role, tags, link } = project
  const featured = variant === 'featured'
  const wide = variant === 'wide' || featured
  const shot = screenshotFor(project)
  const hasCaseStudy = Boolean(caseStudies[slug])

  return (
    <article
      onPointerMove={trackPointer}
      className={`group relative isolate flex w-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl shadow-black/15 transition-[border-color,box-shadow] duration-300 focus-within:border-accent/60 hover:border-accent/50 hover:shadow-accent/15 ${
        wide ? (reverse ? 'lg:flex-row-reverse' : 'lg:flex-row') : ''
      }`}
    >
      <div aria-hidden="true" className="spotlight pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div
        className={`relative overflow-hidden border-b border-border bg-surface-2 ${
          wide ? `aspect-[16/10] lg:aspect-auto lg:min-h-[28rem] lg:w-3/5 lg:shrink-0 lg:border-b-0 ${reverse ? 'lg:border-l' : 'lg:border-r'}` : 'aspect-[16/10]'
        }`}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          decoding="async"
          width="1200"
          height="750"
          className="absolute inset-0 size-full object-cover object-left-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
        />
        {!link && (
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            <Clock className="size-3.5" aria-hidden="true" />
            Coming soon
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col gap-4 p-6 ${featured ? 'sm:p-8' : ''} ${wide ? 'lg:justify-center lg:p-8' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            {featured && <p className="mb-2 text-xs font-medium tracking-[0.18em] text-accent-text uppercase">Featured</p>}
            <h3 className={`font-semibold ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{title}</h3>
          </div>
          {link && (
            <ArrowUpRight
              className="mt-1 size-5 shrink-0 text-muted transition-all group-hover:text-accent-text motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          )}
        </div>

        <p className={`text-pretty text-muted ${featured ? 'text-base sm:text-lg' : 'text-[15px]'}`}>{description}</p>

        <p className="text-sm">
          <span className="text-muted">Role: </span>
          <span className="font-medium">{role}</span>
        </p>

        {tags?.length > 0 && (
          <ul className={`flex flex-wrap gap-2 ${wide ? '' : 'mt-auto'}`} aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-text">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          {hasCaseStudy && (
            <a
              href={caseStudyPath(slug)}
              className="relative z-10 inline-flex items-center gap-2 rounded-xl border border-border-strong bg-bg/60 px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent-text"
            >
              Read case study
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          )}
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-fg"
            >
              Visit live site
              <span className="sr-only"> for {title} (opens in a new tab)</span>
            </a>
          ) : (
            <span className="text-sm text-muted">Coming soon</span>
          )}
        </div>
      </div>
    </article>
  )
}

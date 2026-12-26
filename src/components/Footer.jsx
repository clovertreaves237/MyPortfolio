import { ArrowRight, ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { caseStudyPath, cvPagePath, homeAnchor } from '../lib/routes'
import BrandIcon from './BrandIcons'
import { cn } from '../lib/cn'

export default function Footer() {
  return (
    <footer className="border-t border-border print:hidden">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {profile.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-sm text-muted">{profile.title}</p>
            <p className="mt-1 text-sm text-muted">{profile.availability}</p>
            <a
              href={cvPagePath}
              className={cn(
                'mt-5 inline-flex items-center gap-2 text-sm font-medium',
                'text-accent-text',
              )}
            >
              View my CV
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Case studies">
            <p className="mb-3 text-sm font-medium">Case studies</p>
            <ul className="space-y-2 text-sm">
              {projects.map((p) => (
                <li key={p.slug}>
                  <a
                    href={caseStudyPath(p.slug)}
                    className="text-muted transition-colors hover:text-fg"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 text-sm font-medium">Elsewhere</p>
            <ul className="space-y-2 text-sm">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex items-center gap-2 text-muted',
                      'transition-colors hover:text-fg',
                    )}
                  >
                    <BrandIcon name={s.icon} className="size-4" />
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className={cn(
            'flex flex-col-reverse items-start justify-between',
            'gap-4 sm:flex-row sm:items-center',
            'mt-14 border-t border-border pt-6',
          )}
        >
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} {profile.name} ({profile.fullName})
          </p>
          <a
            href={homeAnchor('top')}
            className={cn(
              'group inline-flex items-center gap-2 text-sm text-muted',
              'transition-colors hover:text-fg',
            )}
          >
            Back to top
            <ArrowUp
              className={cn(
                'size-4',
                'transition-transform motion-safe:group-hover:-translate-y-0.5',
              )}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Giant wordmark, cropped at the bottom edge */}
      <div aria-hidden="true" className="relative overflow-hidden">
        <p
          className={cn(
            '-mb-[0.22em]',
            'text-center font-display text-[14.6vw] leading-[0.8]',
            'font-bold tracking-[-0.05em] whitespace-nowrap',
            'select-none',
          )}
        >
          <span
            className={cn(
              'bg-linear-to-b from-fg/90 via-fg/25',
              'to-transparent bg-clip-text text-transparent',
            )}
          >
            {profile.name}
          </span>
        </p>
      </div>
    </footer>
  )
}

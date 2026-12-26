import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../data/caseStudies'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import Reveal from '../components/Reveal'
import { caseStudyPath, homeAnchor } from '../lib/routes'
import { hostOf, screenshotFor } from '../lib/screenshots'
import NotFound from './NotFound'
import { cn } from '../lib/cn'

function Blocks({ section }) {
  return (
    <div className="space-y-6">
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="text-lg leading-relaxed text-pretty text-muted">
          {p}
        </p>
      ))}

      {section.cards && (
        <ul className="grid gap-4 sm:grid-cols-2">
          {section.cards.map((c) => (
            <li key={c.title} className="rounded-2xl border border-border bg-surface/60 p-5">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      )}

      {section.steps && (
        <ol className="space-y-4">
          {section.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span
                className={cn(
                  'grid place-items-center',
                  'size-9 shrink-0 rounded-full border border-accent/40',
                  'font-display text-sm font-semibold',
                  'bg-accent/10 text-accent-text',
                )}
              >
                {i + 1}
              </span>
              <div className="pt-1">
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-pretty text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {section.table && (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[32rem] text-left text-[15px]">
            <thead className="bg-surface-2 text-sm">
              <tr>
                {section.table.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-4 py-3 align-top font-medium">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="px-4 py-3 align-top text-muted">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.note && (
        <aside className="rounded-2xl border-l-2 border-accent bg-accent/5 p-5">
          <h3 className="font-semibold">{section.note.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted">
            {section.note.text}
          </p>
        </aside>
      )}

      {section.list && (
        <ul className="space-y-3">
          {section.list.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
              />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function CaseStudy({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const study = caseStudies[slug]

  useEffect(() => {
    if (!project || !study) return
    document.title = `${project.title}: case study | ${profile.name}`
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', study.seoDescription)
  }, [project, study])

  if (!project || !study) return <NotFound />

  const shot = screenshotFor(project)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <a
          href={homeAnchor('projects')}
          className={cn(
            'group inline-flex items-center gap-2 text-sm text-muted',
            'transition-colors hover:text-fg',
          )}
        >
          <ArrowLeft
            className={cn(
              'size-4',
              'transition-transform motion-safe:group-hover:-translate-x-0.5',
            )}
            aria-hidden="true"
          />
          All projects
        </a>

        {/* Header */}
        <header className="mt-10 max-w-3xl">
          <p
            className={cn(
              'mb-4',
              'font-display text-sm font-medium tracking-[0.2em] uppercase',
              'text-accent-text',
            )}
          >
            {study.kicker}
          </p>
          <h1 className="text-[clamp(2.5rem,7vw,4.75rem)] leading-[0.95] font-bold text-balance">
            {project.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-pretty text-muted">{study.summary}</p>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3.5',
                'font-medium',
                'bg-accent-strong text-on-accent shadow-lg shadow-accent/25',
                'transition-all hover:shadow-xl',
                'hover:shadow-accent/35 motion-safe:hover:-translate-y-0.5',
              )}
            >
              Visit live site
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </header>

        <dl
          className={cn(
            'grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4',
            'mt-12 rounded-2xl border border-border bg-border',
          )}
        >
          {study.facts.map((f) => (
            <div key={f.label} className="bg-bg p-5">
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="mt-1 font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        {/* Screenshot in a simple browser frame */}
        <Reveal className="mt-12">
          <figure
            className={cn(
              'overflow-hidden rounded-3xl border border-border',
              'bg-surface shadow-2xl shadow-black/20',
            )}
          >
            <div
              className={cn(
                'flex items-center justify-center',
                'border-b border-border bg-surface-2 px-4 py-2.5',
              )}
            >
              <span className="truncate rounded-md bg-bg px-3 py-1 text-xs text-muted">
                {hostOf(project.link) || project.title}
              </span>
            </div>
            <img
              src={shot.src}
              alt={shot.alt}
              width="1200"
              height="750"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </figure>
        </Reveal>

        {/* Numbers */}
        <Reveal className="mt-12">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {study.stats.map((s) => (
              <li key={s.label} className="rounded-2xl border border-border bg-surface/60 p-5">
                <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Body with an "On this page" index */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28">
              <p className="mb-3 text-sm font-medium">On this page</p>
              <ul className="space-y-2 border-l border-border text-sm">
                {study.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className={cn(
                        '-ml-px block border-l border-transparent pl-4 text-muted',
                        'transition-colors hover:border-accent hover:text-fg',
                      )}
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#stack"
                    className={cn(
                      '-ml-px block border-l border-transparent pl-4 text-muted',
                      'transition-colors hover:border-accent hover:text-fg',
                    )}
                  >
                    Tech stack
                  </a>
                </li>
              </ul>
            </div>
          </nav>

          <div className="max-w-3xl min-w-0 space-y-16">
            {study.sections.map((section) => (
              <Reveal key={section.id}>
                <section id={section.id} aria-labelledby={`${section.id}-title`}>
                  <h2
                    id={`${section.id}-title`}
                    className="mb-6 text-2xl font-semibold sm:text-3xl"
                  >
                    {section.heading}
                  </h2>
                  <Blocks section={section} />
                </section>
              </Reveal>
            ))}

            <Reveal>
              <section id="stack" aria-labelledby="stack-title">
                <h2 id="stack-title" className="mb-6 text-2xl font-semibold sm:text-3xl">
                  Tech stack
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <li
                      key={t}
                      className={cn(
                        'rounded-full px-3.5 py-1.5 text-sm font-medium',
                        'bg-accent/10 text-accent-text',
                      )}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          </div>
        </div>

        {/* Next project */}
        {next && next.slug !== slug && (
          <Reveal className="mt-24">
            <a
              href={caseStudyPath(next.slug)}
              className={cn(
                'group flex flex-col justify-between gap-6 sm:flex-row sm:items-center',
                'rounded-3xl border border-border bg-surface/60 p-8 md:p-10',
                'transition-all hover:border-accent/50',
              )}
            >
              <div>
                <p className="text-sm text-muted">Next case study</p>
                <p
                  className={cn(
                    'mt-2',
                    'font-display text-3xl font-semibold tracking-tight sm:text-4xl',
                  )}
                >
                  {next.title}
                </p>
              </div>
              <span
                className={cn(
                  'grid place-items-center',
                  'size-14 shrink-0 rounded-full border border-border-strong',
                  'transition-all group-hover:border-accent',
                  'group-hover:bg-accent-strong group-hover:text-on-accent',
                )}
              >
                <ArrowRight
                  className={cn(
                    'size-5',
                    'transition-transform motion-safe:group-hover:translate-x-0.5',
                  )}
                  aria-hidden="true"
                />
              </span>
            </a>
          </Reveal>
        )}
      </div>
    </article>
  )
}

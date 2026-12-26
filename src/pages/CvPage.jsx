import { useEffect } from 'react'
import { Download, Printer } from 'lucide-react'
import { cv } from '../data/cv'
import { education, training } from '../data/education'
import { profile, site } from '../data/profile'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { cvDownload, formatDate } from '../lib/routes'
import { cn } from '../lib/cn'

// A CV should be brief: show only the first sentence of each project description.
const firstSentence = (text) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text

const hostPath = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

function Heading({ children }) {
  return (
    <h2
      className={cn(
        'mb-3 border-b border-zinc-300 pb-1',
        'text-[11px] font-semibold tracking-[0.18em] text-[#2b3f99] uppercase',
      )}
    >
      {children}
    </h2>
  )
}

// The CV sheet uses fixed light colours so it looks the same on screen, in print and as a PDF.
export default function CvPage() {
  useEffect(() => {
    document.title = `CV: ${profile.fullName} (${profile.name})`
  }, [])

  const isPdf = cvDownload.endsWith('.pdf')

  return (
    <div className="pt-28 pb-24 print:p-0">
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-3',
          'mx-auto mb-6 max-w-[210mm] px-6 print:hidden',
        )}
      >
        <p className="text-sm text-muted">This CV is built from the same details as the website.</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className={cn(
              'inline-flex items-center gap-2',
              'rounded-xl border border-border px-4 py-2.5',
              'text-sm font-medium transition-colors hover:border-accent/60',
            )}
          >
            <Printer className="size-4" aria-hidden="true" />
            Print
          </button>
          {isPdf && (
            <a
              href={cvDownload}
              download="Clovert-Reaves-CV.pdf"
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-4 py-2.5',
                'bg-accent-strong text-sm font-medium text-on-accent',
              )}
            >
              <Download className="size-4" aria-hidden="true" />
              Download PDF
            </a>
          )}
        </div>
      </div>

      <article
        id="cv-sheet"
        className={cn(
          'mx-auto max-w-[210mm] px-[13mm] py-[11mm] ring-1 ring-black/5',
          'text-[12px] leading-[1.45]',
          'bg-white text-zinc-800 shadow-2xl shadow-black/30',
          'print:max-w-none print:px-0 print:py-0 print:shadow-none print:ring-0',
        )}
      >
        {/* Header */}
        <header
          className={cn(
            'flex flex-col justify-between gap-4 sm:flex-row sm:items-end',
            'border-b-2 border-[#fdbe2b] pb-5',
          )}
        >
          <div>
            <h1
              className={cn(
                'font-display text-[30px] leading-none font-bold tracking-tight',
                'text-zinc-950',
              )}
            >
              {profile.fullName}
            </h1>
            <p className="mt-2 font-display text-[15px] font-medium text-zinc-600">
              {cv.headline} · known as <span className="text-[#2b3f99]">{profile.name}</span>
            </p>
            <p
              className={cn(
                'mt-3 inline-block rounded-md px-2.5 py-1',
                'bg-[#fff6dd] text-[11.5px] font-medium text-[#6b4700]',
              )}
            >
              {profile.availability}
            </p>
            <p className="mt-2 text-[11.5px] text-zinc-600">
              Languages: {profile.languages.join(', ')}
            </p>
          </div>
          <ul className="space-y-0.5 text-[11.5px] text-zinc-600 sm:text-right">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>WhatsApp {profile.whatsapp.display}</li>
            {profile.socials.map((x) => (
              <li key={x.label}>
                <a href={x.href}>{hostPath(x.href)}</a>
              </li>
            ))}
            <li>
              <a href={site.url}>{hostPath(site.url)}</a>
            </li>
          </ul>
        </header>

        <div
          className={cn(
            'mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-[1fr_215px]',
            'print:grid-cols-[1fr_215px]',
          )}
        >
          {/* Main column */}
          <div className="space-y-4">
            <section>
              <Heading>Profile</Heading>
              <p className="text-pretty">{cv.summary}</p>
            </section>

            <section>
              <Heading>Projects</Heading>
              <ul className="space-y-3">
                {projects.map((p) => (
                  <li key={p.slug} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="font-semibold text-zinc-950">
                        {p.title} <span className="font-normal text-zinc-500">· {p.role}</span>
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {p.period ??
                          `Since ${formatDate(p.started, { month: 'short', year: 'numeric' })}`}
                      </p>
                    </div>
                    <p className="mt-0.5 text-pretty">{firstSentence(p.description)}</p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">
                      {p.tags.join(' · ')} ·{' '}
                      <a href={p.link} className="text-[#2b3f99]">
                        {hostPath(p.link).split('/')[0]}
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>Experience</Heading>
              <ul className="space-y-3">
                {cv.experience.map((x) => (
                  <li key={x.role + x.org} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="font-semibold text-zinc-950">
                        {x.role} <span className="font-normal text-zinc-500">· {x.org}</span>
                      </p>
                      <p className="text-[11px] text-zinc-500">{x.period}</p>
                    </div>
                    {x.points.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-[#e0a100]">
                        {x.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Side column */}
          <aside className="space-y-4">
            <section>
              <Heading>Skills</Heading>
              <div className="space-y-2">
                {skills.map((g) => (
                  <div key={g.group} className="break-inside-avoid">
                    <p className="text-[11px] font-semibold text-zinc-950">{g.group}</p>
                    <p className="text-[11.5px] text-zinc-600">
                      {g.items.map((s) => s.name).join(', ')}
                    </p>
                  </div>
                ))}
                <div>
                  <p className="text-[11px] font-semibold text-zinc-950">Soft skills</p>
                  <p className="text-[11.5px] text-zinc-600">{cv.softSkills.join(', ')}</p>
                </div>
              </div>
            </section>

            <section>
              <Heading>Education</Heading>
              <ul className="space-y-2.5">
                {education.map((e) => (
                  <li key={e.title} className="break-inside-avoid">
                    <p className="text-[11.5px] font-semibold text-zinc-950">{e.title}</p>
                    <p className="text-[11px] text-zinc-600">{e.school}</p>
                    <p className="text-[11px] text-[#2b3f99]">{e.period}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>Training & events</Heading>
              <ul className="space-y-2">
                {training
                  .filter((t) => !t.internship)
                  .map((t) => (
                    <li key={t.title + t.org} className="break-inside-avoid">
                      <p className="text-[11.5px] font-semibold text-zinc-950">{t.title}</p>
                      <p className="text-[11px] text-zinc-600">
                        {t.org} · {t.period}
                      </p>
                    </li>
                  ))}
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </div>
  )
}

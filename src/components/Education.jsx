import { GraduationCap, Award } from 'lucide-react'
import { education, training } from '../data/education'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { cn } from '../lib/cn'

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="education-title"
          eyebrow="Education"
          title={
            <>
              Education &amp; <em>training</em>
            </>
          }
        />

        <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
          <Reveal className="h-full">
            <div
              className={cn(
                'h-full rounded-2xl border border-border p-6 sm:p-8',
                'bg-surface/60 backdrop-blur',
              )}
            >
              <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold">
                <GraduationCap className="size-5 text-accent-text" aria-hidden="true" />
                Education
              </h3>
              <ol className="space-y-6">
                {education.map((e) => (
                  <li key={e.title} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-x-6">
                    <div>
                      <p className="font-semibold">{e.title}</p>
                      <p className="text-sm text-muted">{e.school}</p>
                      {e.detail && (
                        <p className="mt-2 text-sm text-pretty text-muted">{e.detail}</p>
                      )}
                    </div>
                    <p className="font-display text-sm text-accent-text sm:text-right">
                      {e.period}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div
              className={cn(
                'h-full rounded-2xl border border-border p-6 sm:p-8',
                'bg-surface/60 backdrop-blur',
              )}
            >
              <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold">
                <Award className="size-5 text-accent-2" aria-hidden="true" />
                Training & events
              </h3>
              <ul className="divide-y divide-border">
                {training.map((t) => (
                  <li key={t.title + t.org} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-medium">{t.title}</p>
                    <p className="text-sm text-muted">{t.org}</p>
                    <p className="mt-1 text-xs text-muted">{t.period}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

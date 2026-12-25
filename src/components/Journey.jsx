import { ArrowRight } from 'lucide-react'
import { journey } from '../data/journey'
import { caseStudyPath, formatDate } from '../lib/routes'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="journey-title" index="04" eyebrow="Journey" title="Building my own work">
          I work independently. The projects I start and run are my job.
        </SectionHeading>

        <div className="relative max-w-3xl">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-linear-to-b from-accent via-border to-transparent" />
          <ol>
          {journey.map((item, i) => (
            <Reveal as="li" key={item.date} delay={i * 0.08} className="relative pb-12 pl-10 last:pb-0 sm:pl-12">
              <span aria-hidden="true" className="absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-accent bg-bg" />
              <p className="font-display text-sm tracking-wide text-accent-text">
                <time dateTime={item.date}>{formatDate(item.date)}</time>
              </p>
              <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.role}</p>
              <p className="mt-4 max-w-2xl text-pretty text-muted">{item.summary}</p>
              {item.slug && (
                <a
                  href={caseStudyPath(item.slug)}
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text"
                >
                  Read the case study
                  <ArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              )}
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

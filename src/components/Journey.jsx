import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { journey } from '../data/journey'
import { caseStudyPath, formatDate, isPrerendering } from '../lib/routes'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { cn } from '../lib/cn'

const KIND_LABEL = {
  project: 'Project',
  internship: 'Internship',
  community: 'Community',
  event: 'Event',
}

// The timeline line fills with colour as you scroll down it.
function ProgressLine({ target }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start 0.75', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return (
    <>
      <div aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-border" />
      <motion.div
        aria-hidden="true"
        style={isPrerendering ? undefined : { scaleY }}
        className={cn(
          'absolute top-2 bottom-2 left-[5px] w-px origin-top',
          'bg-linear-to-b from-accent to-accent-2',
        )}
      />
    </>
  )
}

export default function Journey() {
  const listRef = useRef(null)
  return (
    <section id="journey" aria-labelledby="journey-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="journey-title"
          eyebrow="Journey"
          title={
            <>
              Building my <em>own work</em>
            </>
          }
        >
          I work independently: the projects I start and run are my job. Along the way I&apos;ve
          added an internship, a hackathon and peer mentoring.
        </SectionHeading>

        <div ref={listRef} className="relative max-w-3xl">
          <ProgressLine target={listRef} />
          <ol>
            {journey.map((item, i) => (
              <Reveal
                as="li"
                key={`${item.date}-${item.title}`}
                delay={(i % 3) * 0.06}
                className="relative pb-12 pl-10 last:pb-0 sm:pl-12"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-1.5 left-0 size-[11px] rounded-full border-2 bg-bg',
                    item.kind === 'project' ? 'border-accent' : 'border-accent-2',
                  )}
                />
                <p
                  className={cn(
                    'flex flex-wrap items-center gap-x-3 gap-y-1',
                    'font-display text-sm tracking-wide',
                  )}
                >
                  <time dateTime={item.date} className="text-accent-text">
                    {item.label || formatDate(item.date)}
                  </time>
                  <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                    {KIND_LABEL[item.kind]}
                  </span>
                </p>
                <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.role}</p>
                <p className="mt-4 max-w-2xl text-pretty text-muted">{item.summary}</p>
                {item.slug && (
                  <a
                    href={caseStudyPath(item.slug)}
                    className={cn(
                      'group mt-4 inline-flex items-center gap-1.5',
                      'text-sm font-medium text-accent-text',
                    )}
                  >
                    Read the case study
                    <ArrowRight
                      className={cn(
                        'size-4',
                        'transition-transform motion-safe:group-hover:translate-x-0.5',
                      )}
                      aria-hidden="true"
                    />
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

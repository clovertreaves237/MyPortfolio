import { profile } from '../data/profile'
import CountUp from './fx/CountUp'
import ScrollWords from './fx/ScrollWords'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { cn } from '../lib/cn'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="about-title"
          eyebrow="About"
          title={
            <>
              A little about <em>me</em>
            </>
          }
        />

        {/* The principle, lit word by word as you scroll */}
        <ScrollWords
          text={profile.statement}
          className={cn(
            'max-w-5xl',
            'font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.08]',
            'font-semibold tracking-tight text-balance',
          )}
        />

        {/* Numbers */}
        <ul
          className={cn(
            'grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4',
            'mt-16 rounded-3xl border border-border bg-border md:mt-20',
          )}
        >
          {profile.highlights.map((h) => (
            <li key={h.label} className="bg-bg p-6 sm:p-8">
              <p className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">
                {h.plain ? h.value : <CountUp value={h.value} />}
              </p>
              <p className="mt-3 text-sm text-pretty text-muted">{h.label}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-[1fr_2fr] md:gap-16">
          <Reveal>
            <dl className="space-y-5 border-l border-border pl-5 text-sm">
              <div>
                <dt className="text-muted">Full name</dt>
                <dd className="mt-1 font-medium">{profile.fullName}</dd>
              </div>
              <div>
                <dt className="text-muted">Known as</dt>
                <dd className="mt-1 font-medium">{profile.name}</dd>
              </div>
              <div>
                <dt className="text-muted">Focus</dt>
                <dd className="mt-1 font-medium">Frontend engineering</dd>
              </div>
              <div>
                <dt className="text-muted">Studying</dt>
                <dd className="mt-1 font-medium">B.Tech Software Engineering, LMUI (2027)</dd>
              </div>
              <div>
                <dt className="text-muted">Based in</dt>
                <dd className="mt-1 font-medium">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-muted">Languages</dt>
                <dd className="mt-1 font-medium">{profile.languages.join(', ')}</dd>
              </div>
            </dl>
          </Reveal>
          <div className="max-w-3xl space-y-6">
            {profile.about.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p
                  className={
                    i === 0
                      ? 'text-xl leading-relaxed text-pretty sm:text-2xl'
                      : 'text-lg leading-relaxed text-pretty text-muted'
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

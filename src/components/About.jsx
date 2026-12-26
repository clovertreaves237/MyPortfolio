import { profile } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="about-title" index="01" eyebrow="About" title="A little about me" />
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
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
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? 'text-xl leading-relaxed text-pretty sm:text-2xl' : 'text-lg leading-relaxed text-pretty text-muted'}>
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

import { skills } from '../data/skills'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// 6-column grid on large screens: rows of 3 cards, then a final row of 2 wider cards.
function spanFor(index, total) {
  const lastRowOfTwo = total % 3 === 2 && index >= total - 2
  const lg = lastRowOfTwo ? 'lg:col-span-3' : 'lg:col-span-2'
  const sm = total % 2 === 1 && index === total - 1 ? 'sm:col-span-2' : ''
  return `${sm} ${lg}`
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="skills-title" index="02" eyebrow="Skills" title="What I work with">
          Each skill is listed with the projects where I&apos;ve used it.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={(i % 3) * 0.08} className={`h-full ${spanFor(i, skills.length)}`}>
              <div className="h-full rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur transition-colors hover:border-accent/40">
                <h3 className="mb-4 text-lg font-semibold">{group.group}</h3>
                <ul className="divide-y divide-border">
                  {group.items.map((skill) => (
                    <li key={skill.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5">
                      <span className="font-medium">{skill.name}</span>
                      {skill.evidence?.length > 0 && (
                        <span className="text-xs text-muted">
                          <span className="sr-only">Used in: </span>
                          {skill.evidence.join(' · ')}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

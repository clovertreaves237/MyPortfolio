import { Code2, Globe, Layers, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { skills } from '../data/skills'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { cn } from '../lib/cn'

const ICONS = {
  'Frontend foundations': Code2,
  'Frameworks & tooling': Layers,
  'Web platform': Globe,
  'Quality & delivery': ShieldCheck,
  'Ways of working': Users,
}
function GroupIcon({ name }) {
  const Icon = ICONS[name] || Sparkles
  return <Icon className="size-[18px]" aria-hidden="true" />
}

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
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title={
            <>
              What I <em>work with</em>
            </>
          }
        >
          Each skill is listed with the projects where I&apos;ve used it.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skills.map((group, i) => (
            <Reveal
              key={group.group}
              delay={(i % 3) * 0.08}
              className={`h-full ${spanFor(i, skills.length)}`}
            >
              <div
                className={cn(
                  'group h-full rounded-2xl border border-border p-6',
                  'bg-surface/70 shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]',
                  'backdrop-blur',
                  'transition-colors hover:border-accent/40',
                )}
              >
                <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold">
                  <span
                    className={cn(
                      'grid place-items-center',
                      'size-9 rounded-xl ring-1 ring-accent/20',
                      'bg-accent/12 text-accent-text',
                      'transition-colors group-hover:bg-accent/20',
                    )}
                  >
                    <GroupIcon name={group.group} />
                  </span>
                  {group.group}
                </h3>
                <ul className="divide-y divide-border">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className={cn(
                        'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1',
                        'py-2.5',
                      )}
                    >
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

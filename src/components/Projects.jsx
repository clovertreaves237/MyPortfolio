import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Large screens: full-width cards that stick and stack as you scroll,
// screenshots alternating sides. Small screens: a simple list.
export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title={
            <>
              Selected <em>work</em>
            </>
          }
        >
          Products I&apos;ve designed, built and put online. Open a case study to see how each one
          works.
        </SectionHeading>

        <ul className="flex flex-col gap-6 lg:gap-[12vh]">
          {projects.map((project, i) => (
            <Reveal
              as="li"
              key={project.slug}
              className="flex lg:sticky"
              style={{ top: `calc(6.5rem + ${i * 1.5}rem)` }}
            >
              <ProjectCard
                project={project}
                variant={i === 0 ? 'featured' : 'wide'}
                reverse={i % 2 === 1}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

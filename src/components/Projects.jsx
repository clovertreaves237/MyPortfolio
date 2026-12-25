import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Bento layout: the first project is a full-width featured card,
// the rest sit in pairs below it. A leftover single card spans the full width.
function layoutFor(index, total) {
  if (index === 0) return { variant: 'featured', className: 'sm:col-span-2' }
  const leftoverSingle = (total - 1) % 2 === 1 && index === total - 1
  return leftoverSingle ? { variant: 'wide', className: 'sm:col-span-2' } : { variant: 'default', className: '' }
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="projects-title" index="03" eyebrow="Projects" title="Selected work">
          Products I&apos;ve designed, built and put online. Open a case study to see how each one works.
        </SectionHeading>

        <ul className="grid gap-5 sm:grid-cols-2">
          {projects.map((project, i) => {
            const { variant, className } = layoutFor(i, projects.length)
            return (
              <Reveal as="li" key={project.slug || project.title} delay={(i % 2) * 0.08} className={`flex ${className}`}>
                <ProjectCard project={project} variant={variant} />
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

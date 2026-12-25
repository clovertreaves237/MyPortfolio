import Reveal from './Reveal'

export default function SectionHeading({ id, index, eyebrow, title, children }) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className="mb-4 flex items-center gap-3 font-display text-sm font-medium tracking-[0.2em] text-accent-text uppercase">
        {index && <span className="text-muted">{index}</span>}
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-semibold text-balance sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-pretty text-muted">{children}</p>}
    </Reveal>
  )
}

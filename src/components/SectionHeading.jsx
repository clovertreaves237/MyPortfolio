import MaskText from './fx/MaskText'
import Reveal from './Reveal'
import { cn } from '../lib/cn'

export default function SectionHeading({ id, eyebrow, title, children }) {
  return (
    <div className="mb-12 max-w-3xl md:mb-16">
      <Reveal>
        <p
          className={cn(
            'mb-5 flex items-center gap-3',
            'font-display text-sm font-medium tracking-[0.2em] uppercase',
            'text-accent-text',
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </p>
      </Reveal>
      <h2
        id={id}
        className={cn(
          'text-4xl leading-[1.02] font-semibold',
          'text-balance sm:text-5xl md:text-6xl',
        )}
      >
        <MaskText>{title}</MaskText>
      </h2>
      {children && (
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{children}</p>
        </Reveal>
      )}
    </div>
  )
}

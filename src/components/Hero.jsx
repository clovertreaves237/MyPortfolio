import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'

import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { cn } from '../lib/cn'
import { cvDownload } from '../lib/routes'
import BrandIcon from './BrandIcons'
import Magnetic from './fx/Magnetic'

const EASE = [0.22, 1, 0.36, 1]

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
})

const button = {
  base: cn(
    'inline-flex w-full items-center justify-center gap-2',
    'rounded-full px-7 py-4 font-medium',
  ),
  primary: cn(
    'bg-accent-strong text-on-accent',
    'shadow-lg shadow-accent/25 transition-shadow',
    'hover:shadow-xl hover:shadow-accent/40',
  ),
  secondary: cn(
    'border border-border-strong bg-surface/50 backdrop-blur',
    'transition-colors hover:border-accent/60',
  ),
}

const TAGLINE_COLORS = ['text-fg', 'text-accent-text', 'text-accent-2']

// Three rings behind the portrait: Understand, Challenge, Engineer.
function Rings() {
  const ring = { cx: 200, cy: 200, fill: 'none', stroke: 'url(#ring-a)' }

  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="ring-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
        <radialGradient id="ring-fill" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="0.7" stopColor="var(--accent)" stopOpacity="0.06" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="196" fill="url(#ring-fill)" />

      <g
        className="origin-center motion-safe:animate-spin-slow"
        style={{ transformBox: 'fill-box' }}
      >
        <circle
          {...ring}
          r="190"
          strokeWidth="1.5"
          strokeDasharray="2 10"
          strokeLinecap="round"
          opacity="0.9"
        />
      </g>
      <circle {...ring} r="150" strokeWidth="1.25" opacity="0.55" />
      <circle {...ring} r="108" strokeWidth="1" opacity="0.35" />
    </svg>
  )
}

// Each letter slides up into place. Screen readers get the plain name.
function AnimatedName({ name }) {
  const words = name.split(' ')

  return (
    <h1
      id="hero-title"
      className={cn(
        'text-[clamp(3.5rem,11vw,8rem)] leading-[0.9]',
        'font-bold tracking-[-0.035em]',
      )}
    >
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={word} className="block overflow-hidden pb-[0.06em]">
            {[...word].map((letter, letterIndex) => (
              <motion.span
                key={letterIndex}
                className={cn('inline-block', wordIndex === 1 && 'text-outline')}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.12 + wordIndex * 0.14 + letterIndex * 0.035,
                  ease: EASE,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  )
}

function AvailabilityBadge({ children }) {
  return (
    <motion.a
      {...fadeUp(0)}
      href="#contact"
      className={cn(
        'group mb-6 inline-flex items-center gap-2.5',
        'rounded-full border border-emerald-500/30 py-1 pr-3 pl-2.5',
        'bg-emerald-500/10',
        'text-sm text-fg backdrop-blur',
        'transition-colors hover:border-emerald-500/60',
      )}
    >
      <span className="relative flex size-2" aria-hidden="true">
        <span
          className={cn(
            'absolute inline-flex size-full rounded-full',
            'bg-emerald-500 opacity-60 motion-safe:animate-ping',
          )}
        />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      {children}
    </motion.a>
  )
}

function ProjectCountChip() {
  return (
    <a
      href="#projects"
      className={cn(
        'group absolute bottom-[12%] hidden items-center gap-2 sm:inline-flex',
        '-left-2 md:-left-6',
        'rounded-2xl border border-border bg-bg/70 px-4 py-3',
        'text-sm shadow-xl backdrop-blur-xl',
        'transition-colors hover:border-accent/50',
      )}
    >
      <span className="font-display text-2xl leading-none font-semibold">{projects.length}</span>
      <span className="leading-tight text-muted">
        live
        <br />
        projects
      </span>
      <ArrowRight
        aria-hidden="true"
        className={cn(
          'size-4 text-muted',
          'transition-transform group-hover:text-fg',
          'motion-safe:group-hover:translate-x-0.5',
        )}
      />
    </a>
  )
}

function ScrollCue() {
  return (
    <a
      href="#about"
      aria-label="Scroll to About"
      className={cn(
        'group absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:flex',
        'flex-col items-center gap-3',
        'text-xs tracking-[0.25em] text-muted uppercase',
        'transition-colors hover:text-fg',
      )}
    >
      Scroll
      <span className="relative block h-12 w-px overflow-hidden bg-border">
        <span
          className={cn(
            'absolute inset-x-0 top-0 h-1/2 bg-accent',
            'motion-safe:animate-[scroll-cue_1.8s_ease-in-out_infinite]',
          )}
        />
      </span>
    </a>
  )
}

export default function Hero() {
  const { name, title, tagline, intro, photo, socials, availability } = profile
  const isPdf = cvDownload.endsWith('.pdf')

  return (
    <section
      aria-labelledby="hero-title"
      className={cn(
        'relative flex items-center overflow-hidden',
        'min-h-[100svh] pt-28 pb-16 md:pt-32',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-35"
      />

      <div
        className={cn(
          'grid items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-12',
          'mx-auto w-full max-w-6xl px-6',
        )}
      >
        {/* Text */}
        <div className="order-2 md:order-1">
          <AvailabilityBadge>{availability}</AvailabilityBadge>

          <AnimatedName name={name} />

          <motion.p
            {...fadeUp(0.14)}
            className={cn(
              'mt-6',
              'font-display text-xl font-medium tracking-tight sm:text-2xl',
              'text-muted',
            )}
          >
            {title}
          </motion.p>

          <motion.p {...fadeUp(0.18)} className="mt-3 max-w-xl text-lg text-pretty">
            {tagline.map((part, i) => (
              <span key={part} className={TAGLINE_COLORS[i]}>
                {part}{' '}
              </span>
            ))}
          </motion.p>

          <motion.p {...fadeUp(0.22)} className="mt-4 max-w-xl text-pretty text-muted">
            {intro}
          </motion.p>

          <motion.div {...fadeUp(0.26)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <a href="#projects" className={cn('group', button.base, button.primary)}>
                View my work
                <ArrowDown
                  aria-hidden="true"
                  className={cn(
                    'size-4',
                    'transition-transform motion-safe:group-hover:translate-y-0.5',
                  )}
                />
              </a>
            </Magnetic>

            <Magnetic className="w-full sm:w-auto">
              <a
                href={cvDownload}
                download={isPdf ? 'Clovert-Reaves-CV.pdf' : undefined}
                className={cn(button.base, button.secondary)}
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul
            {...fadeUp(0.32)}
            aria-label="Social profiles"
            className="mt-8 flex items-center gap-2"
          >
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  className={cn(
                    'grid size-10 place-items-center rounded-lg text-muted',
                    'transition-colors hover:bg-surface-2 hover:text-fg',
                  )}
                >
                  <BrandIcon name={social.icon} className="size-[18px]" />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: EASE }}
          className={cn(
            'relative order-1 md:order-2',
            'mx-auto w-64 sm:w-72 md:w-full md:max-w-md',
          )}
        >
          <div className="relative aspect-[4/5]">
            <div className="absolute inset-x-0 top-[4%] aspect-square">
              <Rings />
            </div>
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              fetchPriority="high"
              decoding="async"
              className={cn(
                'absolute inset-x-0 bottom-0 mx-auto w-[86%]',
                'dark:drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]',
              )}
            />
          </div>

          <ProjectCountChip />
        </motion.div>
      </div>

      <ScrollCue />
    </section>
  )
}

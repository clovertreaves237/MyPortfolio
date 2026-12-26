import { cn } from '../../lib/cn'
// An endless, slowly moving band of words. Decorative only (hidden from screen readers),
// paused on hover and still when the visitor prefers reduced motion.
function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-[0.55em] shrink-0 text-accent" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
      />
    </svg>
  )
}

export default function Marquee({ items, className = '', reverse = false, speed = 45 }) {
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap">
          {item}
          <Star />
        </span>
      ))}
    </div>
  )
  return (
    <div
      aria-hidden="true"
      className={cn(
        'group relative flex overflow-hidden select-none',
        // Fade the band out at both edges.
        '[mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]',
        className,
      )}
    >
      <div
        className={cn(
          'flex w-max',
          'group-hover:[animation-play-state:paused]',
          'motion-safe:animate-[marquee_var(--speed)_linear_infinite]',
        )}
        style={{ '--speed': `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {row}
        {row}
      </div>
    </div>
  )
}

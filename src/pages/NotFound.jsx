import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { profile } from '../data/profile'
import { homeAnchor } from '../lib/routes'
import { cn } from '../lib/cn'

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found | ${profile.name}`
  }, [])

  return (
    <section aria-labelledby="nf-title" className="flex min-h-[80svh] items-center pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <p
          className={cn(
            'font-display text-sm font-medium tracking-[0.2em] uppercase',
            'text-accent-text',
          )}
        >
          404
        </p>
        <h1 id="nf-title" className="mt-4 text-5xl font-bold sm:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-muted">
          The link may be old or mistyped. Everything else is one click away.
        </p>
        <a
          href={homeAnchor('top')}
          className={cn(
            'mt-10 inline-flex items-center gap-2 rounded-xl px-6 py-3.5',
            'bg-accent-strong font-medium text-on-accent',
          )}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to the home page
        </a>
      </div>
    </section>
  )
}

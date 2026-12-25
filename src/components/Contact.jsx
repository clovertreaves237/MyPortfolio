import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import BrandIcon from './BrandIcons'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface/60 px-6 py-16 text-center backdrop-blur sm:px-12 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-accent/30 blur-3xl"
            />
            <p className="relative mb-4 font-display text-sm font-medium tracking-[0.2em] text-accent-text uppercase">
              <span className="text-muted">05</span> · Contact
            </p>
            <h2 id="contact-title" className="relative text-4xl font-semibold text-balance sm:text-5xl md:text-6xl">
              Let&apos;s build something.
            </h2>
            <p className="relative mx-auto mt-5 max-w-lg text-lg text-pretty text-muted">
              Have a project, a role or a question? Send me an email and I&apos;ll get back to you.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="relative mt-10 inline-flex max-w-full items-center gap-2 rounded-xl bg-accent-strong px-6 py-3.5 font-medium break-all text-white shadow-lg shadow-accent/25 transition-all hover:shadow-xl hover:shadow-accent/35 motion-safe:hover:-translate-y-0.5"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              {profile.email}
            </a>

            <ul className="relative mt-10 flex items-center justify-center gap-3">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="grid size-12 place-items-center rounded-xl border border-border text-muted transition-all hover:border-accent/60 hover:text-fg motion-safe:hover:-translate-y-0.5"
                  >
                    <BrandIcon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

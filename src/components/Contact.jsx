import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle, Send } from 'lucide-react'
import { profile } from '../data/profile'
import BrandIcon from './BrandIcons'
import Reveal from './Reveal'

// Messages are delivered to your inbox by FormSubmit (formsubmit.co), no account needed.
// The very first message sends an "Activate form" email to the address below: click it once.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`
const WHATSAPP_LINK = `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent('Hello Clovert, I found your portfolio and would like to talk.')}`

const fieldClass =
  'mt-2 block w-full rounded-xl border border-border bg-bg/60 px-4 py-3 text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

// Turns FormSubmit's reply into a message a visitor can act on.
function explain(serverMessage = '') {
  if (/activat/i.test(serverMessage)) {
    return 'The form is being set up and can’t deliver messages yet. Please email me or use WhatsApp for now.'
  }
  if (/web server|html file/i.test(serverMessage)) {
    return 'The form only works on the published website. Please email me or use WhatsApp.'
  }
  return 'Sorry, that didn’t go through. Please email me or use WhatsApp instead.'
}

function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data._honey) return // a bot filled the hidden field
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _subject: `Portfolio message from ${data.name}`,
          _replyto: data.email,
          _template: 'table',
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || `HTTP ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch (err) {
      // The exact reason is kept in the browser console for debugging.
      console.warn('Contact form not delivered:', err.message)
      setError(explain(err.message))
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
        <CheckCircle2 className="size-10 text-emerald-500" aria-hidden="true" />
        <p className="mt-4 text-xl font-semibold">Message sent</p>
        <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll reply by email soon.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm font-medium text-accent-text">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 text-left" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" maxLength={100} className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          Your email
          <input name="email" type="email" required autoComplete="email" maxLength={150} className={fieldClass} />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Message
        <textarea name="message" required rows={5} maxLength={3000} className={`${fieldClass} resize-y`} placeholder="Tell me about your project or role" />
      </label>
      {/* Hidden from people; bots tend to fill it in. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent-strong px-6 py-3.5 font-medium whitespace-nowrap text-white shadow-lg shadow-accent/25 transition-all hover:shadow-xl hover:shadow-accent/35 disabled:opacity-70 motion-safe:hover:-translate-y-0.5"
      >
        {status === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      <div role="status" aria-live="polite">
        {status === 'error' && (
          <div className="flex gap-3 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-500 dark:text-red-400" aria-hidden="true" />
            <p>
              {error}{' '}
              <a href={`mailto:${profile.email}`} className="font-medium text-accent-text underline underline-offset-2">
                Email
              </a>
              {' · '}
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-text underline underline-offset-2">
                WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        )}
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface/60 p-6 backdrop-blur sm:p-10 md:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/4 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-accent/30 blur-3xl"
            />
            <div className="relative grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <p className="mb-5 flex items-center gap-3 font-display text-sm font-medium tracking-[0.2em] text-accent-text uppercase">
                  <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
                  Contact
                </p>
                <h2 id="contact-title" className="text-4xl font-semibold text-balance sm:text-5xl">
                  Let&apos;s build something.
                </h2>
                <p className="mt-5 text-lg text-pretty text-muted">
                  {profile.availability}. Send a message, or reach me directly:
                </p>

                <ul className="mt-8 space-y-3">
                  <li>
                    <a href={`mailto:${profile.email}`} className="group flex items-center gap-3 rounded-xl border border-border bg-bg/50 p-4 transition-colors hover:border-accent/60">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-text">
                        <Mail className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-muted">Email</span>
                        <span className="block truncate font-medium">{profile.email}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-border bg-bg/50 p-4 transition-colors hover:border-emerald-500/60"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <MessageCircle className="size-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm text-muted">WhatsApp</span>
                        <span className="block font-medium">{profile.whatsapp.display}</span>
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                </ul>

                <ul className="mt-8 flex items-center gap-3">
                  {profile.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label} (opens in a new tab)`}
                        className="grid size-11 place-items-center rounded-xl border border-border text-muted transition-all hover:border-accent/60 hover:text-fg motion-safe:hover:-translate-y-0.5"
                      >
                        <BrandIcon name={s.icon} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

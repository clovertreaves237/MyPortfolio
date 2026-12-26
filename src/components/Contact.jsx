import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle, Send } from 'lucide-react'

import { profile } from '../data/profile'
import { cn } from '../lib/cn'
import BrandIcon from './BrandIcons'
import Reveal from './Reveal'

// Messages are delivered to your inbox by FormSubmit (formsubmit.co), no account needed.
// The very first message sends an "Activate form" email to the address below: click it once.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

const WHATSAPP_GREETING = 'Hello Clovert, I found your portfolio and would like to talk.'
const WHATSAPP_LINK =
  `https://wa.me/${profile.whatsapp.number}` + `?text=${encodeURIComponent(WHATSAPP_GREETING)}`

const fieldClass = cn(
  'mt-2 block w-full rounded-xl border border-border bg-bg/60 px-4 py-3',
  'text-fg placeholder:text-muted/70',
  'transition-colors focus:border-accent focus:ring-2',
  'focus:ring-accent/30 focus:outline-none',
)

const inlineLink = 'font-medium text-accent-text underline underline-offset-2'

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

async function sendMessage({ name, email, message }) {
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      message,
      _subject: `Portfolio message from ${name}`,
      _replyto: email,
      _template: 'table',
    }),
  })

  const result = await response.json().catch(() => ({}))
  const delivered = response.ok && String(result.success) === 'true'

  if (!delivered) {
    throw new Error(result.message || `HTTP ${response.status}`)
  }
}

function SentMessage({ onReset }) {
  return (
    <div
      role="status"
      className={cn(
        'flex h-full flex-col items-center justify-center p-8 text-center',
        'rounded-2xl border border-emerald-500/30 bg-emerald-500/5',
      )}
    >
      <CheckCircle2 className="size-10 text-emerald-500" aria-hidden="true" />
      <p className="mt-4 text-xl font-semibold">Message sent</p>
      <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll reply by email soon.</p>
      <button type="button" onClick={onReset} className="mt-6 text-sm font-medium text-accent-text">
        Send another message
      </button>
    </div>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const isSending = status === 'sending'

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    // A bot filled the hidden field.
    if (data._honey) return

    setStatus('sending')
    setError('')

    try {
      await sendMessage(data)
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
    return <SentMessage onReset={() => setStatus('idle')} />
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" maxLength={100} className={fieldClass} />
        </label>

        <label className="block text-sm font-medium">
          Your email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={150}
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          rows={5}
          maxLength={3000}
          placeholder="Tell me about your project or role"
          className={cn(fieldClass, 'resize-y')}
        />
      </label>

      {/* Hidden from people; bots tend to fill it in. */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={isSending}
        className={cn(
          'inline-flex shrink-0 items-center justify-center gap-2',
          'whitespace-nowrap',
          'rounded-xl px-6 py-3.5 font-medium',
          'bg-accent-strong text-on-accent shadow-lg shadow-accent/25',
          'transition-all hover:shadow-xl',
          'hover:shadow-accent/35 motion-safe:hover:-translate-y-0.5',
          'disabled:opacity-70',
        )}
      >
        {isSending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {isSending ? 'Sending…' : 'Send message'}
      </button>

      <div role="status" aria-live="polite">
        {status === 'error' && (
          <div
            className={cn(
              'flex gap-3 rounded-xl border border-red-500/30 p-4 text-sm',
              'bg-red-500/5',
            )}
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-red-500 dark:text-red-400"
            />
            <p>
              {error}{' '}
              <a href={`mailto:${profile.email}`} className={inlineLink}>
                Email
              </a>
              {' · '}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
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

// A tappable row with an icon, a small label and the value (email, WhatsApp).
function ContactMethod({ href, icon: Icon, label, value, tone = 'accent', external = false }) {
  const tones = {
    accent: {
      icon: 'bg-accent/10 text-accent-text',
      hover: 'hover:border-accent/60',
    },
    whatsapp: {
      icon: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      hover: 'hover:border-emerald-500/60',
    },
  }

  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cn(
        'group flex items-center gap-3',
        'rounded-xl border border-border bg-bg/50 p-4',
        'transition-colors',
        tones[tone].hover,
      )}
    >
      <span className={cn('grid size-10 shrink-0 place-items-center rounded-lg', tones[tone].icon)}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-muted">{label}</span>
        <span className="block truncate font-medium">{value}</span>
      </span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div
            className={cn(
              'relative overflow-hidden p-6 sm:p-10 md:p-14',
              'rounded-[2rem] border border-border bg-surface/60 backdrop-blur',
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                'absolute left-1/4 h-64 w-[36rem] max-w-full -translate-x-1/2',
                'pointer-events-none -top-32',
                'rounded-full bg-accent/30 blur-3xl',
              )}
            />

            <div className="relative grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <p
                  className={cn(
                    'mb-5 flex items-center gap-3',
                    'font-display text-sm font-medium tracking-[0.2em] uppercase',
                    'text-accent-text',
                  )}
                >
                  <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
                  Contact
                </p>

                <h2 id="contact-title" className="text-4xl font-semibold text-balance sm:text-5xl">
                  Let&apos;s build <em>something.</em>
                </h2>

                <p className="mt-5 text-lg text-pretty text-muted">
                  {profile.availability}. Send a message, or reach me directly:
                </p>

                <ul className="mt-8 space-y-3">
                  <li>
                    <ContactMethod
                      href={`mailto:${profile.email}`}
                      icon={Mail}
                      label="Email"
                      value={profile.email}
                    />
                  </li>
                  <li>
                    <ContactMethod
                      href={WHATSAPP_LINK}
                      icon={MessageCircle}
                      label="WhatsApp"
                      value={profile.whatsapp.display}
                      tone="whatsapp"
                      external
                    />
                  </li>
                </ul>

                <ul className="mt-8 flex items-center gap-3">
                  {profile.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} (opens in a new tab)`}
                        className={cn(
                          'grid place-items-center',
                          'size-11 rounded-xl border border-border text-muted',
                          'transition-all hover:border-accent/60',
                          'hover:text-fg motion-safe:hover:-translate-y-0.5',
                        )}
                      >
                        <BrandIcon name={social.icon} />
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

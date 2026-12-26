import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'

import { profile } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { cn } from '../lib/cn'
import { cvDownload, homeAnchor } from '../lib/routes'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

const cvLinkProps = {
  href: cvDownload,
  download: cvDownload.endsWith('.pdf') ? 'Clovert-Reaves-CV.pdf' : undefined,
}

const iconButton = cn(
  'grid size-10 place-items-center rounded-lg text-muted',
  'transition-colors hover:bg-surface-2 hover:text-fg',
)

const rollEase = 'transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)]'

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

// Which home section is in the middle of the screen (for the gold dot).
function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [ids])

  return active
}

// ---------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------

// On hover the label rolls up and a copy rolls in from below.
function NavLink({ id, label, isActive }) {
  return (
    <a
      href={homeAnchor(id)}
      aria-current={isActive ? 'true' : undefined}
      className={cn(
        'group/link relative block rounded-lg px-3 py-2 text-sm',
        'transition-colors hover:text-fg',
        isActive ? 'text-fg' : 'text-muted',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute bottom-0.5 left-1/2 -translate-x-1/2',
          'size-1 rounded-full bg-accent',
          'transition-all duration-300',
          isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
        )}
      />

      <span className="relative block h-5 overflow-hidden leading-5">
        <span className={cn('block', rollEase, 'motion-safe:group-hover/link:-translate-y-full')}>
          {label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-x-0 top-full block',
            rollEase,
            'motion-safe:group-hover/link:-translate-y-full',
          )}
        >
          {label}
        </span>
      </span>
    </a>
  )
}

function MobileMenu({ onNavigate }) {
  return (
    <motion.div
      id="mobile-menu"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="overflow-hidden md:hidden"
    >
      <ul className="flex flex-col gap-1 border-t border-border px-3 py-3">
        {LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={homeAnchor(link.id)}
              onClick={onNavigate}
              className={cn(
                'block rounded-lg px-3 py-3 text-base text-muted',
                'transition-colors hover:bg-surface-2 hover:text-fg',
              )}
            >
              {link.label}
            </a>
          </li>
        ))}

        <li>
          <a
            {...cvLinkProps}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-2 rounded-lg px-3 py-3',
              'text-base font-medium text-accent-text',
              'transition-colors hover:bg-surface-2',
            )}
          >
            <Download className="size-4" aria-hidden="true" />
            Download CV
          </a>
        </li>
      </ul>
    </motion.div>
  )
}

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

const SECTION_IDS = LINKS.map((link) => link.id)

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const scrolled = useScrolled()
  const active = useActiveSection(SECTION_IDS)

  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)

  const isDark = theme === 'dark'
  const isRaised = scrolled || open

  // Close the mobile menu with Escape and hand focus back to the menu button.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 print:hidden">
      <nav
        aria-label="Main"
        className={cn(
          'mx-auto max-w-6xl rounded-2xl border transition-all duration-300',
          isRaised
            ? 'border-border bg-bg/70 shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:px-5">
          {/* Absolute link with the base path: works on GitHub Pages and from case study pages. */}
          <a href={homeAnchor('top')} className="font-display text-lg font-semibold tracking-tight">
            {profile.name}
            <span className="text-accent">.</span>
          </a>

          <div className="flex items-center gap-1">
            <ul className="hidden items-center gap-1 md:flex">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <NavLink {...link} isActive={active === link.id} />
                </li>
              ))}
            </ul>

            <a
              {...cvLinkProps}
              className={cn(
                'mx-1 hidden items-center gap-1.5 md:inline-flex',
                'rounded-lg border border-border px-3 py-1.5 text-sm font-medium',
                'transition-colors hover:border-accent/60 hover:text-accent-text',
              )}
            >
              <Download className="size-3.5" aria-hidden="true" />
              CV
            </a>

            <button
              type="button"
              onClick={toggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={iconButton}
            >
              {isDark ? (
                <Sun className="size-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="size-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((isOpen) => !isOpen)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={cn(iconButton, 'md:hidden')}
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && <MobileMenu onNavigate={() => setOpen(false)} />}
        </AnimatePresence>
      </nav>
    </header>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { cvDownload, homeAnchor } from '../lib/routes'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape and hand focus back to the menu button.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isDark = theme === 'dark'

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 print:hidden">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-6xl rounded-2xl border transition-all duration-300 ${
          scrolled || open
            ? 'border-border bg-bg/70 shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:px-5">
          {/* Absolute link with the base path: works on GitHub Pages and from case study pages. */}
          <a href={homeAnchor('top')} className="font-display text-lg font-semibold tracking-tight">
            {profile.name}
            <span className="text-accent">.</span>
          </a>

          <div className="flex items-center gap-1">
            <ul className="hidden items-center gap-1 md:flex">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={homeAnchor(link.id)}
                    className="group/link block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
                  >
                    {/* On hover the label rolls up and a copy rolls in from below. */}
                    <span className="relative block h-[1.25rem] overflow-hidden leading-5">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover/link:-translate-y-full">
                        {link.label}
                      </span>
                      <span aria-hidden="true" className="absolute inset-x-0 top-full block transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover/link:-translate-y-full">
                        {link.label}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={cvDownload}
              download={cvDownload.endsWith('.pdf') ? 'Clovert-Reaves-CV.pdf' : undefined}
              className="mx-1 hidden items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:border-accent/60 hover:text-accent-text md:inline-flex"
            >
              <Download className="size-3.5" aria-hidden="true" />
              CV
            </a>

            <button
              type="button"
              onClick={toggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid size-10 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              {isDark ? <Sun className="size-[18px]" aria-hidden="true" /> : <Moon className="size-[18px]" aria-hidden="true" />}
            </button>

            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg md:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden md:hidden"
            >
              <ul className="flex flex-col gap-1 border-t border-border px-3 py-3">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={homeAnchor(link.id)}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-3 text-base text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={cvDownload}
                    download={cvDownload.endsWith('.pdf') ? 'Clovert-Reaves-CV.pdf' : undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-accent-text transition-colors hover:bg-surface-2"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download CV
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

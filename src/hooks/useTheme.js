import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

// Reads the theme set by the inline script in index.html and keeps it in sync.
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#080C1C' : '#F7F6F2')
  }, [theme])

  // Pass the click event to grow the new theme in a circle from the button.
  const toggle = useCallback((event) => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.classList.toggle('dark', next === 'dark')
      setTheme(next)
      try {
        localStorage.setItem('theme', next)
      } catch {
        /* storage unavailable: theme still changes for this visit */
      }
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce || !event) return apply()

    const r = event.currentTarget.getBoundingClientRect()
    document.documentElement.style.setProperty('--vt-x', `${r.left + r.width / 2}px`)
    document.documentElement.style.setProperty('--vt-y', `${r.top + r.height / 2}px`)
    document.startViewTransition(() => flushSync(apply))
  }, [])

  return { theme, toggle }
}

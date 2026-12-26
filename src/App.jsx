import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MarqueeBand from './components/MarqueeBand'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CaseStudy from './pages/CaseStudy'
import CvPage from './pages/CvPage'
import NotFound from './pages/NotFound'
import { currentRoute } from './lib/routes'
import { cn } from './lib/cn'

function BackgroundGlow() {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none fixed inset-0 -z-10 overflow-hidden', 'print:hidden')}
    >
      <div
        className={cn(
          'absolute size-[60vmax] rounded-full',
          '-top-[20%] -left-[10%] bg-accent-2 blur-[120px]',
          'motion-safe:animate-drift',
        )}
        style={{ opacity: 'var(--glow-opacity)' }}
      />
      <div
        className={cn(
          'absolute size-[40vmax] rounded-full',
          '-right-[15%] -bottom-[25%] bg-accent blur-[150px] [animation-delay:-9s]',
          'motion-safe:animate-drift',
        )}
        style={{ opacity: 'calc(var(--glow-opacity) * 0.5)' }}
      />
    </div>
  )
}

function Home() {
  // Arriving from another page with a #section: scroll there once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || id === 'top') return
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  return (
    <>
      <Hero />
      <MarqueeBand />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Education />
      <Contact />
    </>
  )
}

export default function App() {
  const route = currentRoute()

  // The app has replaced the pre-rendered HTML: show it.
  useEffect(() => {
    document.getElementById('root')?.removeAttribute('data-prerendered')
  }, [])

  return (
    // reducedMotion="user": respects the visitor's "reduce motion" system setting.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className={cn(
          'sr-only',
          'focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg',
          'focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-on-accent print:hidden',
        )}
      >
        Skip to content
      </a>
      <BackgroundGlow />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {route.page === 'home' && <Home />}
        {route.page === 'case' && <CaseStudy slug={route.slug} />}
        {route.page === 'cv' && <CvPage />}
        {route.page === 'notfound' && <NotFound />}
      </main>
      <Footer />
    </MotionConfig>
  )
}

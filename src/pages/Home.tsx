import { useEffect } from 'react'
import { Beyond } from '@/components/Beyond'
import { Experience } from '@/components/Experience'
import { Hero } from '@/components/Hero'
import { Next } from '@/components/Next'
import { Projects } from '@/components/Projects'
import { Skills } from '@/components/Skills'

/** The catalogue: six chapters on one page, each project opening onto its own page. */
export function Home() {
  // Redo the jump to a #chapter once the page is live, so shared links like
  // navyrobson.com/#projects land right. Coming back with the Back button or reloading, the
  // browser restores the reader's own place, so leave that alone.
  useEffect(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (nav?.type === 'back_forward' || nav?.type === 'reload') return
    let id = window.location.hash.slice(1)
    try {
      id = decodeURIComponent(id)
    } catch {
      // a malformed escape (navyrobson.com/#%) is looked up as typed
    }
    // instant on load: a shared link should land, not glide down from the top
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <Beyond />
      <Next />
    </main>
  )
}

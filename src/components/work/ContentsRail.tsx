import { useEffect, useState } from 'react'
import type { Section } from '@/work/types'

/**
 * The page's own contents, pinned beside the text on wide screens. The section being read
 * is marked in ink with the champagne rule; the rest stay graphite.
 */
export function ContentsRail({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string>()

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e)
    // a section counts as being read while it crosses a line a third of the way down the screen
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-33% 0px -66% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [sections])

  return (
    <nav aria-label="On this page" className="work-rail">
      <ol>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === active ? 'location' : undefined}>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

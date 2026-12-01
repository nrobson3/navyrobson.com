import { projects, projectsIntro, workPath } from '@/content'
import { pages } from '@/work'
import { ChapterTitle } from './ChapterTitle'
import { PlateSpread } from './PlateSpread'

/** Chapter 2: an intertitle, then one spread per object, each opening onto its own page. */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <ChapterTitle id="projects-title" title="Projects" intro={projectsIntro} />
      {projects.map((p, i) => {
        const page = pages[p.id] ? workPath(p.id) : undefined
        return (
          <PlateSpread key={p.id} project={p} flip={i % 2 === 1} heading="h3" id={`project-${p.id}`} plateHref={page}>
            <div className="mt-[var(--block)] flex flex-wrap items-baseline gap-x-6 gap-y-3 text-[0.9375rem]">
              {page && (
                <a className="link font-medium" href={page}>
                  Open the full study<span className="sr-only">: {p.name}</span>
                </a>
              )}
              {p.links?.map((l) => (
                <a key={l.href} className="link text-ink-soft" href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </PlateSpread>
        )
      })}
    </section>
  )
}

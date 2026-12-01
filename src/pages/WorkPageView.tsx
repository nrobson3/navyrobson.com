import { PlateSpread } from '@/components/PlateSpread'
import { SiteFooter } from '@/components/SiteFooter'
import { BlockView } from '@/components/work/Blocks'
import { ContentsRail } from '@/components/work/ContentsRail'
import { projects, workPath } from '@/content'
import { pages } from '@/work'

/**
 * A project's own page: the same plate and label it has on the homepage, then the full study
 * with its contents pinned alongside, the files, and the next project in the catalogue.
 */
export function WorkPageView({ id }: { id: string }) {
  const page = pages[id]
  const listed = projects.filter((p) => pages[p.id])
  const at = listed.findIndex((p) => p.id === id)
  const project = listed[at]
  const next = listed.length > 1 ? listed[(at + 1) % listed.length] : undefined
  const sections = [...page.sections]
  return (
    <>
      <main>
        <PlateSpread project={project} flip heading="h1">
          {page.howMade && <p className="mt-[var(--block)] max-w-[34em] text-[0.8125rem] leading-relaxed text-graphite">{page.howMade}</p>}
        </PlateSpread>

        <div className="grid border-t border-rule px-[clamp(1rem,6vw,5.5rem)] md:grid-cols-12 md:gap-x-[clamp(1.5rem,3vw,3rem)]">
          <aside className="hidden md:col-span-3 md:block">
            <ContentsRail sections={page.files.length ? [...sections, { id: 'files', title: 'Files', blocks: [] }] : sections} />
          </aside>
          <div className="md:col-span-9 lg:col-span-8">
            {sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="work-section">
                <h2 id={`${s.id}-title`} className="work-h2">
                  {s.title}
                </h2>
                {s.blocks.map((b, i) => (
                  <BlockView key={i} block={b} />
                ))}
              </section>
            ))}
            {page.files.length > 0 && (
              <section id="files" aria-labelledby="files-title" className="work-section">
                <h2 id="files-title" className="work-h2">
                  Files
                </h2>
                <ul className="work-wide border-t border-rule">
                  {page.files.map((f) => (
                    <li key={f.href} className="border-b border-rule">
                      <a href={f.href} className="group flex items-baseline justify-between gap-6 py-4 text-ink">
                        {/* the link sits inline in its cell, so a label that wraps is underlined line by line */}
                        <span className="min-w-0 pb-1">
                          <span className="link">{f.label}</span>
                        </span>
                        {f.note && <span className="text-[0.875rem] text-graphite">{f.note}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <nav aria-label="More projects" className="border-t border-rule px-[clamp(1rem,6vw,5.5rem)] pt-[clamp(3rem,10vh,6rem)] pb-[clamp(2.5rem,8vh,5rem)]">
          {next && (
            <a href={workPath(next.id)} className="group grid items-end gap-6 md:grid-cols-12 md:gap-x-[clamp(1.5rem,3vw,3rem)]">
              <span className="md:col-span-8">
                <span className="block text-[0.875rem] text-graphite">Next project</span>
                <span className="mt-3 block text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] font-light tracking-[-0.035em] text-ink transition-colors group-hover:text-ink-soft">
                  {next.name}
                </span>
              </span>
              <img
                src={`/plates/${next.id}/render.webp`}
                alt=""
                width={1080}
                height={1440}
                loading="lazy"
                decoding="async"
                className="work-next-plate md:col-span-3 md:col-start-10"
              />
            </a>
          )}
          <p className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
            <a className="link" href="/#projects">
              All projects
            </a>
            <a className="link" href="/#next">
              Get in touch
            </a>
          </p>
        </nav>
      </main>
      <SiteFooter />
    </>
  )
}

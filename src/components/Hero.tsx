import { useRef } from 'react'
import { about, hero, heroCallouts, links, workPath } from '@/content'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { Plate } from './Plate'

/**
 * Calibre plate: the lead project's plate fills the right two-thirds, half drawn and half lit.
 * Wide windows: the section is taller than the viewport; while its stage is pinned, scroll
 * moves the seam up the plate until the whole assembly is lit. Upright tablets: the plate
 * stands top right, beside the name. Phones: the plate and its caption stand down (the
 * project has its own spread in Projects) and the name, intro and links fill the screen.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref)
  return (
    <section id="about" ref={ref} className="hero relative h-[185svh] stacked:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden stacked:static stacked:flex stacked:h-auto stacked:min-h-svh stacked:flex-col stacked:justify-end stacked:overflow-visible stacked:px-[clamp(1rem,6vw,5.5rem)] stacked:pt-24 stacked:pb-[12svh]">
        <Plate
          plate={hero.plate}
          alt={hero.alt}
          priority
          lazy
          className="hero-plate max-md:hidden"
          callouts={heroCallouts}
        />
        {/* Spec caption: bottom right, under the plate's lit half */}
        <p className="absolute right-[clamp(1rem,6vw,5.5rem)] bottom-[clamp(2rem,9vh,5rem)] w-60 border-t border-rule pt-3 text-[0.8125rem] leading-relaxed text-graphite stacked:hidden">
          <a href={workPath(hero.plate)} className="link mb-1 inline-block font-medium text-ink">
            {hero.caption}
          </a>
          <br />
          {hero.fact}
        </p>
        <div className="absolute bottom-[clamp(2rem,9vh,5rem)] left-[clamp(1rem,6vw,5.5rem)] max-w-[35rem] stacked:relative stacked:bottom-auto stacked:left-auto">
          <h1 className="mb-5 text-[clamp(3.25rem,min(8.6vw,34svh_-_5.5rem),7.25rem)] leading-[0.9] stacked:text-[clamp(3.25rem,19vw,5rem)] font-light tracking-[-0.035em] text-ink md:mb-8">
            Navy
            <br />
            Robson
          </h1>
          <p className="mb-5 max-w-[34em] text-[clamp(0.9375rem,1.3vw,1.1875rem)] leading-relaxed text-ink-soft md:mb-7">{about}</p>
          <ul className="flex gap-8 text-[0.9375rem]">
            <li><a className="link" href={links.upwork}>Upwork</a></li>
            <li><a className="link" href={links.github}>GitHub</a></li>
            <li><a className="link" href={links.linkedin}>LinkedIn</a></li>
          </ul>
        </div>
      </div>
    </section>
  )
}

import { useRef, type CSSProperties, type ReactNode } from 'react'
import { callouts, type Project } from '@/content'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { Plate } from './Plate'

type Props = {
  project: Project
  /** plate on the right, label on the left */
  flip: boolean
  /** the homepage lists projects under h3s; a project's own page opens with its h1 */
  heading: 'h1' | 'h3'
  id?: string
  /** where a click on the plate goes (the project page, from the homepage) */
  plateHref?: string
  /** extra lines under the spec table: links, the how-it-was-made note */
  children?: ReactNode
}

/**
 * One object: its plate pins on one side while the label sits beside it; the seam drops
 * from all-drawing to all-lit across the pin. The homepage alternates sides spread by spread;
 * a project page opens with the same spread, so the plate carries over between the two.
 */
export function PlateSpread({ project: p, flip, heading: H, id, plateHref, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref)
  const plate = (
    <Plate
      plate={p.id}
      alt={p.alt}
      priority={H === 'h1'}
      // leaders run into the open gap between plate and label, never toward the page edge
      callouts={(callouts[p.id] ?? []).map((c) => ({ ...c, side: flip ? 'left' : 'right' }))}
      className="spread-plate mx-auto w-full max-w-[34rem] md:h-[88svh] md:w-auto md:max-w-none"
      // the same name on both pages lets the browser carry the plate across the page change
      style={{ viewTransitionName: `plate-${p.id}` } as CSSProperties}
    />
  )
  return (
    <article
      ref={ref}
      id={id}
      aria-labelledby={`${p.id}-name`}
      className={`spread grid px-[clamp(1rem,6vw,5.5rem)] md:h-[160svh] md:grid-cols-12 md:gap-x-[clamp(1.5rem,3vw,3rem)] ${flip ? 'spread-flip' : ''} ${H === 'h1' ? 'max-md:pt-24' : ''}`}
    >
      <div className="spread-stage md:sticky md:top-0 md:col-span-7 md:flex md:h-svh md:items-center">
        {plateHref ? (
          // a mouse shortcut only: the text link in the label is the one keyboards and readers use
          <a href={plateHref} tabIndex={-1} aria-hidden="true" className="block w-full">
            {plate}
          </a>
        ) : (
          plate
        )}
      </div>
      <div
        className={`spread-label pb-[12svh] md:col-span-4 md:flex md:h-svh md:flex-col md:justify-center md:pb-0 ${H === 'h1' ? 'md:pt-20' : ''}`}
      >
        <H
          id={`${p.id}-name`}
          className={
            H === 'h1'
              ? 'text-[clamp(2rem,4vw,3.5rem)] leading-[1] font-light tracking-[-0.03em] text-ink'
              : 'text-[clamp(1.75rem,2.8vw,2.625rem)] leading-[1.05] font-light tracking-[-0.02em] text-ink'
          }
        >
          {p.name}
        </H>
        <p className="mt-5 max-w-[30em] leading-relaxed text-ink-soft">{p.summary}</p>
        <dl className="mt-8 border-t border-rule text-[0.9375rem]">
          <Row term="Made for" value={p.made} />
          {p.specs.map((s) => (
            <Row key={s.term} term={s.term} value={s.value} />
          ))}
        </dl>
        {children}
      </div>
    </article>
  )
}

function Row({ term, value }: { term: string; value: string }) {
  return (
    <div className="grid grid-cols-[minmax(9rem,40%)_1fr] gap-4 border-b border-rule py-3">
      <dt className="text-graphite">{term}</dt>
      <dd className="text-ink">{value}</dd>
    </div>
  )
}

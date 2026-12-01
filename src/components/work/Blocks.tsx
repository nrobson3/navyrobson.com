import type { ReactNode } from 'react'
import { charts } from '@/work/charts/data'
import type { Block } from '@/work/types'
import { LineChart } from './LineChart'

// a link label can't contain ']' and an href can't contain ')' or spaces; markup doesn't nest
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Text with **bold** and [label](href) turned into elements; everything else stays as typed. */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(
      m[1] !== undefined ? (
        <strong key={m.index}>{m[1]}</strong>
      ) : (
        <a key={m.index} className="link" href={m[3]}>
          {m[2]}
        </a>
      ),
    )
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

function Caption({ text }: { text?: string }) {
  if (!text) return null
  return (
    <figcaption className="mt-4 max-w-[44em] text-[0.875rem] leading-relaxed text-graphite">
      <Inline text={text} />
    </figcaption>
  )
}

type ScaleSpec = NonNullable<Extract<Block, { type: 'figure' }>['scale']>

/** The colour scale under a contour plot, drawn in the page's own type. */
function Scale({ scale: s }: { scale: ScaleSpec }) {
  const pos = (v: number) => `${((v - s.min) / (s.max - s.min)) * 100}%`
  // a label at either end of the bar stays inside it: centred, it would hang past a phone's screen
  const shift = (v: number) => (v === s.min ? 'translate-x-0' : v === s.max ? '-translate-x-full' : '-translate-x-1/2')
  return (
    <div className="mt-5 max-w-[26rem] text-[0.75rem] text-graphite">
      <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${s.stops.join(', ')})` }} />
      <div className="relative mt-2 h-4">
        {s.ticks.map((t, i) => (
          <span key={t} className={`absolute ${shift(t)} whitespace-nowrap tabular-nums`} style={{ left: pos(t) }}>
            {i === s.ticks.length - 1 ? `${t} ${s.unit}` : t}
          </span>
        ))}
      </div>
      {s.note && <p className="mt-2">{s.note}</p>}
    </div>
  )
}

/** One block of a project page, in the order the content file lists them. */
export function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case 'p':
      return (
        <p className="work-prose">
          <Inline text={b.text} />
        </p>
      )
    case 'list':
      return (
        <ul className="work-prose work-list">
          {b.items.map((t, i) => (
            <li key={i}>
              <Inline text={t} />
            </li>
          ))}
        </ul>
      )
    case 'note':
      return (
        <p className="work-note">
          <Inline text={b.text} />
        </p>
      )
    case 'facts':
      return (
        <dl className="work-wide border-t border-rule text-[0.9375rem]">
          {b.rows.map((r, i) => (
            <div key={i} className="grid grid-cols-[minmax(9rem,40%)_1fr] gap-4 border-b border-rule py-3">
              <dt className="text-graphite">{r.term}</dt>
              <dd className="text-ink">
                <Inline text={r.value} />
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'table':
      return (
        <figure className="work-wide">
          <div className="overflow-x-auto">
            <table className="work-table">
              <thead>
                <tr>
                  {b.head.map((h, i) => (
                    <th key={i} scope="col">
                      <Inline text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((c, i) =>
                      i === 0 ? (
                        <th key={i} scope="row">
                          <Inline text={c} />
                        </th>
                      ) : (
                        <td key={i}>
                          <Inline text={c} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Caption text={b.caption} />
        </figure>
      )
    case 'chart':
      return (
        <figure className="work-wide">
          <LineChart spec={charts[b.chart]} />
          <Caption text={b.caption} />
        </figure>
      )
    case 'figure': {
      const img = (
        <img
          src={b.src}
          alt={b.alt}
          width={b.w}
          height={b.h}
          loading="lazy"
          decoding="async"
          className={`h-auto w-full ${b.tone === 'sheet' ? 'work-sheet' : ''}`}
        />
      )
      return (
        <figure className={`work-wide ${b.narrow ? 'max-w-[30rem]' : ''}`}>
          {b.href ? (
            <a href={b.href} className="block" aria-label={`${b.alt} (opens the full sheet)`}>
              {img}
            </a>
          ) : (
            img
          )}
          {b.scale && <Scale scale={b.scale} />}
          <Caption text={b.caption} />
        </figure>
      )
    }
    case 'video':
      return (
        <figure className="work-wide">
          {/* no autoplay: it plays when the reader asks, and nothing downloads until then */}
          <video
            src={b.src}
            poster={b.poster}
            width={b.w}
            height={b.h}
            controls
            muted
            playsInline
            preload="none"
            aria-label={b.label}
            className="work-sheet h-auto w-full"
          />
          <Caption text={b.caption} />
        </figure>
      )
  }
}

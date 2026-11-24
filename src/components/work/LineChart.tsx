import type { ChartSpec } from '@/work/charts/data'

type Frame = { w: number; h: number; m: { l: number; r: number; t: number; b: number }; font: number }

// Two drawings of the same chart: a wide one for desktop and a compact one for phones, so the
// labels stay readable at both sizes (SVG text scales with its viewBox).
const WIDE: Frame = { w: 680, h: 360, m: { l: 52, r: 16, t: 40, b: 50 }, font: 12 }
const NARROW: Frame = { w: 360, h: 320, m: { l: 40, r: 10, t: 38, b: 46 }, font: 11 }

/** ticks and labels use a true minus sign */
const num = (v: number) => (v < 0 ? '−' : '') + String(Math.abs(Number(v.toPrecision(6))))

function Plot({ spec, f, className }: { spec: ChartSpec; f: Frame; className: string }) {
  const { w, h, m } = f
  const [x0, x1] = spec.x.domain
  const [y0, y1] = spec.y.domain
  const sx = (x: number) => m.l + ((x - x0) / (x1 - x0)) * (w - m.l - m.r)
  const sy = (y: number) => h - m.b - ((y - y0) / (y1 - y0)) * (h - m.t - m.b)
  const path = spec.line.xs.map((x, i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(spec.line.ys[i]).toFixed(1)}`).join('')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`chart h-auto w-full ${className}`} fontSize={f.font} aria-hidden="true">
      {spec.bands.map((b) => {
        // 'under': below a narrow band and ending at its right edge, clear of a line through it
        const pos = {
          top: { x: sx(b.x[0]) + 8, y: sy(b.y[1]) + f.font + 4, anchor: 'start' },
          bottom: { x: sx(b.x[0]) + 8, y: sy(b.y[0]) - 7, anchor: 'start' },
          under: { x: sx(b.x[1]), y: sy(b.y[0]) + f.font + 6, anchor: 'end' },
        } as const satisfies Record<string, { x: number; y: number; anchor: 'start' | 'end' }>
        const at = pos[b.at ?? 'top']
        return (
          <g key={b.label}>
            <rect
              className="chart-band"
              x={sx(b.x[0])}
              y={sy(b.y[1])}
              width={sx(b.x[1]) - sx(b.x[0])}
              height={sy(b.y[0]) - sy(b.y[1])}
            />
            <text className="chart-band-label" x={at.x} y={at.y} textAnchor={at.anchor}>
              {b.label}
            </text>
          </g>
        )
      })}
      {spec.y.ticks.map((t) => (
        <g key={`y${t}`}>
          <line className="chart-grid" x1={m.l} x2={w - m.r} y1={sy(t)} y2={sy(t)} />
          <text className="chart-tick" x={m.l - 8} y={sy(t)} dy="0.35em" textAnchor="end">
            {num(t)}
          </text>
        </g>
      ))}
      {spec.x.ticks.map((t) => (
        <g key={`x${t}`}>
          <line className={t === 0 ? 'chart-zero' : 'chart-grid'} x1={sx(t)} x2={sx(t)} y1={m.t} y2={h - m.b} />
          <text className="chart-tick" x={sx(t)} y={h - m.b + f.font + 8} textAnchor="middle">
            {num(t)}
          </text>
        </g>
      ))}
      <path className="chart-line" d={path} />
      {spec.points?.map((p) => (
        <g key={p.label}>
          <circle className="chart-point" cx={sx(p.x)} cy={sy(p.y)} r={3.5} />
          <text className="chart-point-label" x={sx(p.x) + 9} y={sy(p.y) - 9}>
            {p.label}
          </text>
        </g>
      ))}
      <text className="chart-axis" x={m.l} y={m.t - 16}>
        {spec.y.label}
      </text>
      <text className="chart-axis" x={w - m.r} y={h - 6} textAnchor="end">
        {spec.x.label}
      </text>
    </svg>
  )
}

/** A result plotted from the project's own data, drawn in the site's ink on the page ground. */
export function LineChart({ spec }: { spec: ChartSpec }) {
  return (
    <div role="img" aria-label={spec.summary}>
      <Plot spec={spec} f={WIDE} className="hidden md:block" />
      <Plot spec={spec} f={NARROW} className="md:hidden" />
    </div>
  )
}

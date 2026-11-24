import fsae from './fsae.json'

/**
 * A line chart's contents. Data comes straight from a project's result files (see
 * art/make_chart_data.py); only the framing (domains, ticks, target bands) is set here.
 */
export type ChartSpec = {
  /** what a screen reader hears instead of the plot */
  summary: string
  x: { label: string; domain: [number, number]; ticks: number[] }
  y: { label: string; domain: [number, number]; ticks: number[]; unit?: string }
  line: { xs: number[]; ys: number[] }
  /** shaded target regions, in data units. A label sits inside the band's top-left corner
      (default), inside its bottom-left corner, or under the band, ending at its right edge */
  bands: { x: [number, number]; y: [number, number]; label: string; at?: 'top' | 'bottom' | 'under' }[]
  /** single marked points, e.g. the static ride height */
  points?: { x: number; y: number; label: string }[]
}

const at0 = (ys: number[]) => ys[fsae.z.indexOf(0)]

export const charts = {
  'fsae-camber': {
    summary: `Camber against wheel travel: ${fsae.camber[0]} degrees at 30 mm droop to ${fsae.camber[fsae.camber.length - 1]} degrees at 30 mm bump, passing ${at0(fsae.camber)} degrees at ride height, inside the static target of minus 1.0 to minus 1.5 degrees.`,
    x: { label: 'Wheel travel, bump positive (mm)', domain: [-30, 30], ticks: [-30, -15, 0, 15, 30] },
    y: { label: 'Camber (°)', domain: [-3.5, 1], ticks: [-3, -2, -1, 0, 1], unit: '°' },
    line: { xs: fsae.z, ys: fsae.camber },
    bands: [{ x: [-3, 3], y: [-1.5, -1.0], label: 'Static target −1.0 to −1.5°', at: 'under' }],
    points: [{ x: 0, y: at0(fsae.camber), label: `${at0(fsae.camber).toFixed(2)}° at ride height` }],
  },
  'fsae-bump-steer': {
    summary: `Toe change against wheel travel: it stays within ${Math.max(...fsae.toe.map(Math.abs))} degrees over plus and minus 30 mm, against a target band of plus and minus 0.1 degrees over plus and minus 25 mm.`,
    x: { label: 'Wheel travel, bump positive (mm)', domain: [-30, 30], ticks: [-30, -15, 0, 15, 30] },
    y: { label: 'Toe change, toe-in positive (°)', domain: [-0.15, 0.15], ticks: [-0.1, 0, 0.1], unit: '°' },
    line: { xs: fsae.z, ys: fsae.toe },
    bands: [{ x: [-25, 25], y: [-0.1, 0.1], label: 'Target ±0.1° over ±25 mm' }],
  },
  'fsae-roll-centre': {
    summary: `Roll-centre height above the ground against wheel travel: ${at0(fsae.rc)} mm at ride height, falling as the wheel rises. Over plus and minus 25 mm it moves 35.2 mm, outside the plus and minus 15 mm band: deviation DV-1.`,
    x: { label: 'Wheel travel, bump positive (mm)', domain: [-30, 30], ticks: [-30, -15, 0, 15, 30] },
    y: { label: 'Roll-centre height above ground (mm)', domain: [-10, 90], ticks: [0, 20, 40, 60, 80], unit: ' mm' },
    line: { xs: fsae.z, ys: fsae.rc },
    bands: [{ x: [-25, 25], y: [at0(fsae.rc) - 15, at0(fsae.rc) + 15], label: 'Target: ±15 mm of movement', at: 'bottom' }],
    points: [{ x: 0, y: at0(fsae.rc), label: `${at0(fsae.rc).toFixed(1)} mm at ride height` }],
  },
} satisfies Record<string, ChartSpec>

export type ChartId = keyof typeof charts

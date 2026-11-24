import type { Spec } from '@/content'
import type { ChartId } from './charts/data'

/**
 * One piece of a project page's body. Text fields take two kinds of inline markup:
 * **bold** and [label](href).
 */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | {
      type: 'figure'
      src: string
      w: number
      h: number
      alt: string
      caption?: string
      /** 'ground': a dark image straight on the page; 'sheet': a white drawing laid on it */
      tone?: 'ground' | 'sheet'
      /** a tall image: kept to a narrower column so it doesn't fill the screen */
      narrow?: boolean
      /** where a click on the figure goes, e.g. the drawing's PDF */
      href?: string
      /** a colour scale printed under the image, e.g. a stress contour's */
      scale?: { stops: string[]; min: number; max: number; unit: string; ticks: number[]; note?: string }
    }
  | { type: 'chart'; chart: ChartId; caption?: string }
  | { type: 'video'; src: string; poster: string; w: number; h: number; label: string; caption?: string }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { type: 'facts'; rows: Spec[] }
  | { type: 'note'; text: string }

export type Section = { id: string; title: string; blocks: Block[] }

export type WorkPage = {
  /** the page's meta description, also the text under a shared link */
  description: string
  /** how the project was made, said plainly under the title */
  howMade?: string
  sections: Section[]
  /** downloads and outside links, listed at the end */
  files: { label: string; href: string; note?: string }[]
}

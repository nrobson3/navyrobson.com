import { hero, projects, slugs, workPath } from '@/content'
import { pages } from '@/work'

export const SITE = 'https://navyrobson.com'

export type Route = { kind: 'home' } | { kind: 'work'; id: string } | { kind: 'missing' }

/** The page an address shows: '/', '/work/<slug>/', or the not-found page for anything else. */
export function match(pathname: string): Route {
  const path = pathname.replace(/(^|\/)index\.html$/, '$1').replace(/\/+$/, '')
  if (path === '') return { kind: 'home' }
  const slug = /^\/work\/([a-z0-9-]+)$/.exec(path)?.[1]
  const id = Object.keys(slugs).find((k) => slugs[k] === slug)
  return id && pages[id] && projects.some((p) => p.id === id) ? { kind: 'work', id } : { kind: 'missing' }
}

/** A route as a short string, stamped on each built page's root so the client can tell
 *  whether the HTML it received was built for the address it is at. */
export const routeKey = (r: Route) => (r.kind === 'work' ? `work:${r.id}` : r.kind)

export type Head = { title: string; description: string; path: string; image: string; type: 'website' | 'article' }

/** The title, description and share image a page carries in its <head>. */
export function headFor(route: Route): Head {
  if (route.kind === 'work') {
    const p = projects.find((x) => x.id === route.id)!
    return {
      title: `${p.name} | Navy Robson`,
      description: pages[route.id].description,
      path: workPath(route.id),
      image: `/og/${route.id}.jpg`,
      type: 'article',
    }
  }
  if (route.kind === 'missing') {
    return {
      title: 'Not found | Navy Robson',
      description: 'This page is not in the catalogue.',
      path: '/404.html',
      image: `/og/${hero.plate}.jpg`,
      type: 'website',
    }
  }
  return {
    title: 'Navy Robson | Mechanical Designer',
    description:
      'Navy Robson, engineering student at Western University and freelance mechanical designer. Mechanisms, moulded parts and drawings in Fusion 360, checked with measured numbers.',
    path: '/',
    image: `/og/${hero.plate}.jpg`,
    type: 'website',
  }
}

/** Every page the build writes out, with the address it is served at. */
export function allPages(): { path: string; file: string; route: Route }[] {
  return [
    { path: '/', file: 'index.html', route: { kind: 'home' } },
    ...projects
      .filter((p) => pages[p.id])
      .map((p) => ({ path: workPath(p.id), file: `work/${slugs[p.id]}/index.html`, route: { kind: 'work', id: p.id } as Route })),
    { path: '/404.html', file: '404.html', route: { kind: 'missing' } },
  ]
}

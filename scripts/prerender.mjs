// Writes every page of the site as its own HTML file, already rendered, after `vite build`.
// Each page gets its own title, description and share image, so a link to one project
// previews that project; the browser then attaches React to the HTML that is already there.
//
//   node scripts/prerender.mjs        (run by `npm run build`)
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssr = join(root, 'dist-ssr')

const { render, allPages, headFor, routeKey, SITE } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Replace exactly one marker; a template that changed shape fails the build instead of
 *  quietly shipping the homepage's head on every page. A function replacer, so a '$' in the
 *  copy is never read as a replacement pattern. */
function swap(html, marker, value, path) {
  const found = typeof marker === 'string' ? html.includes(marker) : marker.test(html)
  if (!found) throw new Error(`prerender: ${marker} not found in the template (${path})`)
  return html.replace(marker, () => value)
}

function page(route) {
  const h = headFor(route)
  const url = SITE + h.path
  const tags = [
    route.kind === 'missing' ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${h.type}" />`,
    `<meta property="og:site_name" content="Navy Robson" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE + h.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    route.kind === 'missing' ? `<meta name="robots" content="noindex" />` : '',
  ].filter(Boolean)
  // React emits its resource hints (image preloads) at the top of the rendered body; they
  // belong in <head>. Anything else leading the body would mean React changed its output.
  let body = render(route)
  const hints = body.match(/^(<link [^>]*\/>)+/)?.[0] ?? ''
  body = body.slice(hints.length)
  tags.push(...(hints.match(/<link [^>]*\/>/g) ?? []))
  if (!body.startsWith('<header')) throw new Error(`prerender: unexpected start of ${h.path}: ${body.slice(0, 60)}`)
  let html = template
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(h.title)}</title>`, h.path)
  html = swap(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(h.description)}" />`, h.path)
  html = swap(html, '</head>', `    ${tags.filter(Boolean).join('\n    ')}\n  </head>`, h.path)
  html = swap(html, '<div id="root"></div>', `<div id="root" data-route="${routeKey(route)}">${body}</div>`, h.path)
  return html
}

const pages = allPages()
for (const p of pages) {
  const out = join(dist, p.file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, page(p.route))
}

const listed = pages.filter((p) => p.route.kind !== 'missing')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed
    .map((p) => `  <url><loc>${SITE + p.path}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
await rm(ssr, { recursive: true, force: true })
console.log(`prerendered ${pages.length} pages: ${pages.map((p) => p.path).join(', ')}`)

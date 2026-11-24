import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/host-grotesk'
import './index.css'
import { Root } from './Root'
import { headFor, match, routeKey } from './routes'

const route = match(window.location.pathname)
const el = document.getElementById('root')!
const app = (
  <StrictMode>
    <Root route={route} />
  </StrictMode>
)

// Built pages arrive already rendered (scripts/prerender.mjs), so React only attaches to them.
// It renders from scratch when the root is empty (the dev server) or was built for another
// page (a server that answers unknown addresses with the homepage instead of 404.html).
if (el.hasChildNodes() && el.dataset.route === routeKey(route)) {
  hydrateRoot(el, app)
} else {
  document.title = headFor(route).title
  el.replaceChildren()
  createRoot(el).render(app)
}

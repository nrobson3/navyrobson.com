import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Root } from './Root'
import { allPages, headFor, routeKey, SITE, type Route } from './routes'

/** The HTML of one page, as the browser would first render it. */
export function render(route: Route): string {
  return renderToString(
    <StrictMode>
      <Root route={route} />
    </StrictMode>,
  )
}

export { allPages, headFor, routeKey, SITE }

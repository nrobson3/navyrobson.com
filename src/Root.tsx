import { SiteBar } from '@/components/SiteBar'
import { Home } from '@/pages/Home'
import { Missing } from '@/pages/Missing'
import { WorkPageView } from '@/pages/WorkPageView'
import type { Route } from '@/routes'

/** Every page: the fixed bar, then the homepage, a project page or the not-found page. */
export function Root({ route }: { route: Route }) {
  return (
    <>
      <SiteBar />
      {route.kind === 'home' ? <Home /> : route.kind === 'work' ? <WorkPageView id={route.id} /> : <Missing />}
    </>
  )
}

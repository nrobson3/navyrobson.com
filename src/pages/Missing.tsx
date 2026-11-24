import { SiteFooter } from '@/components/SiteFooter'

/** Served by GitHub Pages for any address the site doesn't have. */
export function Missing() {
  return (
    <>
      <main className="flex min-h-[80svh] flex-col justify-end px-[clamp(1rem,6vw,5.5rem)] pb-[12svh]">
        <h1 className="text-[clamp(3.25rem,11vw,10rem)] leading-[0.85] font-light tracking-[-0.045em]">Not in the catalogue</h1>
        <p className="mt-8 max-w-[30em] leading-relaxed text-ink-soft">
          This page doesn't exist, or it has moved.{' '}
          <a className="link" href="/#projects">
            See all projects
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  )
}

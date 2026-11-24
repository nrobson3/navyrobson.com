import { links } from '@/content'

/** The slim close of a project page: the copyright line and the three ways to reach me. */
export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-4 border-t border-rule px-[clamp(1rem,6vw,5.5rem)] py-10 text-[0.8125rem] text-graphite md:flex-row md:items-baseline md:justify-between">
      <p>© 2026 Navy Robson</p>
      <ul className="flex gap-6 text-ink">
        <li><a className="link" href={links.linkedin}>LinkedIn</a></li>
        <li><a className="link" href={links.github}>GitHub</a></li>
        <li><a className="link" href={links.upwork}>Upwork</a></li>
      </ul>
    </footer>
  )
}

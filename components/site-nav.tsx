import { profileLinks, sectionLinks } from '@/content/nav'
import { MobileMenu } from './mobile-menu'

export function SiteNav() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-page/85 px-4 backdrop-blur sm:px-6">
      <nav className="mx-auto flex h-14 max-w-page items-center justify-between gap-4">
        <a href="#top" className="shrink-0 font-semibold">Hugo Jeller</a>
        <ul className="hidden gap-5 text-sm text-muted sm:flex">
          {sectionLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-ink">{link.label}</a>
            </li>
          ))}
          <li>
            <a href={profileLinks[0].href} className="hover:text-ink">{profileLinks[0].label}</a>
          </li>
        </ul>
        <MobileMenu />
      </nav>
    </header>
  )
}

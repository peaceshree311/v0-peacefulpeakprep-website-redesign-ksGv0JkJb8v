import Image from 'next/image'
import Link from 'next/link'
import { links } from '@/lib/links'

const tools = [
  { href: '/score', label: 'Peak Readiness Score' },
  { href: '/plan', label: 'Navigator’s File' },
  { href: '/drills', label: 'CARES Scenario Drills' },
  { href: '/#method', label: 'CARES Method' },
  { href: '/#pillars', label: 'The Four Pillars' },
  { href: '/#base-camp', label: '5-Line Base Camp Checklist' },
  { href: '/#fund', label: 'The pRyce-less Fund' },
]

const mainSite = [
  { href: links.main, label: 'Shop Packs & Workbook' },
  { href: links.kit, label: 'Base Camp (7 Days)' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-brass/40 bg-ink-deep text-paper print:hidden">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/images/logo.png"
              alt="Peaceful Peak Preparedness circular badge"
              width={512}
              height={512}
              className="h-24 w-24"
            />
            <p className="mt-6 font-serif text-2xl italic text-brass">Life is the extreme expedition.</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/65">
              Quiet, practical readiness tools for women and families. Packs, workbooks and support live on
              the main site.
            </p>
          </div>

          <nav aria-label="Tools" className="md:col-span-2">
            <p className="eyebrow text-paper/50">Tools</p>
            <ul className="mt-4 space-y-3">
              {tools.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/75 transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Main site" className="md:col-span-2">
            <p className="eyebrow text-paper/50">Main site</p>
            <ul className="mt-4 space-y-3">
              {mainSite.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-paper/75 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow text-paper/50">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-paper/75">
              <li>
                <a href={`mailto:${links.email}`} className="transition-colors hover:text-paper">
                  {links.email}
                </a>
              </li>
              <li>
                <a href={links.phoneHref} className="transition-colors hover:text-paper">
                  {links.phone}
                </a>
              </li>
              <li className="eyebrow text-paper/60">Oregon, USA · 45.5°N 122.6°W</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 space-y-3 border-t border-paper/15 pt-6 text-xs leading-relaxed text-paper/55">
          <p>
            Educational readiness planning only — not emergency dispatch, medical, or crisis intervention services.
          </p>
          <p>© 2026 Peaceful Peak Preparedness LLC</p>
        </div>
      </div>
    </footer>
  )
}

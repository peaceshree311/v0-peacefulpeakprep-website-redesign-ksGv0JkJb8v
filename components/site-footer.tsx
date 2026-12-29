import { Wordmark } from '@/components/logo'

const explore = [
  { href: '/#method', label: 'The CARES Method' },
  { href: '/#pillars', label: 'The Four Pillars' },
  { href: '/#story', label: 'Our Story' },
  { href: '/#ecosystem', label: 'The Ecosystem' },
  { href: '/#fund', label: 'The pRyce-less Fund' },
]

const programs = [
  {
    href: 'https://www.peacefulpeakprep.com/courses/p/the-peaceful-transition-workbook-1',
    label: 'The Peaceful Transition Workbook',
  },
  { href: 'https://www.peacefulpeakprep.com/courses', label: 'Year-Round Masterclass' },
  { href: 'https://www.peacefulpeakprep.com/featured-products', label: 'Ridge-Line Gear' },
  { href: 'https://www.peacefulpeakprep.com/videos', label: 'Videos' },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink-deep text-paper print:hidden">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
              Holistic, systematic preparedness for women and families — from the wild to the urban
              jungle.
            </p>
            <p className="mt-6 font-serif text-lg italic text-brass-bright">
              “Life is the extreme expedition.”
            </p>
          </div>

          <nav aria-label="Explore" className="md:col-span-2">
            <p className="eyebrow text-paper/40">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {explore.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-paper/70 transition-colors hover:text-paper">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Programs" className="md:col-span-3">
            <p className="eyebrow text-paper/40">Programs</p>
            <ul className="mt-4 space-y-2.5">
              {programs.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="eyebrow text-paper/40">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
              <li>
                <a href="tel:+19714721536" className="transition-colors hover:text-paper">
                  (971) 472-1536
                </a>
              </li>
              <li>Mon–Fri · 10am–6pm</li>
              <li>
                <a
                  href="https://www.peacefulpeakprep.com/contact-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  Instagram / TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Peaceful Peak Preparedness LLC. All rights reserved.</p>
          <p className="uppercase tracking-[0.22em]">Oregon, USA · 45.5°N 122.6°W</p>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Wordmark } from '@/components/logo'
import { links as siteLinks } from '@/lib/links'

const links = [
  { href: '/score', label: 'Peak Readiness Score' },
  { href: '/plan', label: 'Navigator’s File' },
  { href: '/drills', label: 'Drills' },
  { href: '/#method', label: 'CARES Method' },
  { href: siteLinks.main, label: 'Main Site & Packs', external: true },
]

const ctaClass =
  'inline-flex items-center justify-center rounded-full bg-magenta px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brass/40 bg-ink-deep text-paper print:hidden">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Peaceful Peak Preparedness tools — home">
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-paper/75 transition-colors hover:text-paper"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-paper/75 transition-colors hover:text-paper"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/score" className={`${ctaClass} hidden sm:inline-flex`}>
            Take the Score
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-md border border-paper/25 transition-colors hover:border-paper/60 lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-paper/10 bg-ink-deep lg:hidden">
        <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-paper/85 transition-colors hover:bg-paper/5"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-paper/85 transition-colors hover:bg-paper/5"
              >
                {link.label}
              </Link>
            ),
          )}
          <Link href="/score" onClick={() => setOpen(false)} className={`${ctaClass} mt-3`}>
            Take the Score
          </Link>
        </nav>
      </div>
    </header>
  )
}

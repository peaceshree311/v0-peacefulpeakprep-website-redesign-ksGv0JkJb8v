'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Wordmark } from '@/components/logo'
import { cn } from '@/lib/utils'

const links = [
  { href: '#method', label: 'Method' },
  { href: '#pillars', label: 'Pillars' },
  { href: '#story', label: 'Story' },
  { href: '#ecosystem', label: 'Ecosystem' },
  { href: '#fund', label: 'Fund' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 24)
      setProgress(max > 0 ? Math.min(1, y / max) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500',
        scrolled
          ? 'border-border bg-paper/85 text-ink backdrop-blur-xl'
          : 'border-transparent bg-transparent text-paper',
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-brass"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#top" aria-label="Peaceful Peak Preparedness — back to top">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium opacity-75 transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#begin"
            className="hidden rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-bright sm:inline-flex"
          >
            Start the Ascent
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={cn(
              'grid h-10 w-10 place-items-center rounded-full border transition-colors md:hidden',
              scrolled ? 'border-border' : 'border-paper/30',
            )}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-border bg-paper text-ink md:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-paper-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#begin"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-brass px-5 py-3 text-center text-sm font-semibold text-ink-deep"
          >
            Start the Ascent
          </a>
        </nav>
      </div>
    </header>
  )
}

import { Band } from '@/components/band'
import { Checklist } from '@/components/checklist'
import { Ecosystem } from '@/components/ecosystem'
import { Fund } from '@/components/fund'
import { Hero } from '@/components/hero'
import { Method } from '@/components/method'
import { Pillars } from '@/components/pillars'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Story } from '@/components/story'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brass focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-deep"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Band />
        <Method />
        <Pillars />
        <Story />
        <Ecosystem />
        <Fund />
        <Checklist />
      </main>
      <SiteFooter />
    </>
  )
}

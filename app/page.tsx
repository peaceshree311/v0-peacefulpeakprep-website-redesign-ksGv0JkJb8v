import { CaresMarquee } from '@/components/cares-marquee'
import { Checklist } from '@/components/checklist'
import { Compass } from '@/components/compass'
import { Fund } from '@/components/fund'
import { Hero } from '@/components/hero'
import { Method } from '@/components/method'
import { NextSteps } from '@/components/next-steps'
import { ScoreTeaser } from '@/components/score-teaser'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StatBand } from '@/components/stat-band'
import { Story } from '@/components/story'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-magenta focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <CaresMarquee />
        <ScoreTeaser />
        <Method />
        <Compass />
        <Checklist />
        <Story />
        <Fund />
        <StatBand />
        <NextSteps />
      </main>
      <SiteFooter />
    </>
  )
}

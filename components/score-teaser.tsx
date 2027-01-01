'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { archetypeLadder } from '@/lib/readiness'
import { cn } from '@/lib/utils'

export function ScoreTeaser() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="score"
      className="relative overflow-hidden bg-[linear-gradient(160deg,var(--asphalt)_0%,var(--teal)_100%)] py-24 text-paper sm:py-32"
    >
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-brass-bright">Peak Readiness Score · 2 minutes</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
              Find your altitude. <em className="text-brass">Then send it</em> to your sister.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-paper/70">
              Nine questions, branched for solo women, families with kids and neurodiverse households. You get a score,
              an archetype and your three next moves — no login.
            </p>
            <Link
              href="/score"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
            >
              Take the Score
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <ol className="flex flex-col-reverse border-t border-paper/15">
              {archetypeLadder.map((item, index) => (
                <li key={item.name} className="border-b border-paper/15">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-pressed={active === index}
                    className="flex w-full items-baseline gap-6 py-5 text-left"
                  >
                    <span className={cn('w-16 font-serif text-lg transition-colors', active === index ? 'text-brass-bright' : 'text-paper/30')}>
                      {item.min}
                      {index < archetypeLadder.length - 1 ? `–${archetypeLadder[index + 1].min - 1}` : '+'}
                    </span>
                    <span className="flex-1">
                      <span className={cn('block font-serif text-3xl transition-colors sm:text-4xl', active === index ? 'text-paper' : 'text-paper/45')}>
                        {item.name}
                      </span>
                      <span
                        className={cn(
                          'grid transition-[grid-template-rows,opacity] duration-500',
                          active === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <span className="overflow-hidden font-serif text-lg italic text-paper/70">“{item.line}”</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

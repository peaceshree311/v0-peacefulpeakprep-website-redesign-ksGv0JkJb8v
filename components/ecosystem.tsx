'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const tiers = [
  {
    short: 'T1 · EDC',
    label: 'Tier 1 — EDC Foundation',
    name: 'Everyday Carry',
    price: 'From $199',
    copy: 'Daily-carry essentials, sensory-safe and discreet — the layer you never leave home without.',
  },
  {
    short: 'T2 · Scout',
    label: 'Tier 2 — Mobile Scout',
    name: 'One-Bag Readiness',
    price: 'From $389',
    copy: 'Hydration, power, trauma module and stabilization tools in a single rig — ready for day journeys anywhere.',
  },
  {
    short: 'T3 · Anchor',
    label: 'Tier 3 — Parent Anchor',
    name: 'The Household Anchor',
    price: 'From $549',
    copy: 'The full family anchor system — built around your Navigator’s sensory needs and the whole household’s protocol.',
  },
]

const cardShell =
  'group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(16,36,44,0.45)]'

const cardImage =
  'absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]'

const badge =
  'absolute left-4 top-4 rounded-full bg-ink-deep/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper backdrop-blur'

export function Ecosystem() {
  const [tier, setTier] = useState(1)
  const current = tiers[tier]

  return (
    <section id="ecosystem" className="bg-paper-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-brass">The Tactical Ecosystem</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
                Three altitudes of readiness.
              </h2>
            </div>
            <p className="max-w-sm leading-relaxed text-ink-muted">
              Start at base camp or climb all the way to the summit — every tier is built to
              interlock with the last.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <article className={cn(cardShell, 'h-full md:flex-row lg:flex-col')}>
              <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[15rem] md:w-[42%] md:shrink-0 lg:aspect-[4/3] lg:min-h-0 lg:w-full">
                <Image
                  src="/images/workbook.png"
                  alt="A navy linen hardcover workbook with a gold mountain emblem resting beside a brass compass on a limestone table."
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className={cardImage}
                />
                <span className={badge}>01 — The Roadmap</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-2xl font-normal">The Peaceful Transition Workbook</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  A 30+ page tactical blueprint guided by the CARES acronym. Audit your valley,
                  stage your home security, and map a twelve-month preparedness pipeline — one
                  month at a time.
                </p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="font-serif text-xl">$49.99</span>
                  <a
                    href="https://www.peacefulpeakprep.com/courses/p/the-peaceful-transition-workbook-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    Get the workbook
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className={cn(cardShell, 'h-full md:flex-row lg:flex-col')}>
              <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[15rem] md:w-[42%] md:shrink-0 lg:aspect-[4/3] lg:min-h-0 lg:w-full">
                <Image
                  src="/images/gear.png"
                  alt="A preparedness kit arranged in a neat flat lay on walnut wood: brass flashlight, wool blanket, water bottle, compass and first aid pouch."
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className={cardImage}
                />
                <span className={badge}>02 — The Hardware</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-2xl font-normal">The Ridge-Line Array</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Gear is a burden unless it is a system. Choose your altitude:
                </p>

                <div className="mt-5 flex-1" role="group" aria-label="Choose a gear tier">
                  <div className="flex flex-wrap gap-2">
                    {tiers.map((item, index) => (
                      <button
                        key={item.short}
                        type="button"
                        onClick={() => setTier(index)}
                        aria-pressed={index === tier}
                        className={cn(
                          'rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors',
                          index === tier
                            ? 'border-ink bg-ink text-paper'
                            : 'border-border text-ink-muted hover:border-ink/40 hover:text-ink',
                        )}
                      >
                        {item.short}
                      </button>
                    ))}
                  </div>
                  <div key={current.short} className="mt-4 animate-in fade-in slide-in-from-bottom-1 duration-300">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass">
                      {current.label}
                    </p>
                    <p className="mt-1 font-serif text-lg">{current.name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{current.copy}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="font-serif text-xl">{current.price}</span>
                  <a
                    href="https://www.peacefulpeakprep.com/featured-products"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    Join the waitlist
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={200}>
            <article className={cn(cardShell, 'h-full md:flex-row lg:flex-col')}>
              <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[15rem] md:w-[42%] md:shrink-0 lg:aspect-[4/3] lg:min-h-0 lg:w-full">
                <Image
                  src="/images/summit.png"
                  alt="A winding mountain trail rising toward a sunlit summit at golden hour with three small hikers walking single-file."
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className={cardImage}
                />
                <span className={badge}>03 — The Mastery</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-2xl font-normal">Year-Round Preparedness Masterclass</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  An elite twelve-month training program: 48 video modules and the Expeditionist’s
                  Field Manual, walking every quadrant of the compass — foundations, shelter, the
                  body tactical, and peaceful journeys.
                </p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="font-serif text-xl">$997</span>
                  <a
                    href="https://www.peacefulpeakprep.com/courses"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    Join the waiting list
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

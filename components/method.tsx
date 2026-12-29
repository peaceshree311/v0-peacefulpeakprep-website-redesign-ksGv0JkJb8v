'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const steps = [
  {
    letter: 'C',
    word: 'Calm',
    tag: 'Regulate first',
    copy: 'Before any plan comes a steady breath. We borrow the de-escalation skills of frontline crisis care so a calm, strategic mind leads every next move — even when the world gets loud.',
  },
  {
    letter: 'A',
    word: 'Access',
    tag: 'Know your terrain',
    copy: 'Audit your valley. Map the people, places and systems you can actually reach — then decide where your first three minutes will take you when routine breaks.',
  },
  {
    letter: 'R',
    word: 'Resources',
    tag: 'Layered and vetted',
    copy: 'From a 72-hour water-and-light plan to the three tiers of the Ridge-Line Array — gear sized for your real life, not a bunker.',
  },
  {
    letter: 'E',
    word: 'Empowered',
    tag: 'Skills over stuff',
    copy: 'Practice, not panic-buying. Twelve months of deliberate drills turn procedures into muscle memory for every member of the household.',
  },
  {
    letter: 'S',
    word: 'Secure',
    tag: 'A protected perimeter',
    copy: 'A home that is hard to surprise and easy to defend — sensory-aware, quietly professional, and ready. The result is not fearlessness. It is peace.',
  },
]

export function Method() {
  const [active, setActive] = useState(0)

  return (
    <section id="method" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-brass">The CARES Method</p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
                Five quiet steps from <em className="italic">panic</em> to protocol.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink-muted">
                Preparedness is not a bunker or a bug-out bag. It is a sequence — practiced until it
                feels like second nature. Select a step to see how the system works.
              </p>
              <div className="mt-8 hidden items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-muted lg:flex">
                <span className="h-px w-10 bg-brass" aria-hidden="true" />
                Tap a letter to explore
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <ul className="border-t border-border">
                {steps.map((step, index) => {
                  const open = index === active
                  return (
                    <li key={step.letter} className="border-b border-border">
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-expanded={open}
                        aria-controls={`cares-panel-${step.letter}`}
                        className="group flex w-full items-center gap-5 py-5 text-left sm:gap-8"
                      >
                        <span
                          className={cn(
                            'w-8 font-serif text-4xl font-light leading-none transition-colors duration-300 sm:w-10 sm:text-5xl',
                            open ? 'text-brass' : 'text-ink/35 group-hover:text-ink/60',
                          )}
                        >
                          {step.letter}
                        </span>
                        <span className="flex-1">
                          <span
                            className={cn(
                              'block font-serif text-2xl transition-colors duration-300 sm:text-3xl',
                              open ? 'text-ink' : 'text-ink/70',
                            )}
                          >
                            {step.word}
                          </span>
                          <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                            {step.tag}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg leading-none transition-all duration-500',
                            open
                              ? 'rotate-45 border-brass bg-brass text-ink-deep'
                              : 'border-border text-ink-muted',
                          )}
                        >
                          +
                        </span>
                      </button>
                      <div
                        id={`cares-panel-${step.letter}`}
                        className={cn(
                          'grid transition-all duration-500 ease-out',
                          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-xl pb-6 pl-13 leading-relaxed text-ink-muted sm:pl-18 sm:text-lg">
                            {step.copy}
                          </p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

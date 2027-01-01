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
    copy: 'From a 72-hour water-and-light plan to layered, vetted gear sized for your real life, not a bunker.',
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
              <p className="eyebrow text-ink-muted">The CARES Method</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-[-0.015em] text-balance sm:text-5xl">
                Five quiet steps from{' '}
                <em className="text-teal underline decoration-brass decoration-2 underline-offset-[0.2em]">panic</em> to
                protocol.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink-muted">
                Preparedness is not a bunker or a bug-out bag. It is a sequence — practiced until it feels like second
                nature. Select a step to see how the system works.
              </p>
              <div className="eyebrow mt-8 hidden items-center gap-3 text-ink-muted lg:flex">
                <span className="h-px w-10 bg-brass" aria-hidden="true" />
                Select a letter to explore
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <ul className="flex flex-col gap-3">
                {steps.map((step, index) => {
                  const open = index === active
                  return (
                    <li
                      key={step.letter}
                      className={cn(
                        'rounded-2xl border bg-card transition-shadow duration-500',
                        open
                          ? 'border-brass/60 shadow-[0_18px_40px_-20px_rgba(28,31,34,0.35)]'
                          : 'border-border shadow-[0_1px_2px_rgba(28,31,34,0.06)]',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActive(open ? -1 : index)}
                        aria-expanded={open}
                        aria-controls={`cares-panel-${step.letter}`}
                        className="group flex w-full items-center gap-5 px-5 py-5 text-left sm:gap-7 sm:px-7"
                      >
                        <span
                          className={cn(
                            'w-10 font-serif text-5xl leading-none transition-colors duration-300 sm:w-14 sm:text-6xl',
                            open ? 'text-teal' : 'text-ink/30 group-hover:text-ink/55',
                          )}
                        >
                          {step.letter}
                        </span>
                        <span className="flex-1">
                          <span className="block font-serif text-2xl text-ink sm:text-3xl">{step.word}</span>
                          <span className="eyebrow mt-1 block text-ink-muted">{step.tag}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid h-9 w-9 shrink-0 place-items-center rounded-full text-xl leading-none transition-all duration-500',
                            open ? 'rotate-45 bg-brass text-ink-deep' : 'bg-teal text-paper group-hover:bg-ink',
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
                          <p className="max-w-xl px-5 pb-6 leading-relaxed text-ink-muted sm:pl-[5.75rem] sm:pr-7 sm:text-lg">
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

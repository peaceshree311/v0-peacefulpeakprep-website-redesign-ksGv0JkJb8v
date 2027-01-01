'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { links } from '@/lib/links'
import { cn } from '@/lib/utils'

const items = [
  'Name the three disruptions most likely to hit our household',
  'Set a family meeting point and a text-first contact',
  'Stage water, light and power for 72 hours',
  'Build a Navigator’s File for each child',
  'Choose one skill to practice this month',
]

const messages = [
  'Five lines stand between you and a calmer plan.',
  'Base camp is taking shape.',
  'Momentum on the trail.',
  'Halfway to the ridge.',
  'The summit is in view.',
  'Ready for the ascent.',
]

const radius = 34
const circumference = 2 * Math.PI * radius

export function Checklist() {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false))
  const count = checked.filter(Boolean).length

  function toggle(index: number) {
    setChecked((previous) => previous.map((value, i) => (i === index ? !value : value)))
  }

  return (
    <section id="base-camp" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-border bg-white/60 p-6 shadow-[0_24px_60px_-30px_rgba(28,31,34,0.35)] sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-ink-muted">5-Line Base Camp Checklist · Free</p>
                <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
                  Your first five lines.
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-ink-muted">
                  Try the checklist right here. Tick what is already true — the ring keeps your
                  altitude honest.
                </p>

                <div className="mt-8 flex items-center gap-5">
                  <div className="relative h-24 w-24 shrink-0">
                    <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
                      <circle cx="40" cy="40" r={radius} fill="none" stroke="currentColor" strokeWidth="3" className="text-ink/10" />
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="text-brass transition-[stroke-dashoffset] duration-700 ease-out"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference * (1 - count / items.length)}
                      />
                    </svg>
                    <span className="absolute inset-0 grid place-items-center font-serif text-2xl">
                      <span className="flex items-baseline">
                        {count}
                        <span className="text-base text-ink-muted">/{items.length}</span>
                        <span className="sr-only"> of {items.length} complete</span>
                      </span>
                    </span>
                  </div>
                  <p role="status" className="font-serif text-xl leading-snug text-ink">
                    {messages[count]}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/plan"
                    className="inline-flex items-center rounded-full bg-magenta px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
                  >
                    Build your full Navigator’s File
                  </Link>
                  <a
                    href={links.kit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-ink/25 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink/60"
                  >
                    Start the free 7-day course
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <fieldset>
                  <legend className="sr-only">Base camp checklist</legend>
                  <div className="space-y-3">
                    {items.map((item, index) => (
                      <label
                        key={item}
                        className="flex cursor-pointer items-start gap-4 rounded-xl border border-border bg-paper px-5 py-4 transition-colors hover:border-brass/70 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brass"
                      >
                        <input
                          type="checkbox"
                          checked={checked[index]}
                          onChange={() => toggle(index)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors duration-300',
                            checked[index]
                              ? 'border-brass bg-brass text-ink-deep'
                              : 'border-ink/25 bg-transparent',
                          )}
                        >
                          {checked[index] && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                        </span>
                        <span
                          className={cn(
                            'text-sm leading-relaxed transition-colors sm:text-base',
                            checked[index]
                              ? 'text-ink-muted line-through decoration-ink/25'
                              : 'text-ink',
                          )}
                        >
                          {item}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

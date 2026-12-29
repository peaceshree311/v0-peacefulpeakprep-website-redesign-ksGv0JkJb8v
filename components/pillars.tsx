'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const pillars = [
  {
    key: 'N',
    dir: 'North',
    name: 'Knowledge',
    angle: 0,
    position: 'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2',
    copy: 'The wisdom to accept what cannot be controlled. Study your landscape — seasons, systems and risks — before it changes on you.',
  },
  {
    key: 'E',
    dir: 'East',
    name: 'Self-Reliance',
    angle: 90,
    position: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2',
    copy: 'The courage to change what can be. Water, power, shelter, signal — competence that begins with your own two hands.',
  },
  {
    key: 'S',
    dir: 'South',
    name: 'Resilience',
    angle: 180,
    position: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
    copy: 'Steadiness under load. Routines, drills and rest that let a household keep its shape when the world gets loud.',
  },
  {
    key: 'W',
    dir: 'West',
    name: 'Community',
    angle: 270,
    position: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2',
    copy: 'No one summits alone. A trusted circle of neighbors, family and fellow Navigators who show up — and know your plan.',
  },
]

export function Pillars() {
  const [activeKey, setActiveKey] = useState('N')
  const current = pillars.find((pillar) => pillar.key === activeKey) ?? pillars[0]

  return (
    <section id="pillars" className="relative overflow-hidden bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-brass-bright">The Four Pillars</p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
                A compass, not a checklist.
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative mx-auto mt-12 aspect-square w-full max-w-[21rem] sm:max-w-[23rem]">
                <div aria-hidden="true" className="absolute inset-0 rounded-full border border-paper/15" />
                <div aria-hidden="true" className="absolute inset-7 rounded-full border border-paper/10" />

                <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  {Array.from({ length: 60 }).map((_, index) => (
                    <line
                      key={index}
                      x1="100"
                      y1="4"
                      x2="100"
                      y2={index % 5 === 0 ? 12 : 8}
                      stroke="currentColor"
                      strokeWidth="0.7"
                      className="text-paper/35"
                      transform={`rotate(${index * 6} 100 100)`}
                    />
                  ))}
                  <g
                    className="transition-transform duration-700 ease-out"
                    style={{ transform: `rotate(${current.angle}deg)`, transformOrigin: '100px 100px' }}
                  >
                    <path d="M100 22 L106 100 L100 100 Z" fill="var(--brass-bright)" />
                    <path d="M100 178 L94 100 L100 100 Z" fill="var(--paper)" opacity="0.35" />
                    <line x1="94" y1="100" x2="106" y2="100" stroke="var(--paper)" strokeWidth="1" opacity="0.35" />
                  </g>
                  <circle cx="100" cy="100" r="5.5" fill="var(--ink-deep)" stroke="var(--brass-bright)" strokeWidth="1.5" />
                </svg>

                <div className="pointer-events-none absolute inset-x-0 top-[64%] flex flex-col items-center gap-1 px-10 text-center">
                  <span className="eyebrow text-brass-bright">{current.dir}</span>
                  <span key={current.name} className="font-serif text-2xl font-light sm:text-3xl">
                    {current.name}
                  </span>
                </div>

                {pillars.map((pillar) => {
                  const selected = pillar.key === activeKey
                  return (
                    <button
                      key={pillar.key}
                      type="button"
                      onClick={() => setActiveKey(pillar.key)}
                      aria-pressed={selected}
                      aria-label={`${pillar.dir} — ${pillar.name}`}
                      className={cn(
                        'absolute grid h-11 w-11 place-items-center rounded-full border text-sm font-semibold transition-all duration-300',
                        pillar.position,
                        selected
                          ? 'scale-105 border-brass-bright bg-brass-bright text-ink-deep'
                          : 'border-paper/25 bg-ink text-paper/70 hover:border-paper/60 hover:text-paper',
                      )}
                    >
                      {pillar.key}
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={200}>
              <div key={current.key} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <p className="eyebrow text-paper/45">
                  Pillar {String(pillars.findIndex((pillar) => pillar.key === activeKey) + 1).padStart(2, '0')} / 04
                </p>
                <h3 className="mt-3 font-serif text-3xl font-light sm:text-4xl">{current.name}</h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-paper/70">{current.copy}</p>
              </div>

              <ul className="mt-10 divide-y divide-paper/10 border-y border-paper/10">
                {pillars.map((pillar) => (
                  <li key={pillar.key}>
                    <button
                      type="button"
                      onClick={() => setActiveKey(pillar.key)}
                      aria-pressed={pillar.key === activeKey}
                      className="flex w-full items-baseline justify-between gap-4 py-3.5 text-left"
                    >
                      <span
                        className={cn(
                          'font-serif text-xl transition-colors duration-300',
                          pillar.key === activeKey ? 'text-brass-bright' : 'text-paper/55 hover:text-paper',
                        )}
                      >
                        {pillar.name}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-paper/40">
                        {pillar.dir}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <p className="mt-8 max-w-md font-serif text-lg italic leading-relaxed text-paper/65">
                “The wisdom to accept. The courage to change. The resilience to know the difference.”
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

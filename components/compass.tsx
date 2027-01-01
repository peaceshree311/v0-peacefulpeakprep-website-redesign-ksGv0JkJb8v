'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const pillars = [
  {
    name: 'Knowledge',
    direction: 'North',
    bearing: 0,
    copy: 'Know the terrain, the risks and the systems around you before you ever need them.',
  },
  {
    name: 'Self-Reliance',
    direction: 'East',
    bearing: 90,
    copy: 'Skills and supplies that keep your household steady while help is still on its way.',
  },
  {
    name: 'Resilience',
    direction: 'South',
    bearing: 180,
    copy: 'Recover your rhythm — body, mind and routine — after the disruption passes.',
  },
  {
    name: 'Community',
    direction: 'West',
    bearing: 270,
    copy: 'The people who answer when you text. Build the circle long before the storm.',
  },
]

const ticks = Array.from({ length: 72 }, (_, index) => index * 5)

export function Compass() {
  const [active, setActive] = useState(0)
  const [angle, setAngle] = useState(0)

  function select(index: number) {
    const target = pillars[index].bearing
    const current = ((angle % 360) + 360) % 360
    const delta = ((target - current + 540) % 360) - 180
    setAngle(angle + delta)
    setActive(index)
  }

  return (
    <section id="pillars" className="relative overflow-hidden bg-teal py-24 text-paper sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-brass">The Four Pillars</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-[-0.015em] text-balance sm:text-5xl">
              A compass, not a checklist.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-paper/80">
              Four bearings keep a household oriented when the map stops making sense. Choose a pillar and watch the
              needle settle.
            </p>

            <div role="group" aria-label="The four pillars" className="mt-8 flex flex-col gap-3">
              {pillars.map((pillar, index) => {
                const open = index === active
                return (
                  <button
                    key={pillar.name}
                    type="button"
                    onClick={() => select(index)}
                    onMouseEnter={() => select(index)}
                    aria-pressed={open}
                    className={cn(
                      'rounded-2xl border px-5 py-4 text-left transition-colors duration-300',
                      open ? 'border-brass bg-ink-deep/40' : 'border-paper/20 hover:border-paper/50',
                    )}
                  >
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="font-serif text-xl">{pillar.name}</span>
                      <span className={cn('eyebrow', open ? 'text-brass' : 'text-paper/60')}>
                        {pillar.direction} · {String(pillar.bearing).padStart(3, '0')}°
                      </span>
                    </span>
                    <span
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-500',
                        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-3 text-sm leading-relaxed text-paper/80">{pillar.copy}</span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <div className="mx-auto w-full max-w-md">
              <svg viewBox="0 0 400 400" role="img" aria-label={`Compass needle pointing ${pillars[active].direction}`} className="w-full">
                <circle cx="200" cy="200" r="188" fill="var(--asphalt)" fillOpacity="0.35" stroke="var(--gold)" strokeOpacity="0.55" />
                <circle cx="200" cy="200" r="132" fill="none" stroke="var(--mist)" strokeOpacity="0.15" />
                {ticks.map((tick) => {
                  const major = tick % 90 === 0
                  const mid = tick % 15 === 0
                  return (
                    <line
                      key={tick}
                      x1="200"
                      y1="14"
                      x2="200"
                      y2={major ? 38 : mid ? 30 : 24}
                      stroke={major ? 'var(--gold)' : 'var(--mist)'}
                      strokeOpacity={major ? 1 : mid ? 0.6 : 0.3}
                      strokeWidth={major ? 2 : 1}
                      transform={`rotate(${tick} 200 200)`}
                    />
                  )
                })}
                {pillars.map((pillar) => (
                  <text
                    key={pillar.direction}
                    x={200 + Math.sin((pillar.bearing * Math.PI) / 180) * 104}
                    y={200 - Math.cos((pillar.bearing * Math.PI) / 180) * 104}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="var(--mist)"
                    fillOpacity={pillar.bearing === pillars[active].bearing ? 1 : 0.55}
                    className="font-mono"
                    fontSize="20"
                    fontWeight="500"
                  >
                    {pillar.direction[0]}
                  </text>
                ))}
                <g
                  style={{
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: '200px 200px',
                    transition: 'transform 1100ms cubic-bezier(0.34, 1.4, 0.64, 1)',
                  }}
                >
                  <g className="motion-safe:animate-[needle-sway_5s_ease-in-out_infinite]" style={{ transformOrigin: '200px 200px' }}>
                    <polygon points="200,58 214,200 186,200" fill="var(--gold)" />
                    <polygon points="200,342 214,200 186,200" fill="var(--mist)" fillOpacity="0.45" />
                  </g>
                </g>
                <circle cx="200" cy="200" r="11" fill="var(--asphalt)" stroke="var(--gold)" strokeWidth="2" />
              </svg>
              <p className="eyebrow mt-4 text-center text-brass" aria-live="polite">
                {pillars[active].name} · {pillars[active].direction}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <figure className="mx-auto mt-20 max-w-3xl px-5 text-center">
          <blockquote className="font-serif text-2xl italic leading-relaxed text-balance text-paper sm:text-3xl">
            “The wisdom to accept. The courage to change. The resilience to know the difference.”
          </blockquote>
        </figure>
      </Reveal>
    </section>
  )
}

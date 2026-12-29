'use client'

import Image from 'next/image'
import { useState, type PointerEvent as ReactPointerEvent } from 'react'
import { ElevationField } from '@/components/elevation-field'

const stats = [
  { label: 'Years in crisis care', value: '10+' },
  { label: 'Months to mastery', value: '12' },
  { label: 'Tiers of ready gear', value: '3' },
]

export function Hero() {
  const [reading, setReading] = useState({ elev: 2680, bearing: 312 })

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const ny = 1 - Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    setReading({
      elev: Math.round(1680 + ny * 2500),
      bearing: Math.round(nx * 359),
    })
  }

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-deep text-paper"
    >
      <ElevationField className="absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(110%_90%_at_72%_8%,transparent_30%,rgba(8,18,22,0.78)_100%)]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-8 pt-28 sm:px-8 lg:px-10 lg:pt-32">
        <div className="flex items-center justify-between gap-4 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">
          <p className="eyebrow text-brass-bright">Peaceful Peak Preparedness · Oregon</p>
          <p className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-paper/60 sm:flex">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brass-bright opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass-bright" />
            </span>
            Live terrain · 45.5°N 122.6°W
          </p>
        </div>

        <div className="mt-10 grid flex-1 items-center gap-10 lg:mt-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[2.9rem] font-light leading-[1.02] tracking-[-0.02em] text-balance motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-1000 sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
              Transform panic
              <br />
              into <em className="italic text-brass-bright">purpose</em>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/75 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-150 motion-safe:duration-1000 sm:text-lg">
              A holistic, systematic blueprint for women and families. The CARES method turns anxiety
              into action — so preparedness becomes a source of peace, never panic.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-300 motion-safe:duration-1000">
              <a
                href="#ecosystem"
                className="inline-flex items-center rounded-full bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-bright"
              >
                Begin the Ascent
              </a>
              <a
                href="#method"
                className="inline-flex items-center rounded-full border border-paper/25 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper/60 hover:bg-paper/5"
              >
                Explore the Method
              </a>
            </div>

            <dl className="mt-10 hidden max-w-lg grid-cols-3 gap-6 border-t border-paper/15 pt-6 sm:grid">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-serif text-3xl font-light text-paper">{stat.value}</dd>
                  <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/50">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="relative ml-auto w-[min(100%,26rem)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:delay-200 motion-safe:duration-1000">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-3xl border border-brass/30">
                <Image
                  src="/images/hero-vista.png"
                  alt="A woman in an ivory coat stands on a quiet mountain ridge at dawn, layered mist in the valleys behind her."
                  fill
                  priority
                  sizes="(min-width: 1024px) 26rem, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 via-transparent to-transparent"
                />
              </div>
              <div className="absolute -left-10 bottom-10 rounded-2xl border border-paper/15 bg-ink-deep/80 px-5 py-4 backdrop-blur-md">
                <p className="eyebrow text-brass-bright">Live telemetry</p>
                <p className="mt-2 font-serif text-2xl text-paper">
                  Elev {reading.elev.toLocaleString('en-US')} ft
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-paper/55">
                  Bearing {String(reading.bearing).padStart(3, '0')}°
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between gap-6 lg:mt-6">
          <a
            href="#method"
            className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-paper/60 transition-colors hover:text-paper"
          >
            <span className="block h-10 w-px overflow-hidden bg-paper/20" aria-hidden="true">
              <span className="block h-full w-px animate-cue bg-brass-bright" />
            </span>
            Scroll to descend
          </a>
          <p className="max-w-[16rem] text-right font-serif text-sm italic text-paper/55">
            “Life is the extreme expedition.”
          </p>
        </div>
      </div>
    </section>
  )
}

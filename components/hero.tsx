import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ElevationField } from '@/components/elevation-field'

const stats = [
  { value: '10+', label: 'Years in crisis care' },
  { value: '5', label: 'Steps in CARES' },
  { value: '72', label: 'Hours first milestone' },
]

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-deep text-paper">
      <ElevationField className="absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_20%,rgba(24,68,77,0.75),transparent_70%),radial-gradient(60%_50%_at_0%_100%,rgba(24,68,77,0.55),transparent_70%),radial-gradient(110%_90%_at_50%_0%,transparent_40%,rgba(28,31,34,0.9)_100%)]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-20 pt-32 sm:px-8 lg:px-10">
        <p className="eyebrow absolute right-5 top-28 flex items-center gap-2 text-brass sm:right-8 lg:right-10">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brass motion-safe:animate-pulse" />
          Live terrain · 45.5°N 122.6°W
        </p>

        <div className="grid items-center gap-16 pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brass motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">
              Peaceful Peak Preparedness · Tools Hub
            </p>
            <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.1] text-balance motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-1000 sm:text-6xl lg:text-[4.25rem]">
              Transform panic
              <br />
              into <em className="text-brass">purpose.</em>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/80 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-150 motion-safe:duration-1000 sm:text-lg">
              Two free tools and one method. Find your readiness altitude, build a Navigator’s File your whole
              household can use, and follow the CARES steps from anxiety to action.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-300 motion-safe:duration-1000">
              <Link
                href="/score"
                className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
              >
                Take the Peak Readiness Score
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/plan"
                className="inline-flex items-center rounded-full border border-paper/30 px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:border-paper/70 hover:bg-paper/5"
              >
                Build your Navigator’s File
              </Link>
            </div>

            <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-brass/30 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-serif text-3xl text-paper sm:text-4xl">{stat.value}</span>
                    <span aria-hidden="true" className="eyebrow mt-2 block text-paper/60">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm lg:ml-auto lg:mr-0 lg:max-w-[26rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-full border border-brass/50"
              />
              <div className="relative aspect-[5/6] overflow-hidden rounded-t-full motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:delay-200 motion-safe:duration-1000">
                <Image
                  src="/images/hero-overlook.jpg"
                  alt="Two hikers in backpacks, seen from behind, look out over misty forested mountains."
                  fill
                  priority
                  sizes="(min-width: 1024px) 26rem, 24rem"
                  className="object-cover object-[92%_50%]"
                />
              </div>
              <div className="absolute -bottom-6 left-0 rounded-xl border border-brass/50 bg-ink-deep/95 px-5 py-4 shadow-xl shadow-black/40 lg:-left-8">
                <p className="eyebrow flex items-center gap-2 text-brass">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brass motion-safe:animate-pulse" />
                  Live telemetry
                </p>
                <p className="eyebrow mt-2 text-paper/80">Elev 3,814 ft · Bearing 162°</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

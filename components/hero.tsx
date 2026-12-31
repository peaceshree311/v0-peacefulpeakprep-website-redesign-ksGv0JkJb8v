import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ElevationField } from '@/components/elevation-field'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-deep text-paper">
      <ElevationField className="absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(110%_90%_at_72%_8%,transparent_30%,rgba(28,31,34,0.85)_100%)]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-16 pt-32 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brass motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">
              Peaceful Peak Preparedness · Tools Hub
            </p>
            <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.08] text-balance motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-1000 sm:text-6xl lg:text-[4.25rem]">
              Transform panic
              <br />
              into <span className="text-brass">purpose.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/80 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-150 motion-safe:duration-1000 sm:text-lg">
              Two free tools and one method. Find your readiness altitude, build a Navigator’s File your whole
              household can use, and follow the CARES steps from anxiety to action.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-300 motion-safe:duration-1000">
              <Link
                href="/score"
                className="inline-flex items-center gap-2 rounded-md bg-magenta px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
              >
                Take the Peak Readiness Score
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/plan"
                className="inline-flex items-center rounded-md border border-paper/30 px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:border-paper/70 hover:bg-paper/5"
              >
                Build your Navigator’s File
              </Link>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative ml-auto aspect-[4/5] w-[min(100%,25rem)] overflow-hidden rounded-lg border border-brass/50 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:delay-200 motion-safe:duration-1000">
              <Image
                src="/images/hero-vista.png"
                alt="A woman in an ivory coat stands on a quiet mountain ridge at dawn, layered mist in the valleys behind her."
                fill
                priority
                sizes="25rem"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

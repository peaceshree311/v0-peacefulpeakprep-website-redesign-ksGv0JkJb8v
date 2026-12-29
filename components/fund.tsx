import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Fund() {
  return (
    <section id="fund" className="relative overflow-hidden bg-ink text-paper">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-0 hidden select-none font-serif text-[17rem] font-light leading-none text-paper/[0.045] lg:block"
      >
        pRyce
      </span>

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-brass-bright">Give · The pRyce-less Navigator Fund</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
                No Navigator is left behind in the chaos.
              </h2>
              <p className="mt-6 max-w-xl leading-relaxed text-paper/70 sm:text-lg">
                Named for Pryce, the original Navigator. The fund bridges traditional preparedness
                and the unique sensory needs of neurodiverse families — providing workbooks, safety
                technology and sensory-resilience training for households carrying the “unseen
                load.”
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={140}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-paper/10 bg-ink-deep/60 p-6">
                  <dt className="font-serif text-4xl font-light text-brass-bright">$50</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-paper/70">
                    funds a Navigator’s File for a low-income family.
                  </dd>
                </div>
                <div className="rounded-2xl border border-paper/10 bg-ink-deep/60 p-6">
                  <dt className="font-serif text-4xl font-light text-brass-bright">$100</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-paper/70">
                    provides a sensory-safe EDC kit for a special-needs child.
                  </dd>
                </div>
              </dl>
              <a
                href="https://www.peacefulpeakprep.com/donate"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-brass-bright/60 px-6 py-3 text-sm font-semibold text-brass-bright transition-colors hover:bg-brass-bright hover:text-ink-deep"
              >
                Support the fund
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

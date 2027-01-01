import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { links } from '@/lib/links'

const gifts = [
  {
    amount: '$50',
    body: 'Funds a Navigator’s File and guided walkthrough for a low-income family.',
  },
  {
    amount: '$100',
    body: 'Adds sensory-aware workbook materials and a 72-hour starter kit for a neurodiverse household.',
  },
]

export function Fund() {
  return (
    <section id="fund" className="relative overflow-hidden bg-teal py-24 text-paper sm:py-32">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-6 select-none font-serif text-[clamp(8rem,26vw,22rem)] italic leading-none text-paper/[0.05]"
      >
        pRyce
      </span>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-brass">Give · The pRyce-less Navigator Fund</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.15] text-balance sm:text-5xl">
              No Navigator is left behind in the chaos.
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-paper/80 sm:text-lg">
              Named for Pryce, the original Navigator. The fund bridges traditional preparedness and the unique sensory
              needs of neurodiverse families — providing workbooks, safety planning and support at no price to the
              families who need it most.
            </p>
            <a
              href={links.main}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
            >
              Support the fund
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="lg:col-span-6">
            <dl className="grid gap-5 sm:grid-cols-2">
              {gifts.map((gift, index) => (
                <Reveal key={gift.amount} delay={index * 100}>
                  <div className="h-full rounded-2xl border border-paper/20 bg-ink-deep/35 p-7">
                    <dt className="font-serif text-5xl text-brass">{gift.amount}</dt>
                    <dd className="mt-4 leading-relaxed text-paper/80">{gift.body}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

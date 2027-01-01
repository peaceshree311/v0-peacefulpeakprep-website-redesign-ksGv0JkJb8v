import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { links } from '@/lib/links'

const steps = [
  {
    kicker: 'Free · 7 days',
    title: 'Base Camp',
    body: 'One five-minute lesson and one small task a day, delivered to your inbox.',
    cta: 'Join Base Camp',
    href: links.kit,
  },
  {
    kicker: 'Main site',
    title: 'Packs & Workbook',
    body: 'Vetted gear packs and the Peaceful Transition Workbook, ready when you are.',
    cta: 'Shop the main site',
    href: links.main,
  },
]

export function NextSteps() {
  return (
    <section id="next-steps" className="bg-paper pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="eyebrow text-ink-muted">Next steps</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.15] text-balance text-ink sm:text-5xl">
            Keep climbing, one quiet step at a time.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 100}>
              <a
                href={step.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-3xl border border-paper/10 bg-ink-deep p-8 text-paper shadow-[0_24px_60px_-30px_rgba(28,31,34,0.6)] transition-colors hover:border-brass sm:p-10"
              >
                <p className="eyebrow text-brass">{step.kicker}</p>
                <h3 className="mt-4 font-serif text-3xl">{step.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-paper/70">{step.body}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper">
                  {step.cta}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { ScoreRing } from '@/components/score-ring'
import { ShareActions } from '@/components/share-actions'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { archetypeLadder, decodeResult, households } from '@/lib/readiness'
import { cn } from '@/lib/utils'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const result = decodeResult(id)
  if (!result) return { title: 'Readiness Score' }
  const title = `${result.archetype.name}, ${result.score}/10 — ${result.archetype.line}`
  return {
    title,
    description: 'Take the 2-minute Peak Readiness Score and find your household’s next three moves.',
    openGraph: { title },
    twitter: { card: 'summary_large_image', title },
  }
}

export default async function ResultPage({ params }: Props) {
  const { id } = await params
  const result = decodeResult(id)
  if (!result) notFound()

  const household = households.find((item) => item.id === result.household)

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="relative overflow-hidden bg-ink-deep pb-20 pt-32 text-paper sm:pt-40">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
            <div className="flex justify-center lg:col-span-5 lg:justify-start">
              <ScoreRing score={result.score} />
            </div>
            <div className="lg:col-span-7">
              <p className="eyebrow text-brass-bright">Peak Readiness · {household?.label}</p>
              <h1 className="mt-4 font-serif text-5xl font-light leading-none tracking-[-0.02em] sm:text-7xl">
                {result.archetype.name}
              </h1>
              <p className="mt-4 font-serif text-2xl font-light italic text-paper/80 sm:text-3xl">
                “{result.archetype.line}”
              </p>

              <ol className="mt-8 flex flex-wrap gap-2" aria-label="Archetype ladder">
                {archetypeLadder.map((item) => (
                  <li
                    key={item.name}
                    className={cn(
                      'rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]',
                      item.name === result.archetype.name
                        ? 'border-brass-bright bg-brass-bright text-ink-deep'
                        : 'border-paper/15 text-paper/50',
                    )}
                  >
                    {item.name}
                  </li>
                ))}
              </ol>

              <div className="mt-10">
                <ShareActions
                  text={`I'm a ${result.archetype.name} (${result.score}/10) on the Peak Readiness Score. What are you?`}
                  imagePath={`/score/${id}/opengraph-image`}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-5">
              <p className="eyebrow text-brass">By pillar</p>
              <h2 className="mt-4 font-serif text-3xl font-light leading-tight sm:text-4xl">Where your altitude comes from</h2>
              <ul className="mt-8 flex flex-col gap-5">
                {result.pillars.map((item) => (
                  <li key={item.pillar}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-semibold">
                        <span className="mr-2 font-serif text-lg text-brass">{item.pillar}</span>
                        {item.name}
                      </span>
                      <span className="text-ink-muted">{Math.round(item.value * 100)}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
                      <div className="h-full rounded-full bg-ink" style={{ width: `${Math.max(item.value * 100, 3)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow text-brass">Your next three moves</p>
              <ol className="mt-6 flex flex-col gap-4">
                {result.steps.map((step, index) => (
                  <li key={step.title}>
                    <Link
                      href={step.href}
                      className="group flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brass"
                    >
                      <span className="font-serif text-3xl font-light text-brass">{index + 1}</span>
                      <span className="flex-1">
                        <span className="block font-serif text-xl sm:text-2xl">{step.title}</span>
                        <span className="mt-2 block leading-relaxed text-ink-muted">{step.body}</span>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                          {step.cta}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
              <Link href="/score" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Retake the score
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

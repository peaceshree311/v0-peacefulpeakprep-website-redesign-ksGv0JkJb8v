'use client'

import { useEffect, useRef } from 'react'
import { Award, RotateCcw } from 'lucide-react'
import { navigatorTitle, QUALITY_LABEL, resolvePath, scorePath, type ResolvedEntry } from '@/lib/drills/engine'
import { CARES_LABEL, type CaresStep, type PathEntry, type Scenario } from '@/lib/drills/types'
import { cn } from '@/lib/utils'

function focusStep(entries: ResolvedEntry[]): CaresStep {
  const missed = entries.filter(({ choice }) => choice.quality !== 'steady')
  const source = missed.length > 0 ? missed : entries
  const counts = new Map<CaresStep, number>()
  for (const { step } of source) counts.set(step.cares, (counts.get(step.cares) ?? 0) + 1)
  let best: CaresStep = source[0]?.step.cares ?? 'C'
  let bestCount = 0
  counts.forEach((count, key) => {
    if (count > bestCount) {
      best = key
      bestCount = count
    }
  })
  return best
}

export function Results({
  scenario,
  path,
  previousPath,
  onReplay,
  onHub,
}: {
  scenario: Scenario
  path: PathEntry[]
  previousPath: PathEntry[] | null
  onReplay: () => void
  onHub: () => void
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => headingRef.current?.focus(), [])

  const entries = resolvePath(scenario, path)
  const { score, max } = scorePath(entries)
  const title = navigatorTitle(entries)
  const strong = entries.filter(({ choice }) => choice.quality === 'steady')
  const steeper = entries.filter(({ choice }) => choice.quality !== 'steady')
  const focus = focusStep(entries)

  const previousEntries = previousPath ? resolvePath(scenario, previousPath) : []
  const previousScore = previousEntries.length > 0 ? scorePath(previousEntries) : null
  const rows = Math.max(entries.length, previousEntries.length)

  return (
    <section aria-labelledby="results-heading" className="flex flex-col gap-10">
      <div className="overflow-hidden rounded-2xl border border-brass/30 bg-ink-deep p-6 text-paper sm:p-10">
        <p className="eyebrow text-brass">{scenario.title} &middot; complete</p>
        <h2
          id="results-heading"
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 font-serif text-4xl leading-tight text-balance outline-none sm:text-5xl"
        >
          {title}
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="font-serif text-5xl text-brass-bright">
            {score}
            <span className="ml-1 text-xl text-paper/60">/ {max}</span>
          </p>
          <p className="flex items-center gap-2.5 rounded-full border border-brass/50 px-4 py-2 text-sm text-paper">
            <Award className="h-4 w-4 text-brass-bright" aria-hidden="true" />
            Badge earned: {scenario.title}
          </p>
        </div>
        {previousScore && (
          <p className="mt-4 text-sm text-paper/70">
            Last run: {previousScore.score} / {previousScore.max}. Every run teaches a different path.
          </p>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-border p-6">
          <p className="eyebrow text-ink-muted">What you handled well</p>
          {strong.length > 0 ? (
            <ul className="mt-4 flex flex-col gap-4">
              {strong.map(({ step, choice }) => (
                <li key={`${step.id}-${choice.id}`} className="text-sm leading-relaxed">
                  <span className="block font-medium text-ink">{choice.label}</span>
                  {choice.why && <span className="mt-1 block text-ink-muted">{choice.why}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              You showed up and tried it, which is the whole point of practice. Next run, pick the move that
              feels a little calmer.
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-border p-6">
          <p className="eyebrow text-ink-muted">What could be steadier</p>
          {steeper.length > 0 ? (
            <ul className="mt-4 flex flex-col gap-4">
              {steeper.map(({ step, choice }) => (
                <li key={`${step.id}-${choice.id}`} className="text-sm leading-relaxed">
                  <span className="block text-ink-muted">You chose: {choice.label}</span>
                  <span className="mt-1 block font-medium text-ink">Try: {step.steadier}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Every move was a steady one. Try the other branches to see how the story changes.
            </p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-brass/50 bg-paper-deep p-6 sm:p-8">
        <p className="eyebrow text-ink-muted">Your CARES focus</p>
        <p className="mt-3 font-serif text-3xl leading-tight">
          <span className="mr-3 text-brass">{focus}</span>
          {CARES_LABEL[focus].name}
        </p>
        <p className="mt-2 max-w-xl leading-relaxed text-ink-muted">{CARES_LABEL[focus].line}</p>
      </div>

      {scenario.reflection && (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border p-6">
            <p className="eyebrow text-ink-muted">Your usual move</p>
            <p className="mt-3 leading-relaxed">{scenario.reflection.usualMove}</p>
          </div>
          <div className="rounded-2xl bg-teal p-6 text-paper">
            <p className="eyebrow text-brass-bright">A move that may help more</p>
            <p className="mt-3 leading-relaxed">{scenario.reflection.betterMove}</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">{scenario.reflection.why}</p>
            <p className="mt-4 border-t border-paper/20 pt-4 text-sm leading-relaxed">
              <span className="eyebrow mr-2 text-brass-bright">Try this today</span>
              {scenario.reflection.action}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-border p-6 sm:p-8">
        <p className="eyebrow text-ink-muted">Take it with you</p>
        <ul className="mt-4 flex flex-col gap-3">
          {scenario.takeaways.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {previousEntries.length > 0 && (
        <div className="rounded-2xl border border-border p-6 sm:p-8">
          <p className="eyebrow text-ink-muted">Compare paths</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <caption className="sr-only">Your previous run compared with this run</caption>
              <thead>
                <tr className="text-ink-muted">
                  <th scope="col" className="w-12 pb-3 font-normal">
                    Step
                  </th>
                  <th scope="col" className="pb-3 pr-4 font-normal">
                    Previous run ({previousScore?.score})
                  </th>
                  <th scope="col" className="pb-3 font-normal">
                    This run ({score})
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: rows }, (_, i) => {
                  const before = previousEntries[i]
                  const now = entries[i]
                  const same = before?.choice.id === now?.choice.id
                  return (
                    <tr key={i} className="border-t border-border align-top">
                      <td className="py-3 text-ink-muted">{i + 1}</td>
                      {[before, now].map((entry, column) => (
                        <td key={column} className={cn('py-3 leading-relaxed', column === 0 && 'pr-4')}>
                          {entry ? (
                            <>
                              <span className="block">{entry.choice.label}</span>
                              <span className="mt-1 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted">
                                {QUALITY_LABEL[entry.choice.quality]}
                                {same && column === 1 ? ' \u00B7 same choice' : ''}
                              </span>
                            </>
                          ) : (
                            <span className="text-ink-muted">Path ended</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Replay &amp; compare paths
        </button>
        <button
          type="button"
          onClick={onHub}
          className="inline-flex items-center rounded-full border border-ink/25 px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink/60"
        >
          Back to all drills
        </button>
      </div>
    </section>
  )
}

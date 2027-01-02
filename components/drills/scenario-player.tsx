'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Wind, X } from 'lucide-react'
import { Avatar } from '@/components/drills/avatar'
import { PauseOverlay } from '@/components/drills/pause-overlay'
import { getStep, longestPath, POINTS, QUALITY_LABEL } from '@/lib/drills/engine'
import { CARES_LABEL, type AvatarConfig, type Choice, type Mood, type PathEntry, type Scenario } from '@/lib/drills/types'
import { cn } from '@/lib/utils'

const QUALITY_STYLE = {
  steady: 'border-brass-bright/70 text-brass-bright',
  workable: 'border-paper/40 text-paper/85',
  steeper: 'border-magenta bg-magenta/30 text-paper',
} as const

export function ScenarioPlayer({
  scenario,
  avatar,
  onExit,
  onFinish,
}: {
  scenario: Scenario
  avatar: AvatarConfig
  onExit: () => void
  onFinish: (path: PathEntry[]) => void
}) {
  const [started, setStarted] = useState(false)
  const [stepId, setStepId] = useState(scenario.start)
  const [path, setPath] = useState<PathEntry[]>([])
  const [picked, setPicked] = useState<Choice | null>(null)
  const [mood, setMood] = useState<Mood>('curious')
  const [paused, setPaused] = useState(false)
  const continueRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const step = getStep(scenario, stepId)
  const total = useMemo(() => longestPath(scenario), [scenario])
  const points = path.reduce((sum, entry) => {
    const choice = getStep(scenario, entry.stepId)?.choices.find((c) => c.id === entry.choiceId)
    return sum + (choice ? POINTS[choice.quality] : 0)
  }, 0)
  const progress = Math.min(100, Math.round((path.length / Math.max(total, path.length)) * 100))

  useEffect(() => {
    if (picked) continueRef.current?.focus()
  }, [picked])

  useEffect(() => {
    if (started) headingRef.current?.focus()
  }, [stepId, started])

  if (!step) return null

  const choose = (choice: Choice) => {
    if (picked) return
    setPicked(choice)
    setMood(choice.mood)
    setPath((current) => [...current, { stepId: step.id, choiceId: choice.id }])
  }

  const advance = () => {
    if (!picked) return
    const nextPath = path
    if (picked.next && getStep(scenario, picked.next)) {
      setStepId(picked.next)
      setPicked(null)
      setMood('curious')
    } else {
      onFinish(nextPath)
    }
  }

  return (
    <section
      aria-label={`${scenario.title} drill`}
      className="relative overflow-hidden rounded-2xl border border-brass/30 bg-ink-deep text-paper"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-paper/10 px-5 py-4 sm:px-8">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow truncate text-brass">{scenario.title}</p>
            <p className="font-mono text-xs tracking-[0.08em] text-paper/70" aria-live="polite">
              {points} pts
            </p>
          </div>
          <div
            role="progressbar"
            aria-label="Drill progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-paper/10"
          >
            <div
              className="h-full rounded-full bg-brass-bright transition-[width] duration-500 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused(true)}
            className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-4 py-2.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:border-brass-bright hover:bg-paper/5"
          >
            <Wind className="h-3.5 w-3.5" aria-hidden="true" />
            Pause &amp; breathe
          </button>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.08em] text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Exit
          </button>
        </div>
      </div>

      <div className="grid gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[15rem_1fr] lg:gap-12 lg:py-10">
        <div className="mx-auto w-full max-w-[11rem] lg:max-w-none">
          <div className="aspect-[5/6] rounded-xl bg-teal px-3 pt-3 ring-1 ring-brass/30">
            <Avatar config={avatar} mood={mood} />
          </div>
        </div>

        {!started ? (
          <div className="flex flex-col items-start">
            <p className="eyebrow text-brass">Before you begin</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl">{scenario.title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-paper/85">{scenario.intro}</p>
            {scenario.practiceNotice && (
              <p className="mt-5 max-w-xl rounded-xl border border-paper/15 bg-paper/5 px-4 py-3 text-sm leading-relaxed text-paper/80">
                This is a practice game. It is not therapy, diagnosis or medical advice. If you are in
                danger or in crisis, call 911, or call or text 988.
              </p>
            )}
            {scenario.source && <p className="mt-5 text-sm text-paper/60">{scenario.source}</p>}
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
            >
              Begin drill
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="flex min-w-0 flex-col">
            <p className="eyebrow text-brass">
              Step {path.length + (picked ? 0 : 1)} &middot; {CARES_LABEL[step.cares].name}
            </p>
            <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-paper/75">{step.scene}</p>
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="mt-3 max-w-2xl font-serif text-2xl leading-snug text-balance outline-none sm:text-3xl"
            >
              {step.prompt}
            </h2>
            {step.note && !picked && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">{step.note}</p>
            )}

            <div role="group" aria-label="Your options" className="mt-6 flex max-w-2xl flex-col gap-3">
              {step.choices.map((choice) => {
                const selected = picked?.id === choice.id
                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={Boolean(picked)}
                    aria-pressed={selected}
                    onClick={() => choose(choice)}
                    className={cn(
                      'rounded-2xl border px-5 py-4 text-left leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright',
                      selected
                        ? 'border-brass-bright bg-paper/10'
                        : picked
                          ? 'border-paper/10 text-paper/40'
                          : 'border-paper/20 hover:border-brass-bright hover:bg-paper/5',
                    )}
                  >
                    {choice.label}
                  </button>
                )
              })}
            </div>

            <div aria-live="polite" className="max-w-2xl">
              {picked && (
                <div className="mt-6 rounded-2xl border border-paper/15 bg-teal/60 p-5 sm:p-6">
                  <span
                    className={cn(
                      'inline-flex rounded-full border px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em]',
                      QUALITY_STYLE[picked.quality],
                    )}
                  >
                    {QUALITY_LABEL[picked.quality]} &middot; +{POINTS[picked.quality]}
                  </span>
                  <p className="mt-4 leading-relaxed text-paper">{picked.outcome}</p>
                  {picked.why && <p className="mt-3 text-sm leading-relaxed text-paper/75">{picked.why}</p>}
                  {picked.possibilities && picked.possibilities.length > 0 && (
                    <div className="mt-4 border-t border-paper/15 pt-4">
                      <p className="eyebrow text-brass">A few ways this could land</p>
                      <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-paper/85">
                        {picked.possibilities.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <button
                    ref={continueRef}
                    type="button"
                    onClick={advance}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-magenta px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
                  >
                    {picked.next && getStep(scenario, picked.next) ? 'Continue' : 'See my results'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {paused && <PauseOverlay onClose={() => setPaused(false)} />}
    </section>
  )
}

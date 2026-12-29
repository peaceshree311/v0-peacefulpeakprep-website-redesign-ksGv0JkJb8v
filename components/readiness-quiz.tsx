'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { encodeResult, households, pillarNames, promptFor, questions, type Household } from '@/lib/readiness'
import { cn } from '@/lib/utils'

export function ReadinessQuiz() {
  const router = useRouter()
  const [household, setHousehold] = useState<Household | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [finishing, setFinishing] = useState(false)

  const step = household ? answers.length : -1
  const total = questions.length + 1
  const progress = (step + 1) / total

  function choose(value: number) {
    if (!household || finishing) return
    const next = [...answers, value]
    if (next.length === questions.length) {
      setFinishing(true)
      setAnswers(next)
      router.push(`/score/${encodeResult(household, next)}`)
      return
    }
    setAnswers(next)
  }

  function back() {
    if (answers.length) setAnswers(answers.slice(0, -1))
    else setHousehold(null)
  }

  const question = household && step < questions.length ? questions[step] : null

  return (
    <div className="overflow-hidden rounded-3xl bg-ink-deep text-paper">
      <div className="h-1 bg-paper/10">
        <div
          className="h-full bg-brass-bright transition-[width] duration-500 ease-out"
          style={{ width: `${Math.max(progress, 0.04) * 100}%` }}
        />
      </div>

      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
        <aside className="lg:col-span-4">
          <p className="eyebrow text-brass-bright">
            {household ? `Question ${Math.min(step + 1, questions.length)} of ${questions.length}` : 'Step 1 · Who is this for?'}
          </p>
          <ol className="mt-6 hidden gap-2 lg:flex lg:flex-col" aria-label="Pillars covered">
            {(Object.keys(pillarNames) as (keyof typeof pillarNames)[]).map((pillar) => {
              const current = question?.pillar === pillar
              return (
                <li
                  key={pillar}
                  className={cn(
                    'flex items-center gap-3 text-sm transition-colors',
                    current ? 'text-paper' : 'text-paper/40',
                  )}
                >
                  <span
                    className={cn(
                      'grid h-8 w-8 place-items-center rounded-full border font-serif text-base',
                      current ? 'border-brass-bright text-brass-bright' : 'border-paper/20',
                    )}
                  >
                    {pillar}
                  </span>
                  {pillarNames[pillar]}
                </li>
              )
            })}
          </ol>
        </aside>

        <div className="min-h-[22rem] lg:col-span-8" aria-live="polite">
          {!household ? (
            <div key="household" className="animate-in fade-in slide-in-from-bottom-3 duration-500">
              <h2 className="font-serif text-3xl font-light leading-tight text-balance sm:text-4xl">
                Whose readiness are we measuring?
              </h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {households.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHousehold(item.id)}
                    className="group flex flex-col items-start rounded-2xl border border-paper/15 p-5 text-left transition-colors hover:border-brass-bright hover:bg-paper/5"
                  >
                    <span className="font-serif text-xl">{item.label}</span>
                    <span className="mt-2 text-sm leading-relaxed text-paper/60">{item.detail}</span>
                    <ArrowRight className="mt-6 h-4 w-4 text-brass-bright transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          ) : question ? (
            <div key={step} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/50">
                {pillarNames[question.pillar]}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light leading-tight text-balance sm:text-4xl">
                {promptFor(question, household)}
              </h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {question.options.map((option, value) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => choose(value)}
                    disabled={finishing}
                    className="flex items-center gap-4 rounded-2xl border border-paper/15 px-5 py-4 text-left transition-colors hover:border-brass-bright hover:bg-paper/5 disabled:opacity-50"
                  >
                    <span className="flex gap-1" aria-hidden="true">
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className={cn('h-1.5 w-1.5 rounded-full', dot < value ? 'bg-brass-bright' : 'bg-paper/20')}
                        />
                      ))}
                    </span>
                    <span className="leading-snug">{option}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="font-serif text-3xl font-light">Reading your altitude…</p>
          )}

          {household && !finishing && (
            <button
              type="button"
              onClick={back}
              className="mt-8 inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-paper"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

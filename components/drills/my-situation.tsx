'use client'

import { useState } from 'react'
import { CrisisCard } from '@/components/drills/crisis-card'
import { isPlayableScenario } from '@/lib/drills/engine'
import {
  generateScenario,
  GOALS,
  GUTS,
  STARTERS,
  STYLES,
  type GoalId,
  type GutId,
  type StyleId,
} from '@/lib/drills/generator'
import { detectCrisis } from '@/lib/drills/safety'
import { saveSituation } from '@/lib/drills/storage'
import type { SavedSituation, Scenario } from '@/lib/drills/types'
import { cn } from '@/lib/utils'

function Choices<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: ReadonlyArray<{ id: T; label: string }>
  value: T
  onChange: (id: T) => void
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-col gap-3">
      <p className="font-serif text-xl leading-snug">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={value === option.id}
            onClick={() => onChange(option.id)}
            className={cn(
              'rounded-full border px-4 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass',
              value === option.id
                ? 'border-ink bg-ink text-paper'
                : 'border-border bg-paper text-ink hover:border-brass/80',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function MySituation({
  saved,
  onReady,
  onBack,
}: {
  saved: SavedSituation[]
  onReady: (scenario: Scenario) => void
  onBack: () => void
}) {
  const [text, setText] = useState('')
  const [gut, setGut] = useState<GutId>('freeze')
  const [style, setStyle] = useState<StyleId>('quiet')
  const [goal, setGoal] = useState<GoalId>('calm')
  const [deviceOnly, setDeviceOnly] = useState(false)
  const [busy, setBusy] = useState(false)
  const [crisis, setCrisis] = useState(false)

  if (crisis) {
    return (
      <CrisisCard
        onBack={() => {
          setCrisis(false)
          setText('')
        }}
      />
    )
  }

  const build = async () => {
    const situation = text.trim()
    if (situation.length < 3 || busy) return

    if (detectCrisis(situation).flagged) {
      setCrisis(true)
      return
    }

    saveSituation(situation)
    const input = { situation, gut, style, goal }
    setBusy(true)

    let scenario: Scenario | null = null
    if (!deviceOnly) {
      try {
        const response = await fetch('/api/drills/personalize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
          signal: AbortSignal.timeout(28_000),
        })
        if (response.ok) {
          const data = (await response.json()) as { crisis?: boolean; scenario?: unknown }
          if (data.crisis) {
            setBusy(false)
            setCrisis(true)
            return
          }
          if (isPlayableScenario(data.scenario)) scenario = data.scenario
        }
      } catch {
        scenario = null
      }
    }

    setBusy(false)
    onReady(scenario ?? generateScenario(input))
  }

  return (
    <section aria-labelledby="situation-heading" className="mx-auto flex max-w-3xl flex-col gap-8">
      <div>
        <p className="eyebrow text-ink-muted">Mode B &middot; My Situation</p>
        <h2 id="situation-heading" className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl">
          Practice something that is on your mind.
        </h2>
        <p className="mt-3 max-w-xl leading-relaxed text-ink-muted">
          Describe an everyday stressful moment, like a busy store, a cancelled plan or a tense text. We will turn
          it into a short, playable practice run.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-muted sm:p-5">
        This is practice, not therapy or medical advice. If you are in danger, call 911. For crisis support, call or
        text 988.
      </div>

      <div>
        <label htmlFor="situation-text" className="font-serif text-xl leading-snug">
          What is the moment?
        </label>
        <textarea
          id="situation-text"
          value={text}
          maxLength={200}
          rows={3}
          onChange={(event) => setText(event.target.value)}
          placeholder="For example: I overthink everything at events"
          className="mt-3 w-full resize-none rounded-xl border border-border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brass focus:outline-none"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span>Everyday moments only. Please do not share names or private details.</span>
          <span aria-hidden="true">{text.length} / 200</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Starter ideas">
          {[...saved.map((item) => item.text), ...STARTERS].slice(0, 7).map((starter) => (
            <button
              key={starter}
              type="button"
              onClick={() => setText(starter)}
              className="rounded-full border border-border px-3.5 py-1.5 text-left text-sm text-ink-muted transition-colors hover:border-brass hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              {starter}
            </button>
          ))}
        </div>
      </div>

      <Choices label="When it happens, my gut reaction is…" options={GUTS} value={gut} onChange={setGut} />
      <Choices label="I do best when…" options={STYLES} value={style} onChange={setStyle} />
      <Choices label="A good outcome would be…" options={GOALS} value={goal} onChange={setGoal} />

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-brass">
        <input
          type="checkbox"
          checked={deviceOnly}
          onChange={(event) => setDeviceOnly(event.target.checked)}
          className="mt-1 h-4 w-4 accent-magenta"
        />
        <span>
          Build it on this device only. Otherwise your text is sent once to an AI model to write the drill, and
          saved only in this browser.
        </span>
      </label>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={build}
          disabled={busy || text.trim().length < 3}
          className="inline-flex items-center rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? 'Mapping your route\u2026' : 'Build my drill'}
        </button>
        <button
          type="button"
          onClick={onBack}
          disabled={busy}
          className="inline-flex items-center rounded-full border border-ink/25 px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink/60 disabled:opacity-50"
        >
          Back
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {busy ? 'Building your drill' : ''}
      </p>
    </section>
  )
}

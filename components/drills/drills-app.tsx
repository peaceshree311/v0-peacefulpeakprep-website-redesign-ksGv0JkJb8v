'use client'

import { useState } from 'react'
import { Activity, Award, Compass, Flame, HeartPulse, Pencil, Users } from 'lucide-react'
import { Avatar } from '@/components/drills/avatar'
import { AvatarBuilder } from '@/components/drills/avatar-builder'
import { MySituation } from '@/components/drills/my-situation'
import { Results } from '@/components/drills/results'
import { ScenarioPlayer } from '@/components/drills/scenario-player'
import { PRESET_SCENARIOS, resolvePath, scorePath } from '@/lib/drills/engine'
import { clearAllDrillData, recordRun, useDrillStore, useStoreHydrated } from '@/lib/drills/storage'
import { CARES_LABEL, type PathEntry, type Scenario, type ScenarioIcon } from '@/lib/drills/types'

type View = 'hub' | 'builder' | 'situation' | 'play' | 'results'

const ICONS: Record<ScenarioIcon, typeof Activity> = {
  earthquake: Activity,
  fire: Flame,
  panic: HeartPulse,
  crowd: Users,
  situation: Compass,
}

const KIND_LABEL: Record<Scenario['kind'], string> = {
  safety: 'Safety',
  regulation: 'Regulation',
  social: 'Social',
  personal: 'Personal',
}

export function DrillsApp() {
  const hydrated = useStoreHydrated()
  const store = useDrillStore()
  const [view, setView] = useState<View>('hub')
  const [scenario, setScenario] = useState<Scenario | null>(null)
  const [path, setPath] = useState<PathEntry[]>([])
  const [previousPath, setPreviousPath] = useState<PathEntry[] | null>(null)
  const [runKey, setRunKey] = useState(0)
  const [confirmClear, setConfirmClear] = useState(false)

  if (!hydrated) {
    return <div className="h-96 rounded-2xl bg-paper-deep/60" aria-hidden="true" />
  }

  const toHub = () => {
    setView('hub')
    setScenario(null)
    setPreviousPath(null)
    setPath([])
  }

  const start = (next: Scenario) => {
    setScenario(next)
    setPreviousPath(null)
    setPath([])
    setRunKey((key) => key + 1)
    setView('play')
  }

  const finish = (finalPath: PathEntry[]) => {
    if (!scenario) return
    const { score } = scorePath(resolvePath(scenario, finalPath))
    recordRun(scenario.id, score)
    setPath(finalPath)
    setView('results')
  }

  const replay = () => {
    setPreviousPath(path)
    setPath([])
    setRunKey((key) => key + 1)
    setView('play')
  }

  if (!store.avatar || view === 'builder') {
    return (
      <AvatarBuilder
        initialAvatar={store.avatar}
        initialProfile={store.profile}
        onDone={() => setView('hub')}
      />
    )
  }

  if (view === 'situation') {
    return (
      <MySituation
        saved={store.situations}
        onBack={toHub}
        onReady={start}
      />
    )
  }

  if (view === 'play' && scenario) {
    return (
      <ScenarioPlayer
        key={runKey}
        scenario={scenario}
        avatar={store.avatar}
        onExit={toHub}
        onFinish={finish}
      />
    )
  }

  if (view === 'results' && scenario) {
    return (
      <Results
        scenario={scenario}
        path={path}
        previousPath={previousPath}
        onReplay={replay}
        onHub={toHub}
      />
    )
  }

  const earned = Object.keys(store.badges).length

  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-6 rounded-2xl bg-ink-deep p-6 text-paper sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
        <div className="mx-auto aspect-[5/6] w-28 rounded-xl bg-teal px-2 pt-2 ring-1 ring-brass/30 sm:mx-0">
          <Avatar config={store.avatar} mood="grounded" />
        </div>
        <div>
          <p className="eyebrow text-brass">Your Expeditionist</p>
          <p className="mt-2 max-w-xl font-serif text-2xl leading-snug text-balance">
            {store.profile?.line ?? 'Ready for the trail. Pick a drill below.'}
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs uppercase tracking-[0.08em] text-paper/70">
            <span>{store.points} pts</span>
            <span>
              {earned} / {PRESET_SCENARIOS.length + 1} badges
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setView('builder')}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/30 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:border-paper/70 hover:bg-paper/5"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit
        </button>
      </div>

      <div>
        <p className="eyebrow text-ink-muted">Mode A &middot; Guided drills</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl">Pick a drill.</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {PRESET_SCENARIOS.map((item) => {
            const Icon = ICONS[item.icon]
            const badge = store.badges[item.id]
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => start(item)}
                  className="group flex h-full w-full flex-col rounded-2xl border border-border p-6 text-left transition-colors hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-teal text-paper">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="eyebrow text-ink-muted">
                      {KIND_LABEL[item.kind]} &middot; {item.minutes} min
                    </span>
                  </span>
                  <span className="mt-5 font-serif text-2xl">{item.title}</span>
                  <span className="mt-2 leading-relaxed text-ink-muted">{item.blurb}</span>
                  <span className="mt-5 flex flex-wrap gap-1.5">
                    {item.cares.map((letter) => (
                      <span
                        key={letter}
                        title={CARES_LABEL[letter].name}
                        className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted"
                      >
                        {letter} &middot; {CARES_LABEL[letter].name}
                      </span>
                    ))}
                  </span>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium">
                    {badge ? (
                      <>
                        <Award className="h-4 w-4 text-brass" aria-hidden="true" />
                        Badge earned &middot; best {badge.best}
                      </>
                    ) : (
                      <span className="font-mono text-xs uppercase tracking-[0.08em] text-magenta group-hover:text-magenta-deep">
                        Start drill
                      </span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="overflow-hidden rounded-2xl bg-teal p-6 text-paper sm:p-10">
        <p className="eyebrow text-brass-bright">Mode B &middot; My Situation</p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-balance sm:text-4xl">
          Practice the moment that is actually on your mind.
        </h2>
        <p className="mt-3 max-w-xl leading-relaxed text-paper/80">
          Tell us about an everyday stressful moment, how you usually react and what helps. You get a short, playable
          run and a gentler move to try.
        </p>
        <button
          type="button"
          onClick={() => setView('situation')}
          className="mt-8 inline-flex items-center rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
        >
          Build my own drill
        </button>
      </div>

      <div className="flex flex-col items-start gap-3 border-t border-border pt-8">
        <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
          Your Expeditionist, points, badges and any situations you typed are saved only in this browser. Nothing is
          sent anywhere unless you build a My Situation drill with AI turned on.
        </p>
        {confirmClear ? (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                clearAllDrillData()
                setConfirmClear(false)
              }}
              className="inline-flex items-center rounded-full bg-magenta px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
            >
              Yes, delete everything
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="inline-flex items-center rounded-full border border-ink/25 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink/60"
            >
              Keep it
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center rounded-full border border-ink/25 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink/60"
          >
            Delete my situations &amp; history
          </button>
        )}
      </div>
    </div>
  )
}

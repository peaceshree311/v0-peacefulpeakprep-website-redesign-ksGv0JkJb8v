'use client'

import { useState } from 'react'
import { Avatar, OUTERWEAR, SKIN_TONES } from '@/components/drills/avatar'
import { CrisisCard } from '@/components/drills/crisis-card'
import { buildProfileLine, PRESSURE_CHIPS } from '@/lib/drills/profile'
import { detectCrisis } from '@/lib/drills/safety'
import { saveAvatar } from '@/lib/drills/storage'
import type { AvatarConfig, Mood, NavigatorProfile } from '@/lib/drills/types'
import { DEFAULT_AVATAR } from '@/lib/drills/types'
import { cn } from '@/lib/utils'

const HAIR_OPTIONS: Array<{ id: AvatarConfig['hair']; label: string }> = [
  { id: 'braids', label: 'Braids' },
  { id: 'twists', label: 'Twists' },
  { id: 'curls', label: 'Curls' },
  { id: 'waves', label: 'Waves' },
  { id: 'short', label: 'Short' },
]

const HEADWEAR_OPTIONS: Array<{ id: AvatarConfig['headwear']; label: string }> = [
  { id: 'none', label: 'None' },
  { id: 'beanie', label: 'Beanie' },
  { id: 'cap', label: 'Cap' },
]

const ACCESSORY_OPTIONS: Array<{ id: AvatarConfig['accessory']; label: string }> = [
  { id: 'none', label: 'None' },
  { id: 'glasses', label: 'Glasses' },
  { id: 'headphones', label: 'Noise-reducing headphones' },
]

const MOOD_TRY: Array<{ id: Mood; label: string }> = [
  { id: 'curious', label: 'Curious' },
  { id: 'tense', label: 'Tense' },
  { id: 'calm', label: 'Breathing' },
  { id: 'confident', label: 'Confident' },
  { id: 'grounded', label: 'Grounded' },
]

function Pill({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass',
        selected
          ? 'border-ink bg-ink text-paper'
          : 'border-border bg-paper text-ink hover:border-brass/80',
      )}
    >
      {children}
    </button>
  )
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-col gap-3">
      <p className="eyebrow text-ink-muted">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

export function AvatarBuilder({
  initialAvatar,
  initialProfile,
  onDone,
}: {
  initialAvatar: AvatarConfig | null
  initialProfile: NavigatorProfile | null
  onDone: () => void
}) {
  const [config, setConfig] = useState<AvatarConfig>(initialAvatar ?? DEFAULT_AVATAR)
  const [mood, setMood] = useState<Mood>('grounded')
  const [chips, setChips] = useState<string[]>(initialProfile?.chips ?? [])
  const [text, setText] = useState(initialProfile?.text ?? '')
  const [crisis, setCrisis] = useState(false)

  const update = <K extends keyof AvatarConfig>(key: K, value: AvatarConfig[K]) =>
    setConfig((current) => ({ ...current, [key]: value }))

  const toggleChip = (id: string) =>
    setChips((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  const profileLine = buildProfileLine(chips)

  const save = () => {
    if (detectCrisis(text).flagged) {
      setCrisis(true)
      return
    }
    saveAvatar(config, { chips, text: text.trim(), line: profileLine })
    onDone()
  }

  if (crisis) return <CrisisCard onBack={() => setCrisis(false)} />

  return (
    <section aria-labelledby="builder-heading" className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative overflow-hidden rounded-2xl border border-brass/40 bg-teal p-6 text-paper">
          <div className="mx-auto aspect-[5/6] w-full max-w-[15rem] rounded-xl bg-ink-deep/40 px-4 pt-4">
            <Avatar config={config} mood={mood} />
          </div>
          <div role="radiogroup" aria-label="Preview a mood" className="mt-5 flex flex-wrap justify-center gap-1.5">
            {MOOD_TRY.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={mood === item.id}
                onClick={() => setMood(item.id)}
                className={cn(
                  'rounded-full border px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright',
                  mood === item.id
                    ? 'border-brass-bright bg-brass-bright text-ink-deep'
                    : 'border-paper/25 text-paper/80 hover:border-paper/60',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          Your Expeditionist reacts to every choice you make in the drills. Try a mood to see how they move.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div>
          <p className="eyebrow text-ink-muted">Step 1 &middot; Build your Expeditionist</p>
          <h2 id="builder-heading" className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl">
            Someone who looks like you, ready for the trail.
          </h2>
        </div>

        <div role="radiogroup" aria-label="Skin tone" className="flex flex-col gap-3">
          <p className="eyebrow text-ink-muted">Skin tone</p>
          <div className="flex flex-wrap gap-3">
            {SKIN_TONES.map(([tone], index) => (
              <button
                key={tone}
                type="button"
                role="radio"
                aria-checked={config.skin === index}
                aria-label={`Skin tone ${index + 1} of ${SKIN_TONES.length}`}
                onClick={() => update('skin', index)}
                style={{ backgroundColor: tone }}
                className={cn(
                  'h-11 w-11 rounded-full border-2 transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass',
                  config.skin === index ? 'border-ink ring-2 ring-brass ring-offset-2 ring-offset-paper' : 'border-paper',
                )}
              />
            ))}
          </div>
        </div>

        <Group label="Hair">
          {HAIR_OPTIONS.map((option) => (
            <Pill key={option.id} selected={config.hair === option.id} onClick={() => update('hair', option.id)}>
              {option.label}
            </Pill>
          ))}
        </Group>

        <Group label="Headwear">
          {HEADWEAR_OPTIONS.map((option) => (
            <Pill
              key={option.id}
              selected={config.headwear === option.id}
              onClick={() => update('headwear', option.id)}
            >
              {option.label}
            </Pill>
          ))}
        </Group>

        <div role="radiogroup" aria-label="Rain shell" className="flex flex-col gap-3">
          <p className="eyebrow text-ink-muted">Rain shell</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(OUTERWEAR) as Array<AvatarConfig['outerwear']>).map((key) => (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={config.outerwear === key}
                onClick={() => update('outerwear', key)}
                className={cn(
                  'flex items-center gap-2.5 rounded-full border py-2 pr-4 pl-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass',
                  config.outerwear === key ? 'border-ink bg-ink text-paper' : 'border-border bg-paper text-ink hover:border-brass/80',
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-5 w-5 rounded-full border border-paper/40"
                  style={{ backgroundColor: OUTERWEAR[key].main }}
                />
                {OUTERWEAR[key].name}
              </button>
            ))}
          </div>
        </div>

        <Group label="Accessory">
          {ACCESSORY_OPTIONS.map((option) => (
            <Pill
              key={option.id}
              selected={config.accessory === option.id}
              onClick={() => update('accessory', option.id)}
            >
              {option.label}
            </Pill>
          ))}
        </Group>

        <div className="flex flex-col gap-4 rounded-2xl border border-border p-5 sm:p-6">
          <div>
            <p className="eyebrow text-ink-muted">Your Navigator Profile &middot; optional</p>
            <p className="mt-2 font-serif text-xl leading-snug">When pressure hits, I usually&hellip;</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="How I handle pressure">
            {PRESSURE_CHIPS.map((chip) => {
              const on = chips.includes(chip.id)
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleChip(chip.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass',
                    on ? 'border-ink bg-ink text-paper' : 'border-border bg-paper text-ink hover:border-brass/80',
                  )}
                >
                  {chip.label}
                </button>
              )
            })}
          </div>
          <div>
            <label htmlFor="pressure-text" className="text-sm text-ink-muted">
              In your own words (stays on this device)
            </label>
            <input
              id="pressure-text"
              value={text}
              maxLength={140}
              onChange={(event) => setText(event.target.value)}
              placeholder="Optional"
              className="mt-2 w-full rounded-xl border border-border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brass focus:outline-none"
            />
          </div>
          <p className="rounded-xl bg-ink/5 px-4 py-3 text-sm leading-relaxed text-ink" aria-live="polite">
            {profileLine}
          </p>
        </div>

        <div>
          <button
            type="button"
            onClick={save}
            className="inline-flex items-center rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
          >
            Save &amp; choose a drill
          </button>
        </div>
      </div>
    </section>
  )
}

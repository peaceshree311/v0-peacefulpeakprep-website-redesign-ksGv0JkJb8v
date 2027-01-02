'use client'

import { useEffect, useRef, useState } from 'react'

const PHASE_SECONDS = 4

export function PauseOverlay({ onClose }: { onClose: () => void }) {
  const [tick, setTick] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const interval = window.setInterval(() => setTick((value) => value + 1), 1000)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [onClose])

  const cycle = tick % (PHASE_SECONDS * 2)
  const inhale = cycle < PHASE_SECONDS
  const count = PHASE_SECONDS - (cycle % PHASE_SECONDS)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pause and breathe"
      className="fixed inset-0 z-[60] grid place-items-center bg-ink-deep/95 px-6 text-paper"
    >
      <div className="flex max-w-sm flex-col items-center text-center">
        <p className="eyebrow text-brass">Pause &amp; breathe</p>
        <div className="relative mt-10 grid h-56 w-56 place-items-center" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border border-brass/40" />
          <div
            className="h-36 w-36 rounded-full bg-teal ring-1 ring-brass/60 transition-transform ease-in-out motion-reduce:transition-none"
            style={{
              transform: inhale ? 'scale(1.4)' : 'scale(0.85)',
              transitionDuration: `${PHASE_SECONDS}s`,
            }}
          />
        </div>
        <p className="mt-10 font-serif text-4xl" aria-live="polite">
          {inhale ? 'Breathe in' : 'Breathe out'}
        </p>
        <p className="mt-2 font-mono text-sm text-paper/70" aria-hidden="true">
          {count}
        </p>
        <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/65">
          Four seconds in, four seconds out. Take as many rounds as you like. Nothing is timing you.
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="mt-10 inline-flex items-center rounded-full bg-magenta px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:bg-magenta-deep"
        >
          I am ready to continue
        </button>
      </div>
    </div>
  )
}

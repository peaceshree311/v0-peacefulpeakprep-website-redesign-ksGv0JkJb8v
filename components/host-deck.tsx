'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const slides = [
  { kicker: 'Welcome', title: 'Preparedness that feels like peace, not panic.', note: 'Introduce yourself and why you are hosting. 3 minutes.' },
  { kicker: 'C · Calm', title: 'In for four. Hold for four. Out for four.', note: 'Lead two rounds of box-breathing together.' },
  { kicker: 'A · Access', title: 'Where would your family meet tonight?', note: 'Everyone writes two meeting points and one out-of-area contact.' },
  { kicker: 'R · Resources', title: 'Seventy-two hours: water, light, power.', note: 'Pass around a headlamp and a gallon jug. Count what people already own.' },
  { kicker: 'E · Empowered', title: 'One skill. This month. Practiced until boring.', note: 'Each guest chooses a skill and tells a neighbor.' },
  { kicker: 'S · Secure', title: 'Name your most likely disruption.', note: 'Go around the room. Close with the Readiness Score on phones.' },
]

export function HostDeck() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  const go = (delta: number) => setIndex((i) => Math.min(slides.length - 1, Math.max(0, i + delta)))

  return (
    <div
      className="outline-none"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Base Camp night slides. Use arrow keys to navigate."
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(1)
        if (event.key === 'ArrowLeft') go(-1)
      }}
    >
      <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-3xl bg-ink-deep p-8 text-paper sm:aspect-video sm:p-12">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-brass-bright">{slide.kicker}</p>
          <p className="text-xs text-paper/50">
            {index + 1} / {slides.length}
          </p>
        </div>
        <h3 key={index} className="max-w-3xl animate-in fade-in slide-in-from-bottom-2 font-serif text-3xl font-light leading-tight text-balance duration-500 sm:text-5xl">
          {slide.title}
        </h3>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={cn('h-1 flex-1 rounded-full transition-colors', i <= index ? 'bg-brass-bright' : 'bg-paper/15')}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm leading-relaxed text-ink-muted">
          <span className="font-semibold text-ink">Host note:</span> {slide.note}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous slide" className="grid h-11 w-11 place-items-center rounded-full border border-border disabled:opacity-40">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={index === slides.length - 1} aria-label="Next slide" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper disabled:opacity-40">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Present full screen"
            onClick={(event) => event.currentTarget.closest('[role=region]')?.requestFullscreen?.()}
            className="grid h-11 w-11 place-items-center rounded-full border border-border"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

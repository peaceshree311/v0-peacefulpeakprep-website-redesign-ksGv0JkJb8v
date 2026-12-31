'use client'

import { useEffect, useState } from 'react'

const radius = 88
const circumference = 2 * Math.PI * radius

export function ScoreRing({ score }: { score: number }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setShown(score))
    return () => window.cancelAnimationFrame(id)
  }, [score])

  return (
    <div className="relative h-56 w-56 shrink-0 sm:h-64 sm:w-64">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-paper/10" />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          className="text-brass-bright transition-[stroke-dashoffset] duration-[1600ms] ease-out motion-reduce:transition-none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - shown / 10)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-7xl leading-none sm:text-8xl">{score}</span>
        <span className="mt-2 text-xs font-semibold font-mono uppercase tracking-[0.08em] text-paper/60">out of 10</span>
      </div>
    </div>
  )
}

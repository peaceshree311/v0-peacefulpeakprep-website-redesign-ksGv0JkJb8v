import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/page-shell'
import { lessons } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Base Camp — a free 7-day preparedness course',
  description: 'One five-minute lesson a day for a week. Calm first, then a plan, a kit, a skill and a drill.',
}

export default function BaseCampPage() {
  return (
    <PageShell
      eyebrow="Base Camp · 7 days · Free"
      title={
        <>
          One week. Five minutes a day. <em className="italic">Calmer</em> by Sunday.
        </>
      }
      intro="Each day is one short lesson and one small task. Do them in order — every task builds the next."
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson, index) => (
          <li key={lesson.title} className={index === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2' : ''}>
            <Link
              href={`/base-camp/${index + 1}`}
              className={`group flex h-full flex-col justify-between gap-8 rounded-3xl border p-6 transition-colors sm:p-8 ${
                index === 0 ? 'border-ink-deep bg-ink-deep text-paper' : 'border-border bg-card hover:border-brass'
              }`}
            >
              <div>
                <p className={`eyebrow ${index === 0 ? 'text-brass-bright' : 'text-brass'}`}>
                  Day {index + 1} · {lesson.pillar}
                </p>
                <h2 className={`mt-4 font-serif font-light leading-tight ${index === 0 ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>
                  {lesson.title}
                </h2>
                {index === 0 && <p className="mt-4 leading-relaxed text-paper/70">{lesson.body[0]}</p>}
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                {lesson.minutes} min read
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </PageShell>
  )
}

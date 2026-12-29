import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/page-shell'
import { lessons } from '@/lib/content'

type Props = { params: Promise<{ day: string }> }

export function generateStaticParams() {
  return lessons.map((_, index) => ({ day: String(index + 1) }))
}

function lessonFor(day: string) {
  const index = Number(day) - 1
  return Number.isInteger(index) && lessons[index] ? { lesson: lessons[index], index } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = lessonFor((await params).day)
  return found ? { title: `Day ${found.index + 1}: ${found.lesson.title}`, description: found.lesson.body[0] } : {}
}

export default async function LessonPage({ params }: Props) {
  const found = lessonFor((await params).day)
  if (!found) notFound()
  const { lesson, index } = found
  const day = index + 1

  return (
    <PageShell eyebrow={`Base Camp · Day ${day} of ${lessons.length} · ${lesson.pillar}`} title={lesson.title}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex gap-1.5" aria-label={`Day ${day} of ${lessons.length}`}>
            {lessons.map((_, i) => (
              <span key={i} className={`h-1 flex-1 rounded-full ${i < day ? 'bg-brass' : 'bg-ink/10'}`} />
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-6 text-lg leading-relaxed text-ink">
            {lesson.body.map((paragraph) => (
              <p key={paragraph} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <aside className="lg:col-span-5">
          <div className="rounded-3xl bg-ink-deep p-8 text-paper">
            <p className="eyebrow text-brass-bright">Today’s task</p>
            <p className="mt-4 font-serif text-2xl font-light leading-snug">{lesson.task}</p>
            <Link
              href="/plan"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-ink-deep hover:bg-brass-bright"
            >
              Open my Navigator’s File
            </Link>
          </div>
        </aside>
      </div>
      <nav aria-label="Lesson navigation" className="mt-16 flex items-center justify-between border-t border-border pt-8">
        {day > 1 ? (
          <Link href={`/base-camp/${day - 1}`} className="inline-flex items-center gap-2 font-semibold text-ink-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Day {day - 1}
          </Link>
        ) : (
          <Link href="/base-camp" className="inline-flex items-center gap-2 font-semibold text-ink-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All days
          </Link>
        )}
        {day < lessons.length ? (
          <Link href={`/base-camp/${day + 1}`} className="inline-flex items-center gap-2 font-semibold">
            Day {day + 1}: {lessons[day].title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <Link href="/score" className="inline-flex items-center gap-2 font-semibold">
            Retake your score <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </PageShell>
  )
}

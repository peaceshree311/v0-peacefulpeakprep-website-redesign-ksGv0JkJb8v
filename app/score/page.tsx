import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { ReadinessQuiz } from '@/components/readiness-quiz'

export const metadata: Metadata = {
  title: 'The 2-Minute Peak Readiness Score',
  description:
    'Nine questions, two minutes. Get your readiness score, your archetype, and the three next moves for your household.',
}

export default function ScorePage() {
  return (
    <PageShell
      eyebrow="Peak Readiness Score · 2 minutes"
      title={
        <>
          How high is your household <em className="italic">already</em>?
        </>
      }
      intro="Nine honest questions across the five CARES pillars. No login, no email — just a score, an archetype, and your three next moves."
    >
      <ReadinessQuiz />
    </PageShell>
  )
}

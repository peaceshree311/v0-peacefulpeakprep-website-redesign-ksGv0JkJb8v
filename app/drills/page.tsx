import type { Metadata } from 'next'
import { DrillsApp } from '@/components/drills/drills-app'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = {
  title: 'CARES Scenario Drills | Peaceful Peak Tools',
  description:
    'Free, calm practice runs for earthquakes, fires, panic waves and crowded rooms. Build your Expeditionist and rehearse the CARES steps before you need them.',
}

export default function DrillsPage() {
  return (
    <PageShell
      eyebrow="CARES Scenario Drills · Free"
      title={
        <>
          Practice the calm <em className="text-brass">before</em> you need it.
        </>
      }
      intro="Build your Expeditionist, then walk through short, branching drills. Every choice has a consequence, and every run teaches a steadier path."
    >
      <DrillsApp />
    </PageShell>
  )
}

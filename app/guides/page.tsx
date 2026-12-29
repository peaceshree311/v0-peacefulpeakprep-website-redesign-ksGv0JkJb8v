import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageShell } from '@/components/page-shell'
import { guides } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Preparedness guides for real households',
  description: 'Specific, calm answers for the situations families actually search for — wildfire, earthquakes, outages and small spaces.',
}

export default function GuidesPage() {
  return (
    <PageShell
      eyebrow="Field Guides"
      title={
        <>
          Answers for <em className="italic">your</em> terrain.
        </>
      }
      intro="Not generic lists. Each guide is written for a specific household and a specific disruption."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="group flex h-full flex-col justify-between gap-10 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-brass sm:p-8"
            >
              <div>
                <p className="eyebrow text-brass">{guide.short}</p>
                <h2 className="mt-4 font-serif text-2xl font-light leading-tight text-balance sm:text-3xl">{guide.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-muted">{guide.description}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HostDeck } from '@/components/host-deck'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = {
  title: 'Host a Base Camp Night',
  description: 'A free kit for churches, schools and moms’ groups: six slides, a 60-minute run of show and a printable checklist.',
}

const runOfShow = [
  ['0:00', 'Welcome & why we are here'],
  ['0:05', 'Everyone takes the Readiness Score'],
  ['0:15', 'Walk the CARES slides together'],
  ['0:40', 'Fill in Navigator’s Files in pairs'],
  ['0:55', 'Pick a skill, set the next night'],
]

const bring = ['Phones (for the Score)', 'Printed Navigator’s Files', 'One headlamp + one gallon jug', 'Pens, snacks, name tags']

export default function HostPage() {
  return (
    <PageShell
      eyebrow="Host Kit · Free"
      title={
        <>
          One host. Ten neighbors. <em className="italic">One calmer</em> street.
        </>
      }
      intro="Everything you need to run a 60-minute Base Camp night at your church, school or moms’ group. No expertise required — the slides lead."
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <HostDeck />
        </div>
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
            <Image
              src="/images/host-night.png"
              alt="Women around a table reviewing preparedness checklists"
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="eyebrow text-brass">Run of show · 60 min</p>
            <ol className="mt-4 flex flex-col gap-3">
              {runOfShow.map(([time, item]) => (
                <li key={time} className="flex gap-4 text-sm">
                  <span className="w-10 shrink-0 font-semibold text-brass">{time}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="eyebrow text-brass">Bring</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {bring.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
            <Link href="/plan" className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-ink-deep">
              Open a blank Navigator’s File
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}

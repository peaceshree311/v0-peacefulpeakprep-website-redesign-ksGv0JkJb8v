import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { PageShell } from '@/components/page-shell'
import { guides } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = guides.find((item) => item.slug === slug)
  return guide ? { title: guide.title, description: guide.description } : {}
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = guides.find((item) => item.slug === slug)
  if (!guide) notFound()
  const others = guides.filter((item) => item.slug !== slug)

  return (
    <PageShell eyebrow={`Field Guide · ${guide.short}`} title={guide.title} intro={guide.intro}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-8">
          {guide.sections.map((section, index) => (
            <section key={section.heading} className="border-t border-border pt-8">
              <p className="font-serif text-lg text-brass">Step {index + 1}</p>
              <h2 className="mt-1 font-serif text-3xl font-light">{section.heading}</h2>
              <ul className="mt-6 flex flex-col gap-3">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-relaxed">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brass text-ink-deep">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <aside className="flex flex-col gap-4 lg:col-span-4">
          <div className="rounded-3xl bg-ink-deep p-8 text-paper">
            <p className="font-serif text-2xl font-light leading-snug">Put this guide into your plan.</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/60">Add your meeting points, contacts and each person’s needs, then download it.</p>
            <Link href="/plan" className="mt-6 inline-flex rounded-full bg-brass px-5 py-3 text-sm font-semibold text-ink-deep hover:bg-brass-bright">
              Build my Navigator’s File
            </Link>
          </div>
          <nav aria-label="More guides" className="rounded-3xl border border-border bg-card p-6">
            <p className="eyebrow text-brass">More guides</p>
            <ul className="mt-4 flex flex-col gap-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={`/guides/${item.slug}`} className="text-sm leading-snug hover:underline">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </PageShell>
  )
}

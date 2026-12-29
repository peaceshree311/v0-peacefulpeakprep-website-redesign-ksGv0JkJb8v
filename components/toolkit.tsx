import Link from 'next/link'
import { ArrowUpRight, BookOpen, FileText, Map, Users } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { guides } from '@/lib/content'

const tools = [
  {
    href: '/plan',
    icon: FileText,
    kicker: 'Keep it',
    title: 'Navigator’s File',
    body: 'Meeting points, contacts, every person’s needs and a 72-hour kit — downloaded as a PDF and shared with your household by link.',
    featured: true,
  },
  { href: '/base-camp', icon: BookOpen, kicker: '7 days · free', title: 'Base Camp course', body: 'One five-minute lesson and one small task a day.' },
  { href: '/host', icon: Users, kicker: 'Bring ten friends', title: 'Host a Base Camp night', body: 'Slides, run of show and a checklist for your group.' },
]

export function Toolkit() {
  return (
    <section id="toolkit" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="eyebrow text-brass">The free toolkit</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
            Score it. Plan it. <em className="italic">Practice</em> it.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {tools.map((tool, index) => (
            <Reveal key={tool.href} delay={index * 90} className={tool.featured ? 'lg:row-span-2' : ''}>
              <Link
                href={tool.href}
                className={`group flex h-full flex-col justify-between gap-10 rounded-3xl border p-6 transition-colors sm:p-8 ${
                  tool.featured ? 'border-ink bg-ink text-paper' : 'border-border bg-card hover:border-brass'
                }`}
              >
                <div>
                  <tool.icon className={`h-6 w-6 ${tool.featured ? 'text-brass-bright' : 'text-brass'}`} aria-hidden="true" />
                  <p className={`eyebrow mt-8 ${tool.featured ? 'text-paper/50' : 'text-ink-muted'}`}>{tool.kicker}</p>
                  <h3 className={`mt-2 font-serif font-light ${tool.featured ? 'text-4xl' : 'text-2xl'}`}>{tool.title}</h3>
                  <p className={`mt-3 leading-relaxed ${tool.featured ? 'text-paper/70' : 'text-ink-muted'}`}>{tool.body}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}

          <Reveal delay={270} className="lg:col-span-2">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Map className="h-5 w-5 text-brass" aria-hidden="true" />
                <p className="eyebrow text-ink-muted">Field guides for your terrain</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="inline-flex rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

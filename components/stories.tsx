import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { stories } from '@/lib/content'

const stats = [
  { value: '5', label: 'steps in the CARES method' },
  { value: '72', label: 'hours — the first milestone' },
  { value: '12', label: 'months of deliberate drills' },
]

export function Stories() {
  return (
    <section id="stories" className="bg-paper-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="eyebrow text-brass">From the trail</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] text-balance sm:text-5xl">
            How the CARES method got us <em className="italic">through</em>.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stories.map((story, index) => (
            <Reveal key={story.name} delay={index * 80} className={story.image ? 'md:col-span-2 lg:col-span-2' : ''}>
              <figure className="flex h-full flex-col overflow-hidden rounded-3xl bg-card">
                {story.image && (
                  <div className="relative aspect-[16/9]">
                    <Image src={story.image} alt={story.alt ?? ''} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                  <blockquote className="font-serif text-xl font-light leading-snug text-pretty">“{story.quote}”</blockquote>
                  <figcaption className="text-sm">
                    <span className="font-semibold">{story.name}</span>
                    <span className="text-ink-muted"> · {story.place}</span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>

        <dl className="mt-16 grid gap-8 border-t border-ink/15 pt-10 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-serif text-6xl font-light text-ink">{stat.value}</dd>
              <dd className="text-sm leading-snug text-ink-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

import { Reveal } from '@/components/reveal'

const stats = [
  { value: '5', label: 'steps in the CARES method' },
  { value: '72', label: 'hours — the first milestone' },
  { value: '12', label: 'months of deliberate drills' },
]

export function StatBand() {
  return (
    <section aria-label="The method in numbers" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <dl className="grid gap-10 border-y border-brass/40 py-12 sm:grid-cols-3 sm:gap-6">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100}>
              <div className="sm:px-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span aria-hidden="true" className="block font-serif text-8xl leading-none text-teal sm:text-9xl">
                    {stat.value}
                  </span>
                  <span className="eyebrow mt-4 block text-ink-muted">
                    <span className="sr-only">{stat.value} </span>
                    {stat.label}
                  </span>
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

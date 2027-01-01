import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export function Story() {
  return (
    <section id="story" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <figure className="relative mx-auto max-w-sm pb-10 lg:sticky lg:top-28 lg:mx-0 lg:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-brass/60 shadow-[0_24px_60px_-30px_rgba(28,31,34,0.5)]">
                  <Image
                    src="/images/peace-shree.jpg"
                    alt="Peace Shree, founder of Peaceful Peak Preparedness, smiling in front of Mount Hood."
                    fill
                    sizes="(min-width: 1024px) 32rem, 24rem"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="absolute -bottom-0 right-0 max-w-[15rem] rounded-2xl border border-brass/50 bg-ink-deep px-5 py-4 text-paper shadow-xl shadow-black/30 sm:-right-4 lg:-right-6">
                  <p className="eyebrow text-brass">Forged in extremes</p>
                  <p className="mt-2 font-serif text-lg">Kansas → Alaska → Oregon</p>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <p className="eyebrow text-ink-muted">The Lead Expeditionist’s Briefing</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.15] text-balance sm:text-5xl">
                The world is loud. Your preparation should be <em className="text-teal">quiet.</em>
              </h2>
              <div className="mt-6 max-w-3xl space-y-5 leading-relaxed text-ink-muted sm:text-lg">
                <p>
                  You carry a weight most people never see: the unseen load of navigating a world that was not built
                  for your Navigator. Whether it is a power outage shattering a routine or the sensory chaos of a
                  crowded station, for your family, preparedness is not a hobby. It is a life-safety requirement.
                </p>
                <p>
                  Peace Shree builds her method from lived terrain: tornado-prone Kansas, icy Missouri, the sub-zero
                  winters of Fairbanks, Alaska. A decade as a Behavioral Health Technician on the front lines of
                  crisis. Years as a Journeyman Line Clearance Tree Trimmer and Foreman, one of the first
                  African-American women to excel in the field.
                </p>
                <p>
                  Today she lives in Oregon near her sister and family. Her most important role is being a mother.
                  Peaceful Peak Preparedness exists to move households from reactive panic to the quiet authority of a
                  Lead Expeditionist.
                </p>
              </div>

              <figure className="mt-10 max-w-3xl border-l-2 border-brass pl-6">
                <blockquote className="font-serif text-xl leading-relaxed sm:text-2xl">
                  “We do not wait for the storm to test the lines. We rig the system now, so we can lead with peace.”
                </blockquote>
                <figcaption className="eyebrow mt-4 text-ink-muted">Foreman’s Note · Peace Shree</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

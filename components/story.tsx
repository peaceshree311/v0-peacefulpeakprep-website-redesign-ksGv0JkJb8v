import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export function Story() {
  return (
    <section id="story" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative mx-auto max-w-md lg:sticky lg:top-28 lg:mx-0 lg:max-w-none">
                <div aria-hidden="true" className="absolute -inset-3 rounded-3xl border border-brass/35" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/detail-hands.png"
                    alt="A mother's hands fastening a child's canvas backpack strap in warm morning light at the doorway of their home."
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-2 rounded-2xl border border-border bg-card px-5 py-4 shadow-[0_20px_50px_-24px_rgba(16,36,44,0.4)] sm:-right-6">
                  <p className="eyebrow text-brass">Forged in extremes</p>
                  <p className="mt-1 font-serif text-xl">Kansas → Alaska → Oregon</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <p className="eyebrow text-brass">The Lead Expeditionist’s Briefing</p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-balance sm:text-5xl">
                The world is loud. Your preparation should be <em className="italic">quiet</em>.
              </h2>
              <div className="mt-6 space-y-5 leading-relaxed text-ink-muted sm:text-lg">
                <p>
                  You carry a weight most people never see — the unseen load of navigating a world
                  that was not built for your Navigator. Whether it is a power outage shattering a
                  routine or the sensory chaos of a crowded station, for your family preparedness is
                  not a hobby. It is a life-safety requirement.
                </p>
                <p>
                  Peace Shree — The Peaceful Expeditionist — builds her method from lived terrain:
                  tornado-prone Kansas, icy Missouri, the sub-zero winters of Fairbanks, Alaska. A
                  decade as a Behavioral Health Technician on the front lines of crisis. Years as a
                  Journeyman Line Clearance Tree Trimmer and Foreman — one of the first
                  African-American women to excel in the field.
                </p>
                <p>
                  Today she lives in Oregon near her sister and family. Her most important role is
                  being a mother. Peaceful Peak Preparedness exists to move households from reactive
                  panic to the quiet authority of a Lead Expeditionist.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <figure className="mt-10 border-l-2 border-brass pl-6">
                <blockquote className="font-serif text-2xl font-light italic leading-snug text-ink sm:text-3xl">
                  “We do not wait for the storm to test the lines. We rig the system now, so we can
                  lead with peace.”
                </blockquote>
                <figcaption className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-muted">
                  Foreman’s Note · Peace Shree
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

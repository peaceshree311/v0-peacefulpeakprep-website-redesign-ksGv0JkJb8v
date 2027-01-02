import { Phone } from 'lucide-react'
import { CRISIS_RESOURCES } from '@/lib/drills/safety'

export function CrisisCard({ onBack }: { onBack: () => void }) {
  return (
    <section
      role="alert"
      aria-labelledby="crisis-heading"
      className="mx-auto max-w-3xl rounded-2xl border border-brass/60 bg-ink-deep p-6 text-paper sm:p-10"
    >
      <p className="eyebrow text-brass">Pausing the practice</p>
      <h2 id="crisis-heading" className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl">
        What you wrote matters more than a drill.
      </h2>
      <p className="mt-4 max-w-xl leading-relaxed text-paper/80">
        This game is not the right tool for this moment, so we have stopped it. You deserve a real person right
        now. These lines are free, private and there for you.
      </p>

      <ul className="mt-8 grid gap-3">
        {CRISIS_RESOURCES.map((resource) => (
          <li key={resource.id}>
            <a
              href={resource.href}
              className="flex items-start gap-4 rounded-xl border border-paper/20 p-5 transition-colors hover:border-brass hover:bg-paper/5"
            >
              <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-magenta text-paper">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="eyebrow block text-paper/60">{resource.title}</span>
                <span className="mt-1 block font-serif text-xl">{resource.action}</span>
                <span className="mt-1 block text-sm leading-relaxed text-paper/70">{resource.detail}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm leading-relaxed text-paper/65">
        Nothing you typed was saved or sent anywhere.
      </p>

      <button
        type="button"
        onClick={onBack}
        className="mt-8 inline-flex items-center rounded-full border border-paper/30 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-paper transition-colors hover:border-paper/70 hover:bg-paper/5"
      >
        Back to the drills
      </button>
    </section>
  )
}

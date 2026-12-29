'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, FileDown, Plus, Trash2, UserPlus } from 'lucide-react'
import { PeakMark } from '@/components/logo'
import { ShareActions } from '@/components/share-actions'
import { cn } from '@/lib/utils'

type Person = { name: string; meds: string; allergies: string; calms: string }
type Contact = { name: string; phone: string }
type Plan = {
  family: string
  meet1: string
  meet2: string
  outContact: Contact
  contacts: Contact[]
  people: Person[]
  pets: string
  skill: string
  kit: string[]
}

const kitItems = [
  'Water — 1 gallon per person per day',
  'Three days of no-cook food',
  'Headlamp for every adult',
  'Lantern for the gathering room',
  'Battery bank per phone',
  'Battery or crank radio',
  'First-aid kit',
  'Seven days of medications',
  'Copies of IDs and insurance',
  'Cash in small bills',
  'Comfort items and headphones',
  'Pet food, leash and carrier',
]

const skills = [
  'Shut off the water main',
  'Find the breaker panel in the dark',
  'Stop heavy bleeding',
  'Run a ten-minute drill',
  'Use a fire extinguisher',
]

const emptyPerson: Person = { name: '', meds: '', allergies: '', calms: '' }

const initial: Plan = {
  family: '',
  meet1: '',
  meet2: '',
  outContact: { name: '', phone: '' },
  contacts: [{ name: '', phone: '' }],
  people: [{ ...emptyPerson }],
  pets: '',
  skill: skills[0],
  kit: [],
}

function encode(plan: Plan) {
  const bytes = new TextEncoder().encode(JSON.stringify(plan))
  let binary = ''
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)))
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function decode(value: string): Plan | null {
  try {
    const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    const parsed = JSON.parse(new TextDecoder().decode(bytes))
    return { ...initial, ...parsed }
  } catch {
    return null
  }
}

const field =
  'w-full rounded-xl border border-border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brass focus:outline-none'

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <input className={field} value={value} placeholder={placeholder} maxLength={200} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function Section({ letter, title, children }: { letter: string; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-serif text-lg text-paper">{letter}</span>
        <h2 className="font-serif text-2xl font-light">{title}</h2>
      </div>
      <div className="mt-6 flex flex-col gap-4">{children}</div>
    </section>
  )
}

export function NavigatorFile() {
  const [plan, setPlan] = useState<Plan>(initial)
  const loaded = useRef(false)

  useEffect(() => {
    const match = window.location.hash.match(/^#(?:plan-|d=)([A-Za-z0-9_-]+)/)
    const fromLink = match ? decode(match[1]) : null
    if (fromLink) setPlan(fromLink)
    loaded.current = true
  }, [])

  useEffect(() => {
    if (!loaded.current) return
    const id = window.setTimeout(() => {
      // "#plan-" keeps the hash a valid CSS id selector (base64url has no "=" padding) for tools that query location.hash.
      window.history.replaceState(null, '', `#plan-${encode(plan)}`)
    }, 300)
    return () => window.clearTimeout(id)
  }, [plan])

  const update = <K extends keyof Plan>(key: K, value: Plan[K]) => setPlan((prev) => ({ ...prev, [key]: value }))

  const filled = [
    plan.family,
    plan.meet1,
    plan.outContact.phone,
    plan.contacts.some((c) => c.phone) ? 'x' : '',
    plan.people.some((p) => p.name) ? 'x' : '',
    plan.kit.length >= 6 ? 'x' : '',
  ].filter(Boolean).length
  const percent = Math.round((filled / 6) * 100)

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-12 print:hidden">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <Section letter="A" title="Where we go">
            <Field label="Household name" value={plan.family} onChange={(v) => update('family', v)} placeholder="The Rivera household" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Meeting point near home" value={plan.meet1} onChange={(v) => update('meet1', v)} placeholder="Oak tree at the end of the block" />
              <Field label="Meeting point across town" value={plan.meet2} onChange={(v) => update('meet2', v)} placeholder="Grandma’s porch, 14 Elm St" />
            </div>
          </Section>

          <Section letter="A" title="Who we call">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Out-of-area contact"
                value={plan.outContact.name}
                onChange={(v) => update('outContact', { ...plan.outContact, name: v })}
                placeholder="Aunt Rosa (Denver)"
              />
              <Field
                label="Their phone"
                value={plan.outContact.phone}
                onChange={(v) => update('outContact', { ...plan.outContact, phone: v })}
                placeholder="(555) 010-2030"
              />
            </div>
            {plan.contacts.map((contact, index) => (
              <div key={index} className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
                <Field
                  label={`Local contact ${index + 1}`}
                  value={contact.name}
                  onChange={(v) => update('contacts', plan.contacts.map((c, i) => (i === index ? { ...c, name: v } : c)))}
                  placeholder="Neighbor, school, doctor"
                />
                <Field
                  label="Phone"
                  value={contact.phone}
                  onChange={(v) => update('contacts', plan.contacts.map((c, i) => (i === index ? { ...c, phone: v } : c)))}
                />
                <button
                  type="button"
                  aria-label={`Remove contact ${index + 1}`}
                  onClick={() => update('contacts', plan.contacts.filter((_, i) => i !== index))}
                  className="grid h-12 w-12 place-items-center rounded-xl border border-border text-ink-muted hover:text-ink"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => update('contacts', [...plan.contacts, { name: '', phone: '' }].slice(0, 8))}
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink"
            >
              <Plus className="h-4 w-4" aria-hidden="true" /> Add a contact
            </button>
          </Section>

          <Section letter="C" title="Each person’s page">
            {plan.people.map((person, index) => (
              <div key={index} className="rounded-2xl border border-border p-5">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-brass">Person {index + 1}</p>
                  {plan.people.length > 1 && (
                    <button
                      type="button"
                      onClick={() => update('people', plan.people.filter((_, i) => i !== index))}
                      className="text-sm text-ink-muted hover:text-ink"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {(['name', 'meds', 'allergies', 'calms'] as const).map((key) => (
                    <Field
                      key={key}
                      label={{ name: 'Name', meds: 'Medications & doses', allergies: 'Allergies', calms: 'What calms them' }[key]}
                      value={person[key]}
                      onChange={(v) => update('people', plan.people.map((p, i) => (i === index ? { ...p, [key]: v } : p)))}
                      placeholder={{ name: 'Maya, age 7', meds: 'None', allergies: 'Peanuts', calms: 'Headphones, weighted blanket' }[key]}
                    />
                  ))}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => update('people', [...plan.people, { ...emptyPerson }].slice(0, 10))}
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink"
            >
              <Plus className="h-4 w-4" aria-hidden="true" /> Add a person
            </button>
            <Field label="Pets & vet" value={plan.pets} onChange={(v) => update('pets', v)} placeholder="Juniper (dog) — Dr. Lee, (555) 010-4455" />
          </Section>

          <Section letter="R" title="72-hour kit">
            <div className="grid gap-2 sm:grid-cols-2">
              {kitItems.map((item) => {
                const on = plan.kit.includes(item)
                return (
                  <label
                    key={item}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brass',
                      on ? 'border-brass bg-brass/10' : 'border-border hover:border-brass/60',
                    )}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={on}
                      onChange={() => update('kit', on ? plan.kit.filter((k) => k !== item) : [...plan.kit, item])}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid h-5 w-5 shrink-0 place-items-center rounded-md border',
                        on ? 'border-brass bg-brass text-ink-deep' : 'border-ink/25',
                      )}
                    >
                      {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                    {item}
                  </label>
                )
              })}
            </div>
          </Section>

          <Section letter="E" title="This month’s skill">
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Skill of the month">
              {skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  role="radio"
                  aria-checked={plan.skill === skill}
                  onClick={() => update('skill', skill)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm transition-colors',
                    plan.skill === skill ? 'border-ink bg-ink text-paper' : 'border-border hover:border-ink/40',
                  )}
                >
                  {skill}
                </button>
              ))}
            </div>
          </Section>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 flex flex-col gap-4">
            <div className="rounded-3xl bg-ink-deep p-6 text-paper sm:p-8">
              <p className="eyebrow text-brass-bright">File complete</p>
              <p className="mt-3 font-serif text-6xl font-light">{percent}%</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-paper/10">
                <div className="h-full rounded-full bg-brass-bright transition-[width] duration-500" style={{ width: `${percent}%` }} />
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-bright"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </button>
              <p className="mt-3 text-xs leading-relaxed text-paper/50">Opens your print dialog — choose “Save as PDF”.</p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <UserPlus className="h-5 w-5 text-brass" aria-hidden="true" />
                <p className="font-serif text-xl">Invite your household</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Your whole file lives in this link — nothing is stored on our servers. Send it to your partner so they can add
                their meds and the dog’s vet, then they send the updated link back.
              </p>
              <div className="mt-5">
                <ShareActions text="Can you add your part to our family preparedness file?" />
              </div>
            </div>
          </div>
        </aside>
      </div>

      <article className="hidden print:block">
        <header className="flex items-center justify-between border-b-2 border-ink pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em]">Navigator’s File</p>
            <h1 className="mt-1 font-serif text-3xl">{plan.family || 'Our household'}</h1>
          </div>
          <PeakMark className="h-12 w-12" />
        </header>
        <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
          <div>
            <h2 className="font-serif text-lg">Where we meet</h2>
            <p className="mt-1">Near home: {plan.meet1 || '—'}</p>
            <p>Across town: {plan.meet2 || '—'}</p>
          </div>
          <div>
            <h2 className="font-serif text-lg">Who we call</h2>
            <p className="mt-1">
              Out of area: {plan.outContact.name || '—'} {plan.outContact.phone}
            </p>
            {plan.contacts
              .filter((c) => c.name || c.phone)
              .map((c, i) => (
                <p key={i}>
                  {c.name} {c.phone}
                </p>
              ))}
          </div>
        </div>
        <h2 className="mt-6 font-serif text-lg">Each person</h2>
        <table className="mt-2 w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-ink">
              <th className="py-1">Name</th>
              <th>Medications</th>
              <th>Allergies</th>
              <th>What calms them</th>
            </tr>
          </thead>
          <tbody>
            {plan.people.map((p, i) => (
              <tr key={i} className="border-b border-ink/20 align-top">
                <td className="py-1">{p.name || '—'}</td>
                <td>{p.meds}</td>
                <td>{p.allergies}</td>
                <td>{p.calms}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {plan.pets && <p className="mt-3 text-sm">Pets & vet: {plan.pets}</p>}
        <h2 className="mt-6 font-serif text-lg">72-hour kit</h2>
        <ul className="mt-2 grid grid-cols-2 gap-1 text-sm">
          {kitItems.map((item) => (
            <li key={item}>
              {plan.kit.includes(item) ? '☑' : '☐'} {item}
            </li>
          ))}
        </ul>
        <h2 className="mt-6 font-serif text-lg">Skill of the month</h2>
        <p className="mt-1 text-sm">{plan.skill}</p>
        <p className="mt-10 text-xs">Peaceful Peak Preparedness · peacefulpeakprep.com · Calm · Access · Resources · Empowered · Secure</p>
      </article>
    </>
  )
}

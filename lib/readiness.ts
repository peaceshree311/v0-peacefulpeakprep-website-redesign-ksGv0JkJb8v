export type Household = 's' | 'f' | 'n'
export type Pillar = 'C' | 'A' | 'R' | 'E' | 'S'

export const households: { id: Household; label: string; detail: string }[] = [
  { id: 's', label: 'Solo woman', detail: 'Living alone or often on your own' },
  { id: 'f', label: 'Family with kids', detail: 'Little ones, teens, or both' },
  { id: 'n', label: 'Neurodiverse household', detail: 'Sensory, routine or communication needs' },
]

type Question = {
  pillar: Pillar
  prompt: string | Record<Household, string>
  options: [string, string, string, string]
}

export const questions: Question[] = [
  {
    pillar: 'C',
    prompt: 'The power cuts out at 9 p.m. What happens in your body first?',
    options: ['A panic spiral', 'Racing thoughts, but I cope', 'Uneasy, then I act', 'Calm — I know the first move'],
  },
  {
    pillar: 'C',
    prompt: {
      s: 'Do you have a go-to way to steady yourself under stress?',
      f: 'Could your kids say what to do if they feel scared during an emergency?',
      n: 'Does your household have a sensory calm-down plan for disruptions?',
    },
    options: ['Not yet', 'Loosely', 'Mostly', 'Yes, and we practice it'],
  },
  {
    pillar: 'A',
    prompt: {
      s: 'Does someone know where you would go if you had to leave home fast?',
      f: 'Does your family have a meeting point outside the home?',
      n: 'Is there a familiar, low-stimulus meeting place everyone knows?',
    },
    options: ['No', 'I have thought about it', 'Chosen, not shared', 'Chosen and everyone knows'],
  },
  {
    pillar: 'A',
    prompt: 'Could you reach your key people if cell networks were jammed?',
    options: ['Probably not', 'Maybe', 'We have a text-first plan', 'Out-of-area contact + written list'],
  },
  {
    pillar: 'R',
    prompt: 'How long could your home run on stored water, food and light?',
    options: ['Under a day', 'About a day', 'Three days', 'A week or more'],
  },
  {
    pillar: 'R',
    prompt: {
      s: 'Is a go-bag packed and ready by the door?',
      f: 'Does each child have meds, ID and a comfort item packed?',
      n: 'Are each person’s meds, comfort items and routines written down and packed?',
    },
    options: ['Nothing packed', 'Some of it', 'Most of it', 'All of it, checked recently'],
  },
  {
    pillar: 'E',
    prompt: 'How often does your household practice a drill?',
    options: ['Never', 'Once, years ago', 'About once a year', 'A few times a year'],
  },
  {
    pillar: 'E',
    prompt: 'Which skills could you use today without looking up a video?',
    options: ['None yet', 'Basic first aid', 'First aid + shutting off utilities', 'Several, practiced'],
  },
  {
    pillar: 'S',
    prompt: 'How ready is your home for the most likely disruption where you live?',
    options: ['I have not assessed it', 'I know the risks', 'Some measures in place', 'Hardened and reviewed'],
  },
]

export function promptFor(question: Question, household: Household) {
  return typeof question.prompt === 'string' ? question.prompt : question.prompt[household]
}

export const pillarNames: Record<Pillar, string> = {
  C: 'Calm',
  A: 'Access',
  R: 'Resources',
  E: 'Empowered',
  S: 'Secure',
}

const archetypes = [
  { min: 0, name: 'Trailhead', line: 'One weekend from calm.' },
  { min: 3, name: 'Switchback', line: 'Every turn is gaining altitude.' },
  { min: 5, name: 'Base Camp', line: 'The foundation is set. Now practice.' },
  { min: 7, name: 'Ridgeline', line: 'Steady footing, a few gaps to close.' },
  { min: 9, name: 'Summit', line: 'Ready — and calm about it.' },
]

export const archetypeLadder = archetypes

const nextSteps: Record<Pillar, { title: string; body: string; href: string; cta: string }> = {
  C: {
    title: 'Practice a 90-second reset',
    body: 'Learn the box-breath and the first-move script so the calm part of your brain leads.',
    href: '/base-camp/1',
    cta: 'Start Day 1',
  },
  A: {
    title: 'Fill in your Navigator’s File',
    body: 'Pick a meeting point, an out-of-area contact and a text-first plan — then share it.',
    href: '/plan',
    cta: 'Build my file',
  },
  R: {
    title: 'Stage your first 72 hours',
    body: 'Water, light and power sized for your real home — not a bunker.',
    href: '/guides/72-hour-kit-rental-apartment',
    cta: 'Read the guide',
  },
  E: {
    title: 'Run one drill this month',
    body: 'A ten-minute practice turns a procedure into muscle memory. Bring friends.',
    href: '/host',
    cta: 'Get the host kit',
  },
  S: {
    title: 'Harden the most likely risk',
    body: 'Choose the one disruption most likely where you live and close its biggest gap.',
    href: '/guides',
    cta: 'Find your guide',
  },
}

export type Result = {
  household: Household
  answers: number[]
  score: number
  archetype: (typeof archetypes)[number]
  pillars: { pillar: Pillar; name: string; value: number }[]
  steps: (typeof nextSteps)[Pillar][]
}

export function encodeResult(household: Household, answers: number[]) {
  return `${household}${answers.join('')}`
}

export function decodeResult(id: string): Result | null {
  if (!new RegExp(`^[sfn][0-3]{${questions.length}}$`).test(id)) return null
  const household = id[0] as Household
  const answers = id.slice(1).split('').map(Number)
  const total = answers.reduce((sum, value) => sum + value, 0)
  const score = Math.round((total / (questions.length * 3)) * 10)
  const archetype = [...archetypes].reverse().find((item) => score >= item.min) ?? archetypes[0]

  const pillars = (Object.keys(pillarNames) as Pillar[]).map((pillar) => {
    const values = questions.flatMap((question, index) => (question.pillar === pillar ? [answers[index]] : []))
    return {
      pillar,
      name: pillarNames[pillar],
      value: values.reduce((sum, value) => sum + value, 0) / (values.length * 3),
    }
  })

  const steps = [...pillars]
    .sort((a, b) => a.value - b.value)
    .slice(0, 3)
    .map((item) => nextSteps[item.pillar])

  return { household, answers, score, archetype, pillars, steps }
}

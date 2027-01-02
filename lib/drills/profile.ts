export interface PressureChip {
  id: string
  label: string
  title: string
  strength: string
  practice: string
}

export const PRESSURE_CHIPS: PressureChip[] = [
  {
    id: 'freeze',
    label: 'I freeze and overthink',
    title: 'Thoughtful Observer',
    strength: 'you go quiet and notice the details others miss',
    practice: 'a slow exhale to get moving',
  },
  {
    id: 'lead',
    label: 'I take the lead',
    title: 'Steady Lead',
    strength: 'you step forward when things get loud',
    practice: 'a quick pause to check in with everyone',
  },
  {
    id: 'calm',
    label: 'I try to keep everyone calm',
    title: 'Anchor',
    strength: 'you bring warmth to a tense room',
    practice: 'refilling your own cup before everyone else\u2019s',
  },
  {
    id: 'leave',
    label: 'I want to leave fast',
    title: 'Quick Scout',
    strength: 'you read exits and energy in seconds',
    practice: 'choosing your exit on purpose, not by panic',
  },
]

export function buildProfileLine(chipIds: string[]): string {
  const chosen = PRESSURE_CHIPS.filter((chip) => chipIds.includes(chip.id))
  if (chosen.length === 0) {
    return 'A Navigator still mapping their style: every drill helps you notice what steadies you.'
  }
  if (chosen.length === 1) {
    const [chip] = chosen
    return `The ${chip.title}: ${chip.strength}. Your practice is ${chip.practice}.`
  }
  const [first, second] = chosen
  return `The ${first.title} with a ${second.title} streak: ${first.strength}, and ${second.strength}. Your practice is ${first.practice}.`
}

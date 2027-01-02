export type Mood = 'curious' | 'tense' | 'calm' | 'confident' | 'grounded'
export type CaresStep = 'C' | 'A' | 'R' | 'E' | 'S'
export type Quality = 'steady' | 'workable' | 'steeper'
export type ScenarioIcon = 'earthquake' | 'fire' | 'panic' | 'crowd' | 'situation'

export const CARES_LABEL: Record<CaresStep, { name: string; line: string }> = {
  C: { name: 'Calm', line: 'Regulate first. A steady breath makes every next move clearer.' },
  A: { name: 'Access', line: 'Know your terrain: what you actually know versus what you are guessing.' },
  R: { name: 'Resources', line: 'Reach for the layered tools, people and supplies already within reach.' },
  E: { name: 'Empowered', line: 'Choose one small, practiced action instead of waiting to feel ready.' },
  S: { name: 'Secure', line: 'Protect your perimeter: your body, your boundaries and your people.' },
}

export interface Choice {
  id: string
  label: string
  outcome: string
  why?: string
  possibilities?: string[]
  quality: Quality
  mood: Mood
  next?: string
}

export interface Step {
  id: string
  cares: CaresStep
  scene: string
  prompt: string
  note?: string
  steadier: string
  choices: Choice[]
}

export interface Reflection {
  usualMove: string
  betterMove: string
  why: string
  cares: CaresStep
  action: string
}

export interface Scenario {
  reflection?: Reflection
  id: string
  title: string
  icon: ScenarioIcon
  kind: 'safety' | 'regulation' | 'social' | 'personal'
  cares: CaresStep[]
  blurb: string
  minutes: number
  practiceNotice: boolean
  intro: string
  start: string
  steps: Step[]
  takeaways: string[]
  source?: string
}

export interface PathEntry {
  stepId: string
  choiceId: string
}

export interface AvatarConfig {
  skin: number
  hair: 'braids' | 'twists' | 'curls' | 'waves' | 'short'
  headwear: 'none' | 'beanie' | 'cap'
  outerwear: 'magenta' | 'teal' | 'olive' | 'navy'
  accessory: 'none' | 'glasses' | 'headphones'
}

export const DEFAULT_AVATAR: AvatarConfig = {
  skin: 3,
  hair: 'braids',
  headwear: 'none',
  outerwear: 'magenta',
  accessory: 'none',
}

export interface NavigatorProfile {
  chips: string[]
  text: string
  line: string
}

export interface BadgeRecord {
  best: number
  runs: number
  earnedAt: string
}

export interface SavedSituation {
  text: string
  savedAt: string
}

export interface DrillStore {
  avatar: AvatarConfig | null
  profile: NavigatorProfile | null
  points: number
  badges: Record<string, BadgeRecord>
  situations: SavedSituation[]
}

export const EMPTY_STORE: DrillStore = {
  avatar: null,
  profile: null,
  points: 0,
  badges: {},
  situations: [],
}

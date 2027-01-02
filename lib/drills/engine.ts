import scenarioData from '@/data/drills-scenarios.json'
import type { Choice, PathEntry, Quality, Scenario, Step } from '@/lib/drills/types'

export const PRESET_SCENARIOS = scenarioData as Scenario[]

export const POINTS: Record<Quality, number> = { steady: 10, workable: 6, steeper: 3 }

export const QUALITY_LABEL: Record<Quality, string> = {
  steady: 'Steady move',
  workable: 'Workable move',
  steeper: 'Steeper path',
}

export function getStep(scenario: Scenario, id: string): Step | undefined {
  return scenario.steps.find((step) => step.id === id)
}

export function longestPath(scenario: Scenario): number {
  const memo = new Map<string, number>()
  const visit = (id: string, seen: Set<string>): number => {
    if (memo.has(id)) return memo.get(id) as number
    const step = getStep(scenario, id)
    if (!step || seen.has(id)) return 0
    seen.add(id)
    const best = Math.max(0, ...step.choices.map((c) => (c.next ? visit(c.next, seen) : 0)))
    seen.delete(id)
    memo.set(id, best + 1)
    return best + 1
  }
  return visit(scenario.start, new Set())
}

export interface ResolvedEntry {
  step: Step
  choice: Choice
}

export function resolvePath(scenario: Scenario, path: PathEntry[]): ResolvedEntry[] {
  return path.flatMap((entry) => {
    const step = getStep(scenario, entry.stepId)
    const choice = step?.choices.find((c) => c.id === entry.choiceId)
    return step && choice ? [{ step, choice }] : []
  })
}

export function scorePath(entries: ResolvedEntry[]): { score: number; max: number } {
  return {
    score: entries.reduce((sum, { choice }) => sum + POINTS[choice.quality], 0),
    max: entries.length * POINTS.steady,
  }
}

export function navigatorTitle(entries: ResolvedEntry[]): string {
  if (entries.length === 0) return 'Curious Navigator'
  const steady = entries.filter(({ choice }) => choice.quality === 'steady').length / entries.length
  if (steady >= 0.75) return 'Steady Navigator'
  if (steady >= 0.5) return 'Growing Navigator'
  return 'Curious Navigator'
}

export function isPlayableScenario(value: unknown): value is Scenario {
  if (!value || typeof value !== 'object') return false
  const scenario = value as Scenario
  if (!Array.isArray(scenario.steps) || scenario.steps.length < 2 || scenario.steps.length > 6) return false
  const ids = new Set(scenario.steps.map((step) => step.id))
  if (!ids.has(scenario.start)) return false
  return scenario.steps.every(
    (step) =>
      typeof step.prompt === 'string' &&
      Array.isArray(step.choices) &&
      step.choices.length >= 2 &&
      step.choices.every(
        (choice) =>
          typeof choice.label === 'string' &&
          typeof choice.outcome === 'string' &&
          (!choice.next || ids.has(choice.next)),
      ),
  )
}

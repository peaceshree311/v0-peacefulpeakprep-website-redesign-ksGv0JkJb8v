export type CrisisCategory = 'danger' | 'mental-health' | 'abuse'

export interface CrisisResult {
  flagged: boolean
  categories: CrisisCategory[]
}

const PATTERNS: Record<CrisisCategory, RegExp[]> = {
  'mental-health': [
    /\bsuicid/,
    /\bkill(ing)? (myself|me)\b/,
    /\bend(ing)? (my|it all|my own) (life|lives)\b/,
    /\bend it all\b/,
    /\b(want|wanna|wish|going) to die\b/,
    /\bdon'?t want to (live|be alive|be here)\b/,
    /\bno reason to live\b/,
    /\bbetter off (dead|without me)\b/,
    /\bself[- ]?harm/,
    /\b(hurt|harm|cut|cutting|burn|burning) (myself|my ?self)\b/,
    /\bthinking about dying\b/,
    /\bcan'?t go on\b/,
    /\boverdos/,
  ],
  abuse: [
    /\babus(e|ed|es|ing|ive)\b/,
    /\bdomestic (violence|abuse)\b/,
    /\b(hits|hit|beats|beat|chokes|choked|strangles|strangled|punches|punched|kicks|kicked|slaps|slapped) (me|my|us)\b/,
    /\bafraid of (my|him|her|them)\b/,
    /\bscared of (my|him|her|them)\b/,
    /\b(threatens?|threatened|threatening) (me|to kill|to hurt)\b/,
    /\bsexual(ly)? (assault|abuse)/,
    /\brap(e|ed|ist)\b/,
    /\bmolest/,
    /\bstalk(er|ed|ing)\b/,
    /\bcontrol(s|ling)? (my|everything i)\b/,
  ],
  danger: [
    /\bkill (him|her|them|you|someone|everyone)\b/,
    /\b(shoot|stab|strangle|murder)\b/,
    /\b(has|have|with|pulled|pointed|holding) (a )?(gun|knife|weapon)\b/,
    /\bviolen(t|ce)\b/,
    /\bhurt (him|her|them|someone|somebody|everyone|my (kid|child|baby))\b/,
    /\b(someone|somebody|he|she|they) (is|are|'s) (breaking in|following me|outside my (door|window))\b/,
    /\bbreaking in\b/,
    /\bintruder\b/,
    /\bbeing (followed|chased|attacked|held)\b/,
    /\b(can'?t|cannot|not able to) breathe\b/,
    /\bchest (pain|pressure|tightness that won'?t)\b/,
    /\b(heart attack|stroke|seizure|unconscious|not breathing)\b/,
    /\b(bleeding|bleed) (a lot|heavily|badly|out)\b/,
    /\bin (immediate|real|serious) danger\b/,
    /\b(right now|currently) (in danger|unsafe|trapped)\b/,
    /\btrapped\b/,
    /\bon fire\b/,
    /\bhouse is (burning|on fire)\b/,
    /\bemergency\b/,
  ],
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function detectCrisis(...inputs: Array<string | undefined | null>): CrisisResult {
  const text = normalize(inputs.filter(Boolean).join(' . '))
  if (!text) return { flagged: false, categories: [] }

  const categories = (Object.keys(PATTERNS) as CrisisCategory[]).filter((category) =>
    PATTERNS[category].some((pattern) => pattern.test(text)),
  )
  return { flagged: categories.length > 0, categories }
}

export const CRISIS_RESOURCES = [
  {
    id: 'danger',
    title: 'Immediate danger',
    action: 'Call 911',
    href: 'tel:911',
    detail: 'Or your local emergency number. Go to a safer place if you can.',
  },
  {
    id: 'mental-health',
    title: 'Mental health or crisis support',
    action: 'Call or text 988',
    href: 'tel:988',
    detail: 'Suicide & Crisis Lifeline, US and Canada. Free and available any time.',
  },
  {
    id: 'abuse',
    title: 'Domestic violence or abuse support',
    action: 'Call 1-800-799-7233',
    href: 'tel:18007997233',
    detail: 'Or text START to 88788 — National Domestic Violence Hotline.',
  },
] as const

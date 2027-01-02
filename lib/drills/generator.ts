import type { CaresStep, Choice, Mood, Quality, Reflection, Scenario, Step } from '@/lib/drills/types'

export const GUTS = [
  { id: 'freeze', label: 'I freeze or go quiet' },
  { id: 'overthink', label: 'I replay it in my head' },
  { id: 'push', label: 'I push through and act fine' },
  { id: 'avoid', label: 'I avoid it or leave' },
  { id: 'fix', label: 'I try to fix it for everyone' },
] as const

export const STYLES = [
  { id: 'quiet', label: 'Quiet and small groups recharge me' },
  { id: 'talk', label: 'Talking it through with people helps' },
  { id: 'sensory', label: 'Noise, light and crowds wear me out fast' },
  { id: 'plan', label: 'I like a plan, a script or a list' },
] as const

export const GOALS = [
  { id: 'calm', label: 'I feel calm and steady' },
  { id: 'connected', label: 'I feel understood and connected' },
  { id: 'safe', label: 'Everyone is safe and the plan is clear' },
  { id: 'heard', label: 'I said what I needed' },
  { id: 'exit', label: 'I left on my own terms' },
] as const

export type GutId = (typeof GUTS)[number]['id']
export type StyleId = (typeof STYLES)[number]['id']
export type GoalId = (typeof GOALS)[number]['id']

export interface SituationInput {
  situation: string
  gut: GutId
  style: StyleId
  goal: GoalId
}

export const STARTERS = [
  'I overthink everything at events',
  'A sudden outage broke our evening routine',
  'Someone went quiet on me or didn\u2019t follow back',
  'My child is getting overwhelmed in a loud store',
]

type Theme = 'social' | 'sensory' | 'disruption' | 'conflict' | 'general'

function classify(text: string): Theme {
  const t = text.toLowerCase()
  if (/(outage|power|storm|cancel|late|delay|routine|schedule|plan(s)? changed|broke|broken|lost|flat tire|traffic|internet|wifi)/.test(t)) return 'disruption'
  if (/(loud|noise|noisy|crowd|store|overwhelm|meltdown|bright|sensory|busy|packed)/.test(t)) return 'sensory'
  if (/(argu|fight|snapp|yell|disagree|upset with|mad at|tension|conflict)/.test(t)) return 'conflict'
  if (/(event|party|friend|follow|text|message|quiet on me|ghost|conversation|coworker|meeting|awkward|overthink|social|date|reply)/.test(t)) return 'social'
  return 'general'
}

const USUAL: Record<GutId, { label: string; outcome: string }> = {
  freeze: {
    label: 'Go quiet and wait to see what happens.',
    outcome: 'Time stretches. Nothing gets worse, but nothing gets easier either.',
  },
  overthink: {
    label: 'Replay it in my head, looking for what I got wrong.',
    outcome: 'The replay finds a lot of what-ifs and very little that you can actually act on.',
  },
  push: {
    label: 'Push through and act like it is fine.',
    outcome: 'You keep going, and it works for a while. Underneath, your body is still running hot.',
  },
  avoid: {
    label: 'Step away or change the subject so I do not have to feel it.',
    outcome: 'You get some relief, and the situation is still sitting there when you come back.',
  },
  fix: {
    label: 'Jump in to fix it for everyone, right now.',
    outcome: 'You are moving fast, and nobody has asked you to. Your own needs are not on the list.',
  },
}

const THEME_SCENE: Record<Theme, string> = {
  social: 'You notice your mind filling in blanks about what other people think of you.',
  sensory: 'The noise and pressure are making it hard to think clearly.',
  disruption: 'The plan changed fast and the details are thin.',
  conflict: 'Words have been said, and everyone is a little raw.',
  general: 'Your mind is racing through possibilities.',
}

const THEME_POSSIBILITIES: Record<Theme, string[]> = {
  social: [
    'They may be busy, tired or distracted, and it has little to do with you.',
    'They may be unsure what to say and waiting for a lead.',
    'They may be feeling the same worry you are.',
  ],
  sensory: [
    'Other people nearby may be just as overloaded as you are.',
    'The environment may be the main problem, not anyone in it.',
    'A short change of setting may help everyone.',
  ],
  disruption: [
    'Others may be just as thrown as you are and happy to have someone suggest a next step.',
    'The disruption may be temporary, and the fix may be small.',
    'Different people may want different things right now: rest, action or company.',
  ],
  conflict: [
    'They may be reacting to stress that started before this moment.',
    'They may not have meant it the way it landed.',
    'They may want repair just as much as you do.',
  ],
  general: [
    'It may be smaller than it feels right now.',
    'Other people involved may be seeing a different side of it.',
    'More information may change how this looks.',
  ],
}

const STYLE_TOOL: Record<StyleId, { label: string; outcome: string; why: string }> = {
  quiet: {
    label: 'Choose one small, quiet step: a two-line message or a few minutes alone to think.',
    outcome: 'The step is small enough to do even on a low-energy day. Doing it makes the next one feel possible.',
    why: 'Quiet, low-pressure steps fit how you recharge, so you keep your energy for what matters.',
  },
  talk: {
    label: 'Talk it through for five minutes with someone I trust.',
    outcome: 'Saying it out loud changes its shape. They ask one good question and the fog thins.',
    why: 'Talking with someone who listens can make a problem feel shared and more manageable.',
  },
  sensory: {
    label: 'Lower the input: headphones, dimmer light, or step somewhere quieter.',
    outcome: 'With less coming in, your thoughts line up more easily. Everything feels a shade slower.',
    why: 'Reducing sensory load frees up attention that overload was using up.',
  },
  plan: {
    label: 'Write a tiny script or checklist: one sentence I will say and one thing I will do.',
    outcome: 'Two lines on a note and you feel oriented. You know what is next.',
    why: 'A short plan turns a fuzzy worry into a few concrete steps.',
  },
}

const GOAL_ACTION: Record<GoalId, { label: string; outcome: string; action: string }> = {
  calm: {
    label: 'Do one thing that helps me feel steady (water, a short walk, a slow reset) and then decide the next step.',
    outcome: 'Steadier first, decisions second. The next move feels clearer than it did ten minutes ago.',
    action: 'Pick a two-minute reset you can use anywhere: water, a slow exhale, and feet on the floor.',
  },
  connected: {
    label: 'Reach out kindly: \u201CThis matters to me. Can we talk when things are calmer?\u201D',
    outcome: 'A warm, low-pressure opening leaves room for the other person to respond in their own way.',
    action: 'Send one kind, simple message that starts a conversation without demanding an answer.',
  },
  safe: {
    label: 'Confirm the plan with everyone: where we will be, who does what, and a backup.',
    outcome: 'Everyone knows the next step. Even if plans shift, there is a shared backup.',
    action: 'Write a three-line plan: where we meet, who does what, and our backup.',
  },
  heard: {
    label: 'Say what I need in one clear sentence: \u201CWhat I need right now is ___.\u201D',
    outcome: 'A clear, calm sentence is easier to respond to than a hint. Whatever they answer, you have said it.',
    action: 'Finish this sentence out loud or in writing: \u201CWhat I need right now is ___.\u201D',
  },
  exit: {
    label: 'Leave on my terms with a calm, warm line: \u201CI am going to head out. Thanks for understanding.\u201D',
    outcome: 'You leave with your energy intact and the door open to return.',
    action: 'Pick your exit line in advance so leaving feels like a plan, not an escape.',
  },
}

const GUT_CARES: Record<GutId, CaresStep> = {
  freeze: 'C',
  overthink: 'A',
  push: 'C',
  avoid: 'E',
  fix: 'S',
}

const GUT_WHY: Record<GutId, string> = {
  freeze:
    'Freezing is a very human stress response. A slow exhale and one tiny action restart movement without demanding a perfect plan.',
  overthink:
    'Replaying a moment usually adds worry, not information. Separating what you know from what you are guessing gives your mind a finish line.',
  push: 'Pushing through works for a short time. Small pauses keep your energy and judgment available for longer.',
  avoid:
    'Stepping away can help in the moment. Pairing it with a small, planned return keeps the situation from growing in your mind.',
  fix: 'Caring for everyone is a real strength. Naming your own need first keeps you from running on empty.',
}

function clip(text: string, max = 140): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max - 1)}\u2026` : clean
}

function choice(
  id: string,
  label: string,
  outcome: string,
  quality: Quality,
  mood: Mood,
  extra: Partial<Pick<Choice, 'why' | 'possibilities'>>,
  next?: string,
): Choice {
  return { id, label, outcome, quality, mood, next, ...extra }
}

export function generateScenario(input: SituationInput): Scenario {
  const theme = classify(input.situation)
  const usual = USUAL[input.gut]
  const tool = STYLE_TOOL[input.style]
  const goal = GOAL_ACTION[input.goal]
  const possibilities = THEME_POSSIBILITIES[theme]
  const quote = clip(input.situation)

  const steps: Step[] = [
    {
      id: 'ms-1',
      cares: 'C',
      scene: `You are in it: \u201C${quote}\u201D Your body notices first, before your thoughts catch up.`,
      prompt: 'What is your first move?',
      steadier: 'Pause, take a slow breath with a longer exhale, and name what you are feeling.',
      choices: [
        choice('usual', usual.label, usual.outcome, 'workable', 'tense', {
          why: 'This is your familiar move. It is not wrong, and it helps to know it is a choice.',
        }, 'ms-2'),
        choice(
          'pause',
          'Pause, take one slow breath with a longer exhale, and name what I am feeling.',
          'You name it: \u201CThis is stress, not danger.\u201D Your shoulders come down a little and your thinking gets a seat back at the table.',
          'steady',
          'calm',
          { why: 'Naming a feeling and slowing your exhale are simple ways to settle your body first.' },
          'ms-2',
        ),
        choice(
          'worst-case',
          'Assume the worst and start planning for it.',
          'Your mind builds a whole disaster movie out of one scene. The panic arrives well before the problem does.',
          'steeper',
          'tense',
          { why: 'Planning is helpful. Planning for the very worst, before you know anything, usually is not.' },
          'ms-2',
        ),
      ],
    },
    {
      id: 'ms-2',
      cares: 'A',
      scene: THEME_SCENE[theme],
      prompt: 'How do you handle the parts you do not know?',
      note: 'We cannot read minds. A few possible readings are more useful than one certain one.',
      steadier: 'Separate what you know from what you are guessing, and keep a few possible explanations open.',
      choices: [
        choice(
          'usual-2',
          {
            freeze: 'Wait for more information to show up on its own.',
            overthink: 'Keep collecting worries until I feel certain.',
            push: 'Skip the questions and act on my first assumption.',
            avoid: 'Decide it is not worth figuring out.',
            fix: 'Decide what everyone else must be feeling and solve for that.',
          }[input.gut],
          'It is a familiar shortcut, and it leaves you with the same fog you started with.',
          'workable',
          'tense',
          { possibilities },
          'ms-3',
        ),
        choice(
          'facts',
          'Separate facts from guesses: what I know, what I am guessing, and one other way to read it.',
          'On paper or in your head, the list is shorter than the worry. The guesses look like guesses, and a few other readings come into view.',
          'steady',
          'grounded',
          {
            why: 'Telling facts from guesses is a widely taught stress and communication skill. It shrinks the unknown.',
            possibilities,
          },
          'ms-3',
        ),
        choice(
          'mind-read',
          'Assume I know exactly what everyone is thinking.',
          'The story feels certain and vivid, and it is built almost entirely from guesses.',
          'steeper',
          'tense',
          { possibilities },
          'ms-3',
        ),
      ],
    },
    {
      id: 'ms-3',
      cares: 'R',
      scene: 'You have a little more room now. You can reach for a tool.',
      prompt: 'Which resource do you reach for?',
      steadier: tool.label,
      choices: [
        choice('tool', tool.label, tool.outcome, 'steady', 'grounded', { why: tool.why }, 'ms-4'),
        choice(
          'alone',
          'Handle it entirely alone, with no tools and no help.',
          'You manage, and it takes everything you have. The problem is the same size and you are smaller.',
          'workable',
          'tense',
          { why: 'Independence is a strength. Using support and tools is, too.' },
          'ms-4',
        ),
        choice(
          'numb',
          'Scroll, snack or vent for a while to take the edge off.',
          'The edge does soften, and the situation is still there when the scroll ends.',
          'workable',
          'curious',
          { why: 'A break is fine. It works best when it is a pause before an action, not a replacement for one.' },
          'ms-4',
        ),
      ],
    },
    {
      id: 'ms-4',
      cares: GUT_CARES[input.gut],
      scene: `One small action toward what you want: \u201C${GOALS.find((g) => g.id === input.goal)?.label ?? 'a good outcome'}.\u201D`,
      prompt: 'What is your next step?',
      steadier: goal.label,
      choices: [
        choice('goal', goal.label, goal.outcome, 'steady', 'confident', {
          why: 'One small, clear step toward your goal builds confidence faster than waiting to feel ready.',
        }),
        choice(
          'same-again',
          usual.label,
          'It goes about how it usually does. You know how to get through this one, and it does not change it.',
          'workable',
          'tense',
          {},
        ),
        choice(
          'wait-overload',
          'Wait until I am completely overloaded, then react.',
          'By the time you react, the moment has passed you. A smaller step earlier would have been easier.',
          'steeper',
          'tense',
          { why: 'Acting at ninety percent full is a lot easier than acting at a hundred and ten.' },
        ),
      ],
    },
  ]

  const reflection: Reflection = {
    usualMove: usual.label,
    betterMove: `Pause with a slow exhale, separate facts from guesses, then ${tool.label.charAt(0).toLowerCase()}${tool.label.slice(1)}`,
    why: `${GUT_WHY[input.gut]} ${tool.why}`,
    cares: GUT_CARES[input.gut],
    action: goal.action,
  }

  return {
    id: 'my-situation',
    title: 'My Situation',
    icon: 'situation',
    kind: 'personal',
    cares: ['C', 'A', 'R', GUT_CARES[input.gut]],
    blurb: 'A playable walkthrough of your own moment.',
    minutes: 3,
    practiceNotice: true,
    intro: 'This is practice, built from what you told me. There are no wrong answers here, only different paths to compare.',
    start: 'ms-1',
    steps,
    takeaways: [
      'Your usual move is not a flaw. It is one option among several.',
      'A slow exhale and a name for the feeling are small and usable anywhere.',
      'More than one explanation is almost always true at the same time.',
      'One tiny step toward what you want beats a perfect plan later.',
    ],
    reflection,
  }
}

import { cn } from '@/lib/utils'
import type { AvatarConfig, Mood } from '@/lib/drills/types'

export const SKIN_TONES: Array<[string, string]> = [
  ['#f3d2b8', '#e3b796'],
  ['#e6b48e', '#d29a72'],
  ['#c88d62', '#b07548'],
  ['#a5693f', '#8d5530'],
  ['#7b4a2b', '#653b21'],
  ['#4e2f1d', '#3d2315'],
]

export const OUTERWEAR: Record<AvatarConfig['outerwear'], { name: string; main: string; shade: string }> = {
  magenta: { name: 'Matte Magenta', main: '#8e3a59', shade: '#6f2c45' },
  teal: { name: 'Deep Pacific Teal', main: '#18444d', shade: '#0f2f36' },
  olive: { name: 'Rain Shell Olive', main: '#3e4a42', shade: '#2b342e' },
  navy: { name: 'Navy', main: '#1f3556', shade: '#152742' },
}

const HAIR = '#1c1512'
const HAIR_EDGE = '#0b0806'
const INK = '#1c1f22'
const LIP = '#3a1f1a'

const POSE: Record<Mood, { head: string; body: string }> = {
  curious: { head: 'translateY(0px) rotate(5deg)', body: 'translateY(0px)' },
  tense: { head: 'translateY(-3px) rotate(-1.5deg)', body: 'translateY(-4px)' },
  calm: { head: 'translateY(2px) rotate(0deg)', body: 'translateY(0px)' },
  confident: { head: 'translateY(-3px) rotate(0deg)', body: 'translateY(0px)' },
  grounded: { head: 'translateY(1px) rotate(0deg)', body: 'translateY(1px)' },
}

const BROWS: Record<Mood, [string, string]> = {
  curious: ['M76 81 Q84 77 92 80', 'M108 75 Q117 70 125 76'],
  tense: ['M76 83 L92 76', 'M108 76 L124 83'],
  calm: ['M76 82 Q84 80 92 82', 'M108 82 Q116 80 124 82'],
  confident: ['M76 80 Q84 77 92 79', 'M108 79 Q116 77 124 80'],
  grounded: ['M76 81 Q84 79 92 81', 'M108 81 Q116 79 124 81'],
}

const MOUTHS: Record<Exclude<Mood, 'curious'>, string> = {
  tense: 'M91 118 Q100 113 109 118',
  calm: 'M91 114 Q100 119 109 114',
  confident: 'M88 113 Q100 125 112 113',
  grounded: 'M92 115 Q100 119 108 115',
}

const MOODS: Mood[] = ['curious', 'tense', 'calm', 'confident', 'grounded']

const MOOD_LABEL: Record<Mood, string> = {
  curious: 'curious',
  tense: 'tense',
  calm: 'breathing calmly',
  confident: 'confident',
  grounded: 'grounded',
}

function strands(style: 'braids' | 'twists') {
  const columns = [50, 62, 138, 150]
  return columns.flatMap((x, columnIndex) => {
    const count = style === 'braids' ? 11 : 12
    return Array.from({ length: count }, (_, i) => {
      const y = 98 + i * 9 + (columnIndex % 2) * 4
      const wobble = style === 'braids' ? (i % 2 === 0 ? -1.2 : 1.2) : 0
      const rotate = style === 'twists' ? (i % 2 === 0 ? -28 : 28) : 0
      const small = i === count - 1
      return (
        <ellipse
          key={`${style}-${columnIndex}-${i}`}
          cx={x + wobble}
          cy={y}
          rx={small ? 3.2 : style === 'braids' ? 5 : 4.2}
          ry={small ? 4 : 6}
          transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
          fill={HAIR}
          stroke={HAIR_EDGE}
          strokeWidth="0.9"
        />
      )
    })
  })
}

function curlDots() {
  const back = Array.from({ length: 14 }, (_, i) => {
    const theta = Math.PI * 0.86 + (i / 13) * Math.PI * 1.28
    return { x: 100 + 50 * Math.cos(theta), y: 94 + 56 * Math.sin(theta), r: 13 }
  })
  const front = [72, 86, 100, 114, 128].map((x, i) => ({ x, y: 60 + (i === 2 ? -2 : Math.abs(i - 2) * 3), r: 10 }))
  return { back, front }
}

function HairBack({ style }: { style: AvatarConfig['hair'] }) {
  if (style === 'waves') {
    return (
      <path
        d="M52 92 C40 130 46 168 70 178 L130 178 C154 168 160 130 148 92 C140 52 60 52 52 92 Z"
        fill={HAIR}
      />
    )
  }
  if (style === 'curls') {
    return (
      <g fill={HAIR} stroke={HAIR_EDGE} strokeWidth="0.8">
        {curlDots().back.map((dot, i) => (
          <circle key={i} cx={dot.x} cy={dot.y} r={dot.r} />
        ))}
      </g>
    )
  }
  if (style === 'braids' || style === 'twists') {
    return <ellipse cx="100" cy="88" rx="50" ry="54" fill={HAIR} />
  }
  return null
}

function HairFront({ style }: { style: AvatarConfig['hair'] }) {
  if (style === 'curls') {
    return (
      <g fill={HAIR} stroke={HAIR_EDGE} strokeWidth="0.8">
        {curlDots().front.map((dot, i) => (
          <circle key={i} cx={dot.x} cy={dot.y} r={dot.r} />
        ))}
      </g>
    )
  }
  const short = style === 'short'
  return (
    <g>
      <path
        d={
          short
            ? 'M57 84 C54 50 78 40 100 40 C122 40 146 50 143 84 C136 68 120 62 100 62 C80 62 64 68 57 84 Z'
            : 'M56 90 C52 50 76 38 100 38 C124 38 148 50 144 90 C136 70 118 60 100 60 C82 60 64 70 56 90 Z'
        }
        fill={HAIR}
      />
      {(style === 'braids' || style === 'twists') && (
        <path d="M100 40 L100 62" stroke={HAIR_EDGE} strokeWidth="1.6" strokeLinecap="round" />
      )}
    </g>
  )
}

export function Avatar({
  config,
  mood,
  className,
}: {
  config: AvatarConfig
  mood: Mood
  className?: string
}) {
  const [skin, skinShade] = SKIN_TONES[config.skin] ?? SKIN_TONES[3]
  const coat = OUTERWEAR[config.outerwear]
  const pose = POSE[mood]
  const hasHat = config.headwear !== 'none'
  const fade = 'transition-opacity duration-500 motion-reduce:transition-none'

  return (
    <svg
      viewBox="0 0 200 240"
      role="img"
      aria-label={`Your Expeditionist, looking ${MOOD_LABEL[mood]}`}
      className={cn('h-full w-full', className)}
    >
      <g
        className="transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: pose.body, transformOrigin: '100px 240px' }}
      >
        <g className={mood === 'calm' ? 'motion-safe:animate-breathe' : undefined} style={{ transformOrigin: '100px 240px' }}>
          <path d="M18 240 C18 196 52 172 100 172 C148 172 182 196 182 240 Z" fill={coat.main} />
          <rect x="88" y="136" width="24" height="40" rx="8" fill={skinShade} />
          <path d="M56 174 C70 190 130 190 144 174 C132 162 68 162 56 174 Z" fill={coat.shade} />
          <path d="M100 186 L100 240" stroke="#e6e8ea" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M42 220 L42 240 M158 220 L158 240" stroke={coat.shade} strokeWidth="3" />
        </g>
      </g>

      <g
        className="transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: pose.head, transformOrigin: '100px 150px' }}
      >
        <HairBack style={config.hair} />
        <ellipse cx="58" cy="96" rx="7" ry="10" fill={skin} />
        <ellipse cx="142" cy="96" rx="7" ry="10" fill={skin} />
        <ellipse cx="100" cy="92" rx="42" ry="48" fill={skin} />
        {!hasHat && <HairFront style={config.hair} />}
        {(config.hair === 'braids' || config.hair === 'twists') && <g>{strands(config.hair)}</g>}

        <path d="M100 98 Q96 106 100 108" stroke={skinShade} strokeWidth="2" strokeLinecap="round" fill="none" />

        {MOODS.map((m) => (
          <g key={m} className={cn(fade, m === mood ? 'opacity-100' : 'opacity-0')} aria-hidden="true">
            {m === 'calm' ? (
              <>
                <path d="M78 93 Q84 98 90 93" stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
                <path d="M110 93 Q116 98 122 93" stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                <circle cx={m === 'curious' ? 86 : 84} cy="92" r="3.6" fill={INK} />
                <circle cx={m === 'curious' ? 118 : 116} cy="92" r="3.6" fill={INK} />
              </>
            )}
            <path d={BROWS[m][0]} stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d={BROWS[m][1]} stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
            {m === 'curious' ? (
              <ellipse cx="100" cy="116" rx="4" ry="5" fill={LIP} />
            ) : (
              <path d={MOUTHS[m]} stroke={LIP} strokeWidth="2.6" strokeLinecap="round" fill="none" />
            )}
          </g>
        ))}

        {config.headwear === 'beanie' && (
          <g>
            <path d="M56 64 C52 32 76 22 100 22 C124 22 148 32 144 64 Z" fill="#52585e" />
            <path
              d="M72 60 L74 32 M86 58 L87 26 M100 58 L100 24 M114 58 L113 26 M128 60 L126 32"
              stroke="#3d4247"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <rect x="53" y="56" width="94" height="17" rx="7" fill="#3d4247" />
          </g>
        )}
        {config.headwear === 'cap' && (
          <g>
            <path d="M58 68 C56 38 78 28 100 28 C122 28 144 38 142 68 Z" fill="#18444d" />
            <circle cx="100" cy="28" r="3" fill="#c49332" />
            <path d="M56 64 C80 73 120 73 144 64 C146 71 122 79 100 79 C78 79 54 71 56 64 Z" fill="#0f2f36" />
          </g>
        )}

        {config.accessory === 'glasses' && (
          <g fill="#e6e8ea" fillOpacity="0.14" stroke={INK} strokeWidth="2.2">
            <circle cx="84" cy="92" r="12" />
            <circle cx="116" cy="92" r="12" />
            <path d="M96 91 Q100 88 104 91" fill="none" />
            <path d="M72 90 L60 88 M128 90 L140 88" fill="none" strokeLinecap="round" />
          </g>
        )}
        {config.accessory === 'headphones' && (
          <g>
            <path d="M54 98 C50 34 150 34 146 98" stroke={INK} strokeWidth="6" strokeLinecap="round" fill="none" />
            <rect x="44" y="82" width="16" height="32" rx="8" fill={INK} stroke="#c49332" strokeWidth="1.6" />
            <rect x="140" y="82" width="16" height="32" rx="8" fill={INK} stroke="#c49332" strokeWidth="1.6" />
          </g>
        )}
      </g>
    </svg>
  )
}

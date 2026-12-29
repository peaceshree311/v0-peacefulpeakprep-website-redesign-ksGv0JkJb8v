import { ImageResponse } from 'next/og'
import { decodeResult, households } from '@/lib/readiness'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Peak Readiness Score result card'

const ink = '#12222a'
const paper = '#f2eee4'
const brass = '#d2b578'

const ascii = (text: string) =>
  text
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[^\x20-\x7e]/g, '')

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const result = decodeResult(id)
  const score = result?.score ?? 0
  const name = ascii(result?.archetype.name ?? 'Peak Readiness')
  const line = ascii(result?.archetype.line ?? 'How ready is your household?')
  const household = households.find((item) => item.id === result?.household)?.label ?? ''
  const householdLabel = ascii(household)
  const r = 150
  const angle = (Math.min(score, 9.99) / 10) * 2 * Math.PI
  const endX = 170 + r * Math.sin(angle)
  const endY = 170 - r * Math.cos(angle)
  const arc = `M 170 ${170 - r} A ${r} ${r} 0 ${angle > Math.PI ? 1 : 0} 1 ${endX.toFixed(2)} ${endY.toFixed(2)}`

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: ink, color: paper, position: 'relative' }}>
        <svg width="1200" height="630" style={{ position: 'absolute', left: 0, top: 0 }}>
          <path d="M0 520 L220 380 L330 450 L520 260 L640 360 L760 300 L960 440 L1200 330 L1200 630 L0 630 Z" fill="#1c3039" />
          <path d="M0 580 L180 500 L380 560 L600 470 L820 540 L1020 480 L1200 540 L1200 630 L0 630 Z" fill="#243b45" />
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', padding: '70px 80px', gap: 70, width: '100%' }}>
          <div style={{ display: 'flex', width: 340, height: 340, position: 'relative', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="340" height="340" viewBox="0 0 340 340" style={{ position: 'absolute', left: 0, top: 0 }}>
              <circle cx="170" cy="170" r={r} fill="none" stroke="rgba(242,238,228,0.12)" strokeWidth="12" />
              {score > 0 && (
                <path d={arc} fill="none" stroke={brass} strokeWidth="12" strokeLinecap="round" />
              )}
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: 150, lineHeight: 1 }}>{String(score)}</div>
              <div style={{ fontSize: 22, letterSpacing: 6, opacity: 0.6 }}>OUT OF 10</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ fontSize: 22, letterSpacing: 6, color: brass }}>{`PEAK READINESS / ${householdLabel.toUpperCase()}`}</div>
            <div style={{ fontSize: 110, lineHeight: 1, marginTop: 20 }}>{name}</div>
            <div style={{ fontSize: 40, marginTop: 24, opacity: 0.85 }}>{`"${line}"`}</div>
            <div style={{ fontSize: 24, marginTop: 50, opacity: 0.6 }}>{"peacefulpeakprep.com/score - What's yours?"}</div>
          </div>
        </div>
      </div>
    ),
    size,
  )
}

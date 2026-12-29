'use client'

import { useState } from 'react'
import { Check, Download, Link2, Share2 } from 'lucide-react'

export function ShareActions({ text, imagePath }: { text: string; imagePath?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Peaceful Peak Preparedness', text, url: window.location.href })
      } catch {
        // user dismissed the share sheet
      }
    } else {
      await copy()
    }
  }

  const button =
    'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors'

  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={share} className={`${button} bg-brass text-ink-deep hover:bg-brass-bright`}>
        <Share2 className="h-4 w-4" aria-hidden="true" />
        Share
      </button>
      <button type="button" onClick={copy} className={`${button} border border-current/25 hover:border-current/60`}>
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
      </button>
      {imagePath && (
        <a href={imagePath} download className={`${button} border border-current/25 hover:border-current/60`}>
          <Download className="h-4 w-4" aria-hidden="true" />
          Save card
        </a>
      )}
    </div>
  )
}

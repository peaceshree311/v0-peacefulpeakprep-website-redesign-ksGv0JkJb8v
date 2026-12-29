import { cn } from '@/lib/utils'

export function PeakMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={cn('h-9 w-9', className)} aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
      <path
        d="M7.5 27.5 15.8 13l4.6 7.6 2.9-4.4 9.2 11.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25.8" cy="11.4" r="1.6" fill="currentColor" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <PeakMark />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg font-medium tracking-tight">Peaceful Peak</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] opacity-70">
          Preparedness
        </span>
      </span>
    </span>
  )
}

import Image from 'next/image'
import { cn } from '@/lib/utils'

export function PeakMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="Peaceful Peak Preparedness circular badge"
      width={512}
      height={512}
      className={cn('h-12 w-12 shrink-0', className)}
      priority
    />
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-3.5', className)}>
      <PeakMark />
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-serif text-base font-bold tracking-tight">Peaceful Peak</span>
        <span className="mt-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] opacity-70">
          Tools Hub
        </span>
      </span>
    </span>
  )
}

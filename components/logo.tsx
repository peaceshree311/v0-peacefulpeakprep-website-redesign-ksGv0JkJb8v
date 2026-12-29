import Image from 'next/image'
import { cn } from '@/lib/utils'

export function PeakMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt=""
      width={512}
      height={512}
      className={cn('h-11 w-11 shrink-0 rounded-full', className)}
      priority
    />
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

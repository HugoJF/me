import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface PillProps {
  muted?: boolean
  children: ReactNode
}

export function Pill({ muted = false, children }: PillProps) {
  return (
    <span
      className={cn('inline-flex h-6 items-center rounded-full border px-2.5 text-xs whitespace-nowrap', {
        'border-line bg-page text-muted': !muted,
        'border-dashed border-line text-subtle': muted,
      })}
    >
      {children}
    </span>
  )
}

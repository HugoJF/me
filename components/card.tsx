import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface CardProps {
  label?: string
  className?: string
  children: ReactNode
}

// A boxed card on desktop; on phones just a block under a divider, so the page doesn't stack box on box.
export function Card({ label, className, children }: CardProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 border-t border-line pt-6 md:rounded-2xl md:border md:bg-card md:p-6',
        className,
      )}
    >
      {label && <p className="font-mono text-xs tracking-wide text-subtle uppercase">{label}</p>}
      {children}
    </div>
  )
}

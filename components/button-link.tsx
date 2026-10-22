import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ButtonLinkProps {
  href: string
  primary?: boolean
  children: ReactNode
}

export function ButtonLink({ href, primary = false, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cn('inline-flex h-11 items-center rounded-lg px-4 text-sm font-medium transition-colors', {
        'bg-ink text-page hover:opacity-90': primary,
        'border border-line bg-card hover:border-subtle': !primary,
      })}
    >
      {children}
    </a>
  )
}

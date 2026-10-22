import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionProps {
  id?: string
  band?: boolean
  className?: string
  children: ReactNode
}

export function Section({ id, band = false, className, children }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-14 px-4 py-14 sm:px-6 sm:py-20 lg:py-28', { 'bg-band': band })}>
      <div className={cn('mx-auto max-w-page', className)}>{children}</div>
    </section>
  )
}

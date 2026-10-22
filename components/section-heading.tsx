import type { ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  children?: ReactNode
}

export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="text-lg text-muted">{children}</p>}
    </div>
  )
}

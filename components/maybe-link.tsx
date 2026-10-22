import type { ReactNode } from 'react'

interface MaybeLinkProps {
  href?: string
  className?: string
  children: ReactNode
}

// Private repos without a public page still render, just not as a link.
export function MaybeLink({ href, className, children }: MaybeLinkProps) {
  if (!href) {
    return <div className={className}>{children}</div>
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

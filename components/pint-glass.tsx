import { useId } from 'react'
import { cn } from '@/lib/cn'
import { FOAM, PINT_PATH } from '@/lib/pint'
import { srmToHex } from '@/lib/srm-color'

interface PintGlassProps {
  srm: number
  className?: string
}

// A full nonic pint in the beer's colour. 24×32 viewBox.
export function PintGlass({ srm, className }: PintGlassProps) {
  const clipId = useId()

  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" className={cn('shrink-0', className)}>
      <defs>
        <clipPath id={clipId}>
          <path d={PINT_PATH} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="32" fill={srmToHex(srm)} />
        <rect width="24" height="6" fill={FOAM} />
        <rect y="27.5" width="24" height="5" fill="#fff" opacity="0.25" />
        <path d="M6.6 12.5 L7.9 26" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <path d={PINT_PATH} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  )
}

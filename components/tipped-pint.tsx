import { useId } from 'react'
import { cn } from '@/lib/cn'
import { FOAM, PINT_PATH } from '@/lib/pint'
import { srmToHex } from '@/lib/srm-color'

interface TippedPintProps {
  className?: string
}

// The tap-list pint knocked over, mouth to the right. A nonic on its side rests on two points, the bulge and
// the base rim, so it settles ~8° short of horizontal: base down, mouth tilted up. Liquid stays level, so only
// a sliver remains at the low base end and the rest has run out over the lower lip. 56×32 viewBox; table at y=29.5.
const LYING = 'translate(39.5 6.9) rotate(82)'
const BEER = srmToHex(5)

export function TippedPint({ className }: TippedPintProps) {
  const localClip = useId()
  const worldClip = useId()

  return (
    <svg viewBox="0 0 56 32" aria-hidden="true" className={cn('shrink-0 overflow-visible', className)}>
      <defs>
        <clipPath id={localClip}>
          <path d={PINT_PATH} />
        </clipPath>
        <clipPath id={worldClip}>
          <path d={PINT_PATH} transform={LYING} />
        </clipPath>
      </defs>
      <path d="M2 29.5 H54" stroke="currentColor" strokeOpacity="0.3" strokeLinecap="round" />
      <path d="M38 28.9 C41 27.4 45.5 27.6 49 28.2 C52 28.7 53.2 29 51.5 29.5 C47.5 30.1 41 30 38 28.9 Z" fill={BEER} />
      <ellipse cx="54.4" cy="29.2" rx="1.1" ry="0.5" fill={BEER} />
      <g transform={LYING}>
        <g clipPath={`url(#${localClip})`}>
          <rect width="24" height="32" fill="currentColor" fillOpacity="0.1" />
          <rect y="27.5" width="24" height="5" fill="currentColor" fillOpacity="0.25" />
          <path d="M6.6 12.5 L7.9 26" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>
      <g clipPath={`url(#${worldClip})`}>
        <rect y="26.2" width="56" height="6" fill={BEER} />
        <rect y="25.6" width="56" height="0.9" fill={FOAM} />
      </g>
      <path d={PINT_PATH} transform={LYING} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

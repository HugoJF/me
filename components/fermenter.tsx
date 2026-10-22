import { useId } from 'react'
import { srmToHex } from '@/lib/srm-color'
import { cn } from '@/lib/cn'

interface FermenterProps {
  srm: number
  className?: string
}

// Conical Fermzilla on its stand, drawn after the one on Brejas. 40×62 viewBox.
const BODY = 'M8 16 Q8 12 12 12 H28 Q32 12 32 16 V36 L23.5 46 H16.5 L8 36 Z'
const LEVEL = 19
const KRAUSEN_PATH = `M0 ${LEVEL + 2.5} V${LEVEL}${' q4 -3 8 0'.repeat(5)} V${LEVEL + 2.5} Z`
// [x, y, radius]
const BUBBLES = [
  [15, 40, 1],
  [22, 42, 0.8],
  [27, 34, 1],
]

export function Fermenter({ srm, className }: FermenterProps) {
  const clipId = useId()

  return (
    <svg viewBox="0 0 40 62" aria-hidden="true" className={cn('overflow-visible', className)}>
      <defs>
        <clipPath id={clipId}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <path d="M11 39 L7 60 M29 39 L33 60 M20 47 V60" stroke="currentColor" strokeWidth="1.3" opacity="0.4" />
      <path d="M7.5 52 H32.5" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y={LEVEL} width="40" height="40" fill={srmToHex(srm)} />
        <path d={KRAUSEN_PATH} fill="#e9d7b4" />
        {BUBBLES.map(([x, y, r], index) => (
          <circle
            key={index}
            className="bubble"
            style={{ animationDelay: `${index * 0.85}s` }}
            cx={x}
            cy={y}
            r={r}
            fill="#fff"
          />
        ))}
        <rect x="10.5" y="15" width="2.2" height="20" rx="1.1" fill="#fff" opacity="0.2" />
      </g>
      <path d={BODY} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" opacity="0.5" />
      <path
        d="M16.8 46 H23.2 V52 Q23.2 54.5 20.8 54.5 H19.2 Q16.8 54.5 16.8 52 Z"
        fill="#d6c7a1"
        opacity="0.85"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.4"
      />
      <rect x="9.5" y="8.5" width="21" height="4" rx="1.2" fill="#b9cfcc" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.4" />
      <rect x="13" y="6.5" width="2" height="2.5" fill="#9aa5a3" />
    </svg>
  )
}

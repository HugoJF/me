import type { MedalPlace } from '@/content/medals'
import { cn } from '@/lib/cn'

interface MedalIconProps {
  place: MedalPlace
  className?: string
}

const FILL: Record<MedalPlace, string> = {
  Gold: '#E4B43A',
  Silver: '#B8BEC6',
  Bronze: '#C0814A',
}

export function MedalIcon({ place, className }: MedalIconProps) {
  return (
    <svg viewBox="0 0 48 64" aria-hidden="true" className={cn('shrink-0', className)}>
      <path d="M12 0 H22 L28 22 H18 Z" fill="#2F5DA8" />
      <path d="M36 0 H26 L20 22 H30 Z" fill="#C8372D" />
      <circle cx="24" cy="42" r="20" fill={FILL[place]} />
      <circle cx="24" cy="42" r="14" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" />
      <path d="M24 33 L26.6 38.4 L32.5 39.2 L28.2 43.3 L29.3 49.2 L24 46.4 L18.7 49.2 L19.8 43.3 L15.5 39.2 L21.4 38.4 Z" fill="#fff" fillOpacity="0.7" />
    </svg>
  )
}

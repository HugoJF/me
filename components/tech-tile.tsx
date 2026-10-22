import type { Tech } from '@/content/techs'
import { cn } from '@/lib/cn'

interface TechTileProps {
  tech: Tech
}

// Phones show a plain logo grid; desktop boxes each logo as a tile.
export function TechTile({ tech }: TechTileProps) {
  return (
    <li className="flex flex-col items-center gap-2 text-center md:gap-4 md:rounded-2xl md:border md:border-line md:bg-card md:px-4 md:py-8">
      {/* eslint-disable-next-line @next/next/no-img-element -- small local SVGs gain nothing from next/image */}
      <img
        src={tech.logo.src}
        alt=""
        className={cn('size-10 object-contain md:size-12', { 'dark:invert dark:hue-rotate-180': tech.invertOnDark })}
      />
      <span className="text-sm text-muted md:text-base md:font-medium md:text-ink">{tech.name}</span>
    </li>
  )
}

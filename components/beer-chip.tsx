import type { Beer } from '@/lib/brejas'
import { srmToHex } from '@/lib/srm-color'

interface BeerChipProps {
  beer: Beer
}

export function BeerChip({ beer }: BeerChipProps) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
      <span
        aria-hidden="true"
        className="size-6 shrink-0 rounded-full border border-black/10"
        style={{ background: srmToHex(beer.srm) }}
      />
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-medium">{beer.name}</span>
        <span className="truncate text-xs text-subtle">{beer.style} · {beer.abv.toFixed(1)}%</span>
      </span>
    </li>
  )
}

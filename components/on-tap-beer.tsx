import type { Beer } from '@/lib/brejas'
import { PintGlass } from './pint-glass'

interface OnTapBeerProps {
  beer: Beer
}

export function OnTapBeer({ beer }: OnTapBeerProps) {
  return (
    <li className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
      <PintGlass srm={beer.srm} className="h-12 w-9 text-ink" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-lg font-semibold tracking-tight">{beer.name}</span>
        <span className="text-sm text-muted">{beer.style}</span>
      </div>
      <dl className="flex shrink-0 gap-4 font-mono text-sm">
        <div className="flex flex-col items-end">
          <dt className="text-[0.6875rem] tracking-wide text-subtle uppercase">ABV</dt>
          <dd className="font-medium">{beer.abv.toFixed(1)}%</dd>
        </div>
        <div className="flex flex-col items-end">
          <dt className="text-[0.6875rem] tracking-wide text-subtle uppercase">IBU</dt>
          <dd className="font-medium">{Math.round(beer.ibu)}</dd>
        </div>
      </dl>
    </li>
  )
}

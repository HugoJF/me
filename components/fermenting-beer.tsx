import type { Beer } from '@/lib/brejas'
import { formatDay } from '@/lib/format'
import { srmToHex } from '@/lib/srm-color'
import { Fermenter } from './fermenter'
import { BeerStat } from './beer-stat'

interface FermentingBeerProps {
  beer: Beer
}

// Phones stack the fermenter above the details; desktop sets them side by side.
export function FermentingBeer({ beer }: FermentingBeerProps) {
  const progress = Math.min(100, (beer.day / beer.totalDays) * 100)

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <Fermenter srm={beer.srm} className="h-36 w-24 shrink-0 self-center text-ink md:h-32 md:w-20 md:self-start" />
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex flex-col">
          <span className="text-xl font-semibold tracking-tight">{beer.name}</span>
          <span className="text-muted">{beer.style}</span>
        </div>
        <dl className="grid grid-cols-4 gap-2 border-y border-line py-3 md:gap-3 md:border-0 md:py-0">
          <BeerStat label="ABV" value={`${beer.abv.toFixed(1)}%`} />
          <BeerStat label="IBU" value={Math.round(beer.ibu).toString()} />
          <BeerStat label="OG" value={beer.og.toFixed(3)} />
          <BeerStat label="FG" value={beer.fg.toFixed(3)} />
        </dl>
        <div className="flex flex-col gap-1.5">
          <div className="h-2 overflow-hidden rounded-full bg-line md:bg-band">
            <div className="h-full rounded-full" style={{ width: `${progress}%`, background: srmToHex(beer.srm) }} />
          </div>
          <p className="text-sm text-subtle">
            Day {beer.day} of {beer.totalDays} · ready {formatDay(beer.readyAt)}
          </p>
        </div>
      </div>
    </div>
  )
}

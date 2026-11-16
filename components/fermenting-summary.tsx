import type { Beer } from '@/lib/brejas'
import { srmToHex } from '@/lib/srm-color'

interface FermentingSummaryProps {
  /** Sorted soonest-ready first; must not be empty. */
  beers: Beer[]
}

// One line: every fermenting beer's colour as an overlapping stack, the next one's name, and "+N" for the rest.
export function FermentingSummary({ beers }: FermentingSummaryProps) {
  const [next, ...rest] = beers

  return (
    <p className="flex min-w-0 items-center gap-2 text-sm">
      <span className="text-subtle">Fermenting</span>
      <span aria-hidden="true" className="flex shrink-0">
        {beers.map((beer) => (
          <span
            key={beer.id}
            className="-ml-1 size-3.5 rounded-full border border-ink/25 ring-2 ring-band first:ml-0 md:ring-card"
            style={{ background: srmToHex(beer.srm) }}
          />
        ))}
      </span>
      <span className="min-w-0 truncate">
        {next.name}
        {rest.length > 0 && <span className="text-subtle"> +{rest.length}</span>}
      </span>
    </p>
  )
}

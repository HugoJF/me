import type { BrewMenu } from '@/lib/brejas'
import { formatDay } from '@/lib/format'
import { Card } from './card'
import { FermentingBeer } from './fermenting-beer'
import { BeerChip } from './beer-chip'

interface BreweryCardProps {
  menu: BrewMenu
}

export function BreweryCard({ menu }: BreweryCardProps) {
  return (
    <Card className="gap-6 lg:col-span-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-xs tracking-wide text-subtle uppercase">
          In the brewery · updated {formatDay(menu.fetchedAt)}
        </p>
        <a href="https://brejas.hugo.dev.br" className="hidden text-sm font-medium text-accent hover:underline md:inline">
          See everything on tap →
        </a>
      </div>
      {menu.inProgress.map((beer) => <FermentingBeer key={beer.id} beer={beer} />)}
      {menu.onTap.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-subtle">On tap</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {menu.onTap.map((beer) => <BeerChip key={beer.id} beer={beer} />)}
          </ul>
        </div>
      )}
      <a
        href="https://brejas.hugo.dev.br"
        className="flex h-11 items-center justify-center rounded-xl border border-line bg-card text-sm font-medium md:hidden"
      >
        See everything on tap
      </a>
    </Card>
  )
}

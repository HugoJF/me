import type { BrewMenu } from '@/lib/brejas'
import { Card } from './card'
import { OnTapBeer } from './on-tap-beer'
import { FermentingSummary } from './fermenting-summary'
import { TippedPint } from './tipped-pint'

interface OnTapCardProps {
  menu: BrewMenu
}

// What's pourable leads; fermenting batches fold into one line. Full detail lives on Brejas.
export function OnTapCard({ menu }: OnTapCardProps) {
  const fermenting = menu.inProgress.length > 0

  return (
    <Card label="On tap" className="min-w-0 lg:col-span-2">
      {menu.onTap.length > 0 ? (
        <ul className="flex flex-col divide-y divide-line">
          {menu.onTap.map((beer) => <OnTapBeer key={beer.id} beer={beer} />)}
        </ul>
      ) : (
        <div className="flex items-center gap-4">
          <TippedPint className="h-12 w-21 text-subtle" />
          <p className="text-muted">
            {fermenting ? 'Nothing on tap right now. Next batch is on its way.' : 'Nothing on tap or fermenting right now.'}
          </p>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
        {fermenting && <FermentingSummary beers={menu.inProgress} />}
        <a href="https://brejas.hugo.dev.br" className="ml-auto text-sm font-medium text-accent hover:underline">
          See everything →
        </a>
      </div>
    </Card>
  )
}

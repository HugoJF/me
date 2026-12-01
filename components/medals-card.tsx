import { medals } from '@/content/medals'
import { Card } from './card'
import { MedalIcon } from './medal-icon'

export function MedalsCard() {
  return (
    <Card label="Medals">
      <ul className="flex flex-col gap-4">
        {medals.map((medal) => (
          <li key={`${medal.competition}-${medal.beer}`}>
            <a href={medal.url} className="group flex items-center gap-4">
              <MedalIcon place={medal.place} className="h-12 w-9" />
              <span className="flex flex-col gap-0.5">
                <span className="text-lg font-semibold tracking-tight group-hover:text-accent">
                  <span className="sr-only">{medal.place} medal for </span>
                  {medal.beer}
                </span>
                <span className="text-sm text-muted">{medal.category}</span>
                <span className="text-sm text-pretty text-subtle">{medal.competition}, {medal.year}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Card>
  )
}

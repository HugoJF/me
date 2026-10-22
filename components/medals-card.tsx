import { medals } from '@/content/medals'
import { Card } from './card'
import { MedalIcon } from './medal-icon'

export function MedalsCard() {
  return (
    <Card label="Medals">
      <ul className="flex flex-1 flex-col justify-center gap-6">
        {medals.map((medal) => (
          <li key={`${medal.competition}-${medal.beer}`}>
            <a href={medal.url} className="group flex items-center gap-5">
              <MedalIcon place={medal.place} className="h-16 w-12" />
              <span className="flex flex-col gap-1">
                <span className="text-xl font-semibold tracking-tight group-hover:text-accent">
                  {medal.place} · {medal.beer}
                </span>
                <span className="text-sm text-muted">{medal.category}</span>
                <span className="text-sm text-subtle">{medal.competition}, {medal.year}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Card>
  )
}

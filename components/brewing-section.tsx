import type { BrewMenu } from '@/lib/brejas'
import { Section } from './section'
import { SectionHeading } from './section-heading'
import { BreweryCard } from './brewery-card'
import { MedalsCard } from './medals-card'
import { BrewToolsCard } from './brew-tools-card'

interface BrewingSectionProps {
  menu: BrewMenu
}

export function BrewingSection({ menu }: BrewingSectionProps) {
  return (
    <Section id="brewing" band className="flex flex-col gap-8 sm:gap-10">
      <div className="flex flex-wrap items-baseline justify-between gap-6">
        <SectionHeading title="Brewing" />
        {/* Phones get the single link inside the brewery card instead. */}
        <a href="https://brejas.hugo.dev.br" className="hidden text-sm font-medium text-accent hover:underline md:inline">
          Full tap list on Brejas →
        </a>
      </div>
      <div className="grid gap-10 md:gap-4 lg:grid-cols-3">
        <BreweryCard menu={menu} />
        <MedalsCard />
        <BrewToolsCard />
      </div>
    </Section>
  )
}

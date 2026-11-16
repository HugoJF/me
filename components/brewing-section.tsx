import type { BrewMenu } from '@/lib/brejas'
import { Section } from './section'
import { SectionHeading } from './section-heading'
import { OnTapCard } from './on-tap-card'
import { MedalsCard } from './medals-card'
import { BrewToolsCard } from './brew-tools-card'

interface BrewingSectionProps {
  menu: BrewMenu
}

export function BrewingSection({ menu }: BrewingSectionProps) {
  return (
    <Section id="brewing" band className="flex flex-col gap-8 sm:gap-10">
      <SectionHeading title="Brewing" />
      <div className="grid items-start gap-10 md:gap-4 lg:grid-cols-3">
        <OnTapCard menu={menu} />
        <MedalsCard />
        <BrewToolsCard />
      </div>
    </Section>
  )
}

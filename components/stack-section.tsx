import { techs } from '@/content/techs'
import { Section } from './section'
import { SectionHeading } from './section-heading'
import { TechTile } from './tech-tile'

export function StackSection() {
  return (
    <Section id="stack" band className="flex flex-col gap-8 sm:gap-10">
      <SectionHeading title="Stack">What I reach for most.</SectionHeading>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-6 md:gap-3 lg:grid-cols-6">
        {techs.map((tech) => <TechTile key={tech.name} tech={tech} />)}
      </ul>
    </Section>
  )
}

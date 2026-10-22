import { work } from '@/content/work'
import { Section } from './section'
import { SectionHeading } from './section-heading'
import { WorkCard } from './work-card'

export function WorkSection() {
  return (
    <Section id="work" className="flex flex-col gap-8 sm:gap-10">
      <SectionHeading title="Work" />
      <ul className="flex flex-col border-t border-line md:gap-4 md:border-t-0">
        {work.map((job) => <WorkCard key={job.title} job={job} />)}
      </ul>
    </Section>
  )
}

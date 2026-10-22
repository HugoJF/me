import { isFeatured, projects } from '@/content/projects'
import { Section } from './section'
import { SectionHeading } from './section-heading'
import { FeaturedProjectCard } from './featured-project-card'
import { ProjectBrowser } from './project-browser'

const featured = projects.filter(isFeatured)
const others = projects.filter((project) => !project.featured)

export function ProjectsSection() {
  return (
    <Section id="projects" className="flex flex-col gap-8 sm:gap-10">
      <SectionHeading title="Projects">Most of these started because I needed them.</SectionHeading>
      {/* Phones swipe through the featured projects instead of scrolling past three tall ones. */}
      <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
        {featured.map((project) => (
          <FeaturedProjectCard key={project.repo} project={project} className="w-5/6 shrink-0 snap-start md:w-auto" />
        ))}
      </div>
      <ProjectBrowser projects={others} />
    </Section>
  )
}

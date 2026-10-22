import { projectHref, projects } from '@/content/projects'
import { cn } from '@/lib/cn'
import { Card } from './card'
import { MaybeLink } from './maybe-link'
import { RepoName } from './repo-name'

// Brejas already has its own link in the brewery card.
const brewingProjects = projects.filter((project) => project.tags.includes('Brewing') && project.repo !== 'brejas')

export function BrewToolsCard() {
  return (
    <Card label="Software I wrote for it" className="lg:col-span-3">
      <ul className="grid sm:grid-cols-2 md:gap-1 lg:grid-cols-3">
        {brewingProjects.map((project) => {
          const href = projectHref(project)
          return (
            <li key={project.repo} className="border-b border-line last:border-0 md:border-0">
              <MaybeLink
                href={href}
                className={cn('flex flex-col gap-0.5 py-3 md:-mx-3 md:rounded-lg md:px-3 md:py-2', {
                  'group transition-colors md:hover:bg-band': href,
                })}
              >
                <RepoName repo={project.repo} className="group-hover:text-accent" />
                <span className="text-sm text-muted">{project.blurb}</span>
              </MaybeLink>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

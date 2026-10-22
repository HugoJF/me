import { projectHref, type FeaturedProject } from '@/content/projects'
import { cn } from '@/lib/cn'
import { MaybeLink } from './maybe-link'
import { ProjectCover } from './project-cover'
import { RepoName } from './repo-name'
import { TagList } from './tag-list'

interface FeaturedProjectCardProps {
  project: FeaturedProject
  className?: string
}

export function FeaturedProjectCard({ project, className }: FeaturedProjectCardProps) {
  return (
    <MaybeLink
      href={projectHref(project)}
      className={cn(
        'group flex flex-col gap-4 md:gap-0 md:overflow-hidden md:rounded-2xl md:border md:border-line md:bg-card md:transition-colors md:hover:border-subtle',
        className,
      )}
    >
      <ProjectCover image={project.featured.image} />
      <div className="flex flex-1 flex-col gap-3 md:p-6">
        <RepoName repo={project.repo} className="text-lg group-hover:text-accent" />
        <p className="flex-1 text-muted">{project.featured.description}</p>
        <TagList tags={project.tags} />
      </div>
    </MaybeLink>
  )
}

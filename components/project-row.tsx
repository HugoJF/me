import { projectHref, type Project } from '@/content/projects'
import { cn } from '@/lib/cn'
import { MaybeLink } from './maybe-link'
import { RepoName } from './repo-name'
import { TagList } from './tag-list'

interface ProjectRowProps {
  project: Project
  className?: string
}

export function ProjectRow({ project, className }: ProjectRowProps) {
  const href = projectHref(project)

  return (
    <li className={cn('border-b border-line md:border-0', className)}>
      <MaybeLink
        href={href}
        className={cn('flex h-full flex-col gap-2 py-4 md:-mx-3 md:rounded-xl md:px-3 md:transition-colors', {
          'group md:hover:bg-card': href,
        })}
      >
        <RepoName repo={project.repo} className="group-hover:text-accent" />
        <p className="text-sm text-muted">{project.blurb}</p>
        <TagList tags={project.tags} isPrivate={project.private} />
      </MaybeLink>
    </li>
  )
}

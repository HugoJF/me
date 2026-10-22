import { cn } from '@/lib/cn'
import { GitHubIcon } from './github-icon'

interface RepoNameProps {
  repo: string
  className?: string
}

export function RepoName({ repo, className }: RepoNameProps) {
  return (
    <span className={cn('flex min-w-0 items-center gap-2 font-medium', className)}>
      <GitHubIcon className="text-subtle" />
      <span className="truncate">{repo}</span>
    </span>
  )
}

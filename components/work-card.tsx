import type { Work } from '@/content/work'
import { formatYears } from '@/lib/format'
import { RepoName } from './repo-name'

interface WorkCardProps {
  job: Work
}

// A card on desktop; on phones a plain entry between dividers.
export function WorkCard({ job }: WorkCardProps) {
  return (
    <li className="flex flex-col gap-5 border-b border-line py-8 md:flex-row md:gap-10 md:rounded-2xl md:border md:bg-card md:p-8">
      <div className="flex flex-col gap-1 md:w-72 md:shrink-0">
        <h3 className="text-xl font-semibold tracking-tight">{job.title}</h3>
        <p className="text-muted">{job.org}</p>
        <p className="font-mono text-sm text-subtle">{formatYears(job.from, job.to)}</p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <p className="text-lg text-muted">{job.summary}</p>
        {job.highlights && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-subtle">What I built and ran</p>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {job.highlights.map((highlight) => (
                <li key={highlight.repo}>
                  <a
                    href={`https://github.com/HugoJF/${highlight.repo}`}
                    className="group flex flex-col gap-0.5 py-1 md:-mx-3 md:rounded-lg md:px-3 md:py-2 md:transition-colors md:hover:bg-band"
                  >
                    <RepoName repo={highlight.repo} className="group-hover:text-accent" />
                    <span className="text-sm text-muted">{highlight.blurb}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </li>
  )
}

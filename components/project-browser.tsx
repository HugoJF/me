'use client'

import { useState } from 'react'
import { projectTags, type Project, type ProjectTag } from '@/content/projects'
import { TagFilterButton } from './tag-filter-button'
import { ProjectRow } from './project-row'

interface ProjectBrowserProps {
  projects: Project[]
}

// Phones start with a short list; desktop has room for all of it.
const MOBILE_PREVIEW_COUNT = 6

export function ProjectBrowser({ projects }: ProjectBrowserProps) {
  const [activeTag, setActiveTag] = useState<ProjectTag | null>(null)
  const [expanded, setExpanded] = useState(false)
  const visible = activeTag ? projects.filter((project) => project.tags.includes(activeTag)) : projects
  const collapsed = !expanded && !activeTag && visible.length > MOBILE_PREVIEW_COUNT

  return (
    <div className="flex flex-col gap-6">
      <div
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0 md:pb-0"
        role="group"
        aria-label="Filter projects by topic"
      >
        <TagFilterButton label={`All · ${projects.length}`} active={!activeTag} onClick={() => setActiveTag(null)} />
        {projectTags.map((tag) => (
          <TagFilterButton key={tag} label={tag} active={activeTag === tag} onClick={() => setActiveTag(tag)} />
        ))}
      </div>
      <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-6 md:gap-y-1 md:border-t-0 lg:grid-cols-3">
        {visible.map((project, index) => (
          <ProjectRow
            key={project.repo}
            project={project}
            className={collapsed && index >= MOBILE_PREVIEW_COUNT ? 'max-md:hidden' : undefined}
          />
        ))}
      </ul>
      {collapsed && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="h-11 rounded-xl border border-line bg-card text-sm font-medium md:hidden"
        >
          Show all {visible.length} projects
        </button>
      )}
    </div>
  )
}

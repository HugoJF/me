import type { ProjectTag } from '@/content/projects'
import { Pill } from './pill'

interface TagListProps {
  tags: ProjectTag[]
  isPrivate?: boolean
}

export function TagList({ tags, isPrivate = false }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag}>
          <Pill>{tag}</Pill>
        </li>
      ))}
      {isPrivate && (
        <li>
          <Pill muted>Private repo</Pill>
        </li>
      )}
    </ul>
  )
}

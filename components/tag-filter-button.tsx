import { cn } from '@/lib/cn'

interface TagFilterButtonProps {
  label: string
  active: boolean
  onClick: () => void
}

export function TagFilterButton({ label, active, onClick }: TagFilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn('h-10 shrink-0 rounded-full border px-4 text-sm whitespace-nowrap transition-colors', {
        'border-ink bg-ink text-page': active,
        'border-line bg-card text-muted hover:border-subtle hover:text-ink': !active,
      })}
    >
      {label}
    </button>
  )
}

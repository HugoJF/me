interface BeerStatProps {
  label: string
  value: string
}

export function BeerStat({ label, value }: BeerStatProps) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5 md:rounded-lg md:bg-band md:px-3 md:py-2">
      <dt className="font-mono text-[0.6875rem] tracking-wide text-subtle uppercase">{label}</dt>
      <dd className="font-mono text-sm font-medium">{value}</dd>
    </div>
  )
}

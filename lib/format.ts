const dayFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'America/Campo_Grande' })

export function formatDay(epochMs: number) {
  return dayFormat.format(epochMs)
}

export function formatYears(from: number, to?: number) {
  if (!to) {
    return `${from} – now`
  }
  if (from === to) {
    return String(from)
  }
  return `${from} – ${to}`
}

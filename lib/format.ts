export function formatYears(from: number, to?: number) {
  if (!to) {
    return `${from} – now`
  }
  if (from === to) {
    return String(from)
  }
  return `${from} – ${to}`
}

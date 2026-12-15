/** The month on screen, as full weeks from Sunday to Saturday. */
export function monthDays(year: number, month: number) {
  const lead = new Date(year, month, 1).getDay()
  const cells = Math.ceil((lead + new Date(year, month + 1, 0).getDate()) / 7) * 7
  return Array.from({ length: cells }, (_, i) => new Date(year, month, i - lead + 1))
}

/** A local date as 2026-02-24. `toISOString` would give the day in UTC. */
export function dateKey(date: Date) {
  const part = (value: number) => String(value).padStart(2, "0")
  return `${date.getFullYear()}-${part(date.getMonth() + 1)}-${part(date.getDate())}`
}

export const parseKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number)
  return new Date(year, month - 1, day)
}

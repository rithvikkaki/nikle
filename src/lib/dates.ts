export const MINUTE = 60_000

export const addMinutes = (date: Date, minutes: number) => new Date(date.getTime() + minutes * MINUTE)

export const formatDay = (date: Date) =>
  date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

/** 8:30 pm, with a space that never breaks across two lines. */
export const formatTime = (date: Date) =>
  date
    .toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })
    .toLowerCase()
    .replace(/\s/, '\u00a0')

/** " tomorrow" when the time falls on a later day than now, otherwise nothing. */
export const dayNote = (date: Date, now: Date) => (date > now && date.getDate() !== now.getDate() ? ' tomorrow' : '')

export const formatDateTime = (date: Date) => `${formatDay(date)}, ${formatTime(date)}`

/** "45 minutes", "1 hour", "2 hours 5 minutes" */
export function formatMinutes(total: number) {
  const hours = Math.floor(total / 60)
  const minutes = total % 60
  const parts = []
  if (hours) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`)
  if (minutes || !hours) parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`)
  return parts.join(' ')
}

import type { CSSProperties } from 'react'
import { dayNote, formatTime } from '../lib/dates'

interface Props {
  points: { at: Date; label: string; isDelivery?: boolean }[]
}

/** Up to three moments on a line, spaced by how far apart they really are. */
export function Timeline({ points }: Props) {
  const sorted = [...points].sort((a, b) => a.at.getTime() - b.at.getTime())
  const start = sorted[0]!.at.getTime()
  const length = Math.max(1, sorted.at(-1)!.at.getTime() - start)

  return (
    <ol className="timeline">
      {sorted.map(({ at, label, isDelivery }, index) => {
        const isLast = index === sorted.length - 1
        // The middle point stops short of both ends, so labels never overlap.
        const share = Math.min(0.62, Math.max(0.36, (at.getTime() - start) / length))
        const left = index === 0 ? 0 : share * 100
        return (
          <li
            key={label}
            className={`${isLast && index > 0 ? 'is-end' : ''} ${isDelivery ? 'is-delivery' : ''}`}
            style={{ '--left': `${left}%` } as CSSProperties}
          >
            <b>{formatTime(at)}</b> {label}
            {isLast && dayNote(at, sorted[0]!.at) && <span className="timeline-day">tomorrow</span>}
          </li>
        )
      })}
    </ol>
  )
}

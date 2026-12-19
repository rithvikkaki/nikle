import { plansFor } from '../data/looks'
import { formatTime } from '../lib/dates'
import { leaveSlots } from '../lib/trip'
import { isForKids } from './DepartmentPicker'
import { useTrip } from '../state/TripContext'
import type { PlanId } from '../types'

/** The shop's first filter, written as a sentence with two choices in it. */
export function TripSentence() {
  const { plan, department, leaveAt, now, update } = useTrip()
  const slots = leaveSlots(now)
  // A time picked earlier may no longer be one of the slots. Keep it selectable.
  if (!slots.some((slot) => slot.getTime() === leaveAt.getTime())) {
    slots.push(leaveAt)
    slots.sort((a, b) => a.getTime() - b.getTime())
  }
  const dayLabel = (slot: Date) => (slot.getDate() === now.getDate() ? '' : ' tomorrow')

  return (
    <h1 className="sentence">
      <span>
        {isForKids(department) ? "We're" : "I'm"} going to{' '}
        <InlineSelect
          label="Where are you going?"
          text={plan.label}
          value={plan.id}
          onChange={(id) => update({ planId: id as PlanId })}
          options={plansFor(department).map(({ id, label }) => [id, label])}
        />
      </span>{' '}
      <span>
        and leaving at{' '}
        <InlineSelect
          label="When are you leaving?"
          text={formatTime(leaveAt)}
          value={leaveAt.toISOString()}
          onChange={(iso) => update({ leaveAt: iso })}
          options={slots.map((slot) => [slot.toISOString(), formatTime(slot) + dayLabel(slot)])}
        />
      </span>
    </h1>
  )
}

interface InlineSelectProps {
  label: string
  text: string
  value: string
  options: [value: string, text: string][]
  onChange: (value: string) => void
}

/** A real <select> laid invisibly over the styled text, so phones and keyboards work as usual. */
function InlineSelect({ label, text, value, options, onChange }: InlineSelectProps) {
  return (
    <span className="inline-select">
      <span aria-hidden="true">{text}</span>
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(([optionValue, optionText]) => (
          <option key={optionValue} value={optionValue}>
            {optionText}
          </option>
        ))}
      </select>
    </span>
  )
}

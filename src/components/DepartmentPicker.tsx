import { useTrip } from '../state/TripContext'
import type { Department } from '../types'

export const isForKids = (department: Department) => department === 'Girls' || department === 'Boys'

/** Women, Men or Kids. Choosing Kids opens a second choice: Girls or Boys. */
export function DepartmentPicker() {
  const { department, update } = useTrip()
  const kids = isForKids(department)
  return (
    <div className="department-picker">
      <Choice
        legend="Who is it for?"
        options={['Women', 'Men', 'Kids']}
        value={kids ? 'Kids' : department}
        onChange={(option) => update({ department: option === 'Kids' ? 'Girls' : (option as Department) })}
      />
      {kids && (
        <Choice
          legend="Girls or boys?"
          options={['Girls', 'Boys']}
          value={department}
          onChange={(option) => update({ department: option as Department })}
        />
      )}
    </div>
  )
}

interface ChoiceProps {
  legend: string
  options: string[]
  value: string
  onChange: (option: string) => void
}

function Choice({ legend, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset className="departments">
      <legend className="sr-only">{legend}</legend>
      {options.map((option) => (
        <label key={option}>
          <input type="radio" name={legend} checked={option === value} onChange={() => onChange(option)} />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  )
}

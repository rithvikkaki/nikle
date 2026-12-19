import { useId, useState, type InputHTMLAttributes } from 'react'

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label: string
  value: string
  /** Message to show, or '' when the value is fine. */
  error: string
  hint?: string
  /** Show the error even before the field has been visited, such as after pressing Save. */
  showError?: boolean
  onChange: (value: string) => void
}

/** A labelled input that only complains once you have left it. */
export function Field({ label, value, error, hint, showError, onChange, ...input }: Props) {
  const id = useId()
  const [visited, setVisited] = useState(false)
  const message = (visited || showError) && error ? error : ''
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        {...input}
        id={id}
        value={value}
        aria-invalid={message !== ''}
        aria-describedby={message || hint ? `${id}-note` : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => setVisited(value !== '')}
      />
      {(message || hint) && (
        <p id={`${id}-note`} className={message ? 'field-error' : 'field-hint'}>
          {message || hint}
        </p>
      )}
    </div>
  )
}

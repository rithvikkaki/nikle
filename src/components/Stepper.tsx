import { MAX_QTY } from '../lib/pricing'

interface Props {
  name: string
  qty: number
  onChange: (qty: number) => void
  onRemove: () => void
}

export function Stepper({ name, qty, onChange, onRemove }: Props) {
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" aria-label={qty === 1 ? `Remove ${name}` : 'One less'} onClick={() => (qty === 1 ? onRemove() : onChange(qty - 1))}>
        −
      </button>
      <span aria-live="polite">{qty}</span>
      <button type="button" aria-label="One more" disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)}>
        +
      </button>
    </div>
  )
}

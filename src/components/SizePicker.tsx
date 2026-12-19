import { useId } from 'react'
import type { Product } from '../types'

interface Props {
  product: Product
  value: string
  onChange: (size: string) => void
}

export function SizePicker({ product, value, onChange }: Props) {
  const name = useId()
  if (product.sizes.length === 1) return <p className="one-size">{product.sizes[0]}</p>
  return (
    <fieldset className="sizes">
      <legend className="sr-only">Size of {product.name}</legend>
      {product.sizes.map((size) => (
        <label key={size}>
          <input type="radio" name={name} value={size} checked={size === value} onChange={() => onChange(size)} />
          <span>{size}</span>
        </label>
      ))}
    </fieldset>
  )
}

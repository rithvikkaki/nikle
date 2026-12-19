import { useId } from 'react'
import { useShop } from '../state/ShopContext'
import type { Product } from '../types'

/** Picking a size here sets it for every piece in the same size range. */
export function SizePicker({ product }: { product: Product }) {
  const { sizeOf, dispatch } = useShop()
  const name = useId()
  if (product.sizes.length === 1) return <p className="one-size">{product.sizes[0]}</p>
  return (
    <fieldset className="sizes">
      <legend className="sr-only">Size of {product.name}</legend>
      {product.sizes.map((size) => (
        <label key={size}>
          <input
            type="radio"
            name={name}
            value={size}
            checked={size === sizeOf(product)}
            onChange={() => dispatch({ type: 'chooseSize', product, size })}
          />
          <span>{size}</span>
        </label>
      ))}
    </fieldset>
  )
}

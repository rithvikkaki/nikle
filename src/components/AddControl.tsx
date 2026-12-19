import type { RefObject } from 'react'
import { flyToBag } from '../lib/flyToBag'
import { useShop } from '../state/ShopContext'
import { useRemoveLine } from '../state/useRemoveLine'
import type { Product } from '../types'
import { Stepper } from './Stepper'
import { useSwapFocus } from './useSwapFocus'

interface Props {
  product: Product
  size: string
  image: RefObject<HTMLImageElement | null>
}

/** "Add" until this size is in the bag, then a quantity stepper. */
export function AddControl({ product, size, image }: Props) {
  const { lines, dispatch } = useShop()
  const removeLine = useRemoveLine()
  const row = { productId: product.id, size }
  const line = lines.find((l) => l.product.id === product.id && l.size === size)

  const [wrapper, onSwap] = useSwapFocus()

  return (
    <div className="add-control" ref={wrapper}>
      {line ? (
        <Stepper
          name={product.name}
          qty={line.qty}
          onChange={(qty) => dispatch({ type: 'setQty', ...row, qty })}
          onRemove={() => {
            removeLine(line)
            onSwap()
          }}
        />
      ) : (
        <button
          type="button"
          className="button button-outline"
          aria-label={`Add ${product.name}, ${size}, to bag`}
          onClick={() => {
            dispatch({ type: 'add', pieces: [row] })
            onSwap()
            if (image.current) flyToBag([image.current])
          }}
        >
          Add
        </button>
      )}
    </div>
  )
}

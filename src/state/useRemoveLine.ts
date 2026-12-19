import type { BagLine } from '../types'
import { useShop } from './ShopContext'
import { useToast } from './ToastContext'

/** Removes a row and offers to put it back exactly where it was. */
export function useRemoveLine() {
  const { lines, dispatch } = useShop()
  const showToast = useToast()

  return ({ product, size, qty }: BagLine) => {
    const row = { productId: product.id, size }
    const index = lines.findIndex((line) => line.product.id === product.id && line.size === size)
    dispatch({ type: 'remove', ...row })
    showToast(`${product.name} removed`, {
      label: 'Undo',
      run: () => dispatch({ type: 'restore', item: { ...row, qty }, index }),
    })
  }
}

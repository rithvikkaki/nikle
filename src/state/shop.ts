import { findCoupon } from '../data/coupons'
import { findProduct } from '../data/products'
import { MAX_QTY } from '../lib/pricing'
import type { BagItem, BagLine } from '../types'

export interface ShopState {
  items: BagItem[]
  couponCode: string | null
}

/** Which row of the bag: the same product in two sizes is two rows. */
export type RowId = Pick<BagItem, 'productId' | 'size'>

export type ShopAction =
  | { type: 'add'; pieces: RowId[] }
  | ({ type: 'setQty'; qty: number } & RowId)
  | ({ type: 'changeSize'; newSize: string } & RowId)
  | ({ type: 'remove' } & RowId)
  | { type: 'restore'; item: BagItem; index: number }
  | { type: 'applyCoupon'; code: string }
  | { type: 'removeCoupon' }
  | { type: 'replace'; state: ShopState }
  | { type: 'clear' }

export const emptyShop: ShopState = { items: [], couponCode: null }

const clampQty = (qty: number) => Math.min(Math.max(qty, 1), MAX_QTY)

const isSame = (a: RowId, b: RowId) => a.productId === b.productId && a.size === b.size

/** Every change to the bag happens here, and nowhere else. */
export function shopReducer(state: ShopState, action: ShopAction): ShopState {
  const { items } = state
  switch (action.type) {
    case 'add': {
      // One piece or a whole outfit: each is either a new row or one more of an old one.
      const next = [...items]
      for (const { productId, size } of action.pieces) {
        const index = next.findIndex((item) => isSame(item, { productId, size }))
        const existing = next[index]
        if (existing) next[index] = { ...existing, qty: clampQty(existing.qty + 1) }
        else next.push({ productId, size, qty: 1 })
      }
      return { ...state, items: next }
    }

    case 'setQty':
      return {
        ...state,
        items: items.map((item) => (isSame(item, action) ? { ...item, qty: clampQty(action.qty) } : item)),
      }

    case 'changeSize': {
      const moving = items.find((item) => isSame(item, action))
      if (!moving || action.size === action.newSize) return state
      const target = items.find((item) => isSame(item, { productId: action.productId, size: action.newSize }))
      if (!target) {
        return { ...state, items: items.map((item) => (item === moving ? { ...item, size: action.newSize } : item)) }
      }
      // That size is already in the bag, so join the two rows into one.
      return {
        ...state,
        items: items
          .filter((item) => item !== moving)
          .map((item) => (item === target ? { ...item, qty: clampQty(item.qty + moving.qty) } : item)),
      }
    }

    case 'remove':
      return { ...state, items: items.filter((item) => !isSame(item, action)) }

    case 'restore': {
      // If it was added again before Undo was pressed, there is nothing to put back.
      if (items.some((item) => isSame(item, action.item))) return state
      return { ...state, items: [...items.slice(0, action.index), action.item, ...items.slice(action.index)] }
    }

    case 'applyCoupon':
      return { ...state, couponCode: action.code }
    case 'removeCoupon':
      return { ...state, couponCode: null }
    case 'replace':
      return action.state
    case 'clear':
      return emptyShop
  }
}

/** Joins bag rows with the catalogue, so prices always come from one place. */
export function getLines(items: BagItem[]): BagLine[] {
  return items.flatMap(({ productId, size, qty }) => {
    const product = findProduct(productId)
    return product?.sizes.includes(size) ? [{ product, size, qty }] : []
  })
}

/** Saved data can be old or edited by hand, so keep only what still makes sense. */
export function readSavedShop(saved: unknown): ShopState {
  if (typeof saved !== 'object' || saved === null) return emptyShop
  const { items, couponCode } = saved as Partial<ShopState>
  const valid = (Array.isArray(items) ? items : []).filter(
    (item) => item && Number.isInteger(item.qty) && item.qty > 0 && getLines([item]).length === 1,
  )
  return {
    items: valid.map(({ productId, size, qty }) => ({ productId, size, qty: clampQty(qty) })),
    couponCode: findCoupon(couponCode ?? null)?.code ?? null,
  }
}

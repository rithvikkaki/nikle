import { createContext, useContext, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import { findCoupon } from '../data/coupons'
import { sizeFor } from '../data/products'
import { getTotals } from '../lib/pricing'
import { load, save } from '../lib/storage'
import type { BagLine, Coupon, Product, Totals } from '../types'
import { getLines, readSavedShop, shopReducer, type ShopAction } from './shop'

const KEY = 'nikle.shop'

interface Shop {
  lines: BagLine[]
  coupon: Coupon | null
  totals: Totals
  saved: string[]
  sizeOf: (product: Product) => string
  dispatch: Dispatch<ShopAction>
}

const ShopContext = createContext<Shop | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(shopReducer, null, () => readSavedShop(load(KEY)))

  useEffect(() => save(KEY, state), [state])

  // Keep two open tabs showing the same bag. This event only fires in the other tabs.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY) dispatch({ type: 'replace', state: readSavedShop(load(KEY)) })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // Only ids are saved. Products, coupon and totals are worked out from them every time.
  const shop = useMemo(() => {
    const lines = getLines(state.items)
    const coupon = findCoupon(state.couponCode)
    return {
      lines,
      coupon,
      totals: getTotals(lines, coupon),
      saved: state.saved,
      sizeOf: (product: Product) => sizeFor(product, state.mySizes),
      dispatch,
    }
  }, [state])

  return <ShopContext value={shop}>{children}</ShopContext>
}

export function useShop() {
  const shop = useContext(ShopContext)
  if (!shop) throw new Error('useShop must be used inside ShopProvider')
  return shop
}

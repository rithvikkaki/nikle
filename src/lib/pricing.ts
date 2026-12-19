import type { BagLine, Coupon, Totals } from '../types'
import { checkCoupon } from './coupons'

export const DELIVERY_FEE = 49
/** Delivery is free ABOVE this, so ₹999 exactly still pays the fee. */
export const FREE_DELIVERY_ABOVE = 999
/** Cash on delivery is only for orders UNDER this. */
export const COD_LIMIT = 5000
export const MAX_QTY = 10

/**
 * The only place totals are worked out. Every screen calls this with the same
 * bag and coupon, so the numbers cannot disagree.
 */
export function getTotals(lines: BagLine[], coupon: Coupon | null, now = new Date()): Totals {
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0)
  const totalMrp = lines.reduce((sum, line) => sum + line.product.mrp * line.qty, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0)

  // A coupon that no longer qualifies is worth ₹0 until it qualifies again.
  const check = coupon ? checkCoupon(coupon, subtotal, now) : null
  const couponDiscount = check?.ok ? check.saving : 0

  // Judged before the coupon, so using a coupon never costs you free delivery.
  const isFree = subtotal === 0 || subtotal > FREE_DELIVERY_ABOVE
  const delivery = isFree ? 0 : DELIVERY_FEE

  const productDiscount = totalMrp - subtotal
  return {
    itemCount,
    totalMrp,
    productDiscount,
    subtotal,
    couponDiscount,
    delivery,
    payable: subtotal - couponDiscount + delivery,
    savings: productDiscount + couponDiscount,
    toFreeDelivery: isFree ? 0 : FREE_DELIVERY_ABOVE + 1 - subtotal,
  }
}

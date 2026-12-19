import type { Coupon } from '../types'
import { formatDay } from './dates'
import { formatINR } from './money'

export type CouponCheck = { ok: true; saving: number } | { ok: false; reason: string }

/** A coupon works until the end of its last day, in the shopper's time zone. */
export const endOfDay = (day: string) => new Date(`${day}T23:59:59`)

export function checkCoupon(coupon: Coupon, subtotal: number, now = new Date()): CouponCheck {
  if (now > endOfDay(coupon.expires)) {
    return { ok: false, reason: `Expired on ${formatDay(endOfDay(coupon.expires))}` }
  }
  if (subtotal < coupon.minOrder) {
    return { ok: false, reason: `Add ${formatINR(coupon.minOrder - subtotal)} more to unlock` }
  }
  const { discount } = coupon
  const saving =
    discount.type === 'flat'
      ? discount.amount
      : Math.min(Math.floor((subtotal * discount.percent) / 100), discount.upTo)
  return { ok: true, saving: Math.min(saving, subtotal) }
}

export type CodeResult = { ok: true; coupon: Coupon } | { ok: false; error: string }

/** Checks a code typed by hand and says exactly what is wrong with it. */
export function findByCode(typed: string, coupons: Coupon[], subtotal: number, now = new Date()): CodeResult {
  const code = typed.trim().toUpperCase()
  if (!code) return { ok: false, error: 'Type a coupon code first.' }

  const coupon = coupons.find((c) => c.code === code)
  if (!coupon) return { ok: false, error: `We don't have a coupon called ${code}. Check the spelling.` }

  const check = checkCoupon(coupon, subtotal, now)
  if (!check.ok) return { ok: false, error: `${code} can't be used right now. ${check.reason}.` }
  return { ok: true, coupon }
}

/** Splits coupons for the coupons screen, biggest saving first. */
export function sortCoupons(coupons: Coupon[], subtotal: number, now = new Date()) {
  const available: { coupon: Coupon; saving: number }[] = []
  const unavailable: { coupon: Coupon; reason: string }[] = []
  for (const coupon of coupons) {
    const check = checkCoupon(coupon, subtotal, now)
    if (check.ok) available.push({ coupon, saving: check.saving })
    else unavailable.push({ coupon, reason: check.reason })
  }
  available.sort((a, b) => b.saving - a.saving)
  return { available, unavailable }
}

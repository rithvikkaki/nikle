import { describe, expect, it } from 'vitest'
import { coupons, findCoupon } from '../data/coupons'
import { getLines } from '../state/shop'
import type { BagLine, Coupon } from '../types'
import { checkCoupon, findByCode, sortCoupons } from './coupons'
import { formatINR, percentOff } from './money'
import { getTotals } from './pricing'

const now = new Date('2026-12-20T09:00:00')

/** A made-up line that costs exactly what the test needs. */
function lineOf(price: number, qty = 1, mrp = price): BagLine {
  const [line] = getLines([{ productId: 'black-gown', size: 'M', qty }])
  return { ...line!, product: { ...line!.product, price, mrp } }
}
const coupon = (code: string): Coupon => findCoupon(code)!

describe('money', () => {
  it('uses Indian grouping', () => {
    expect(formatINR(1299)).toBe('₹1,299')
    expect(formatINR(12499)).toBe('₹12,499')
    expect(formatINR(100000)).toBe('₹1,00,000')
  })
  it('rounds the discount badge', () => expect(percentOff(110, 89)).toBe(19))
})

describe('delivery', () => {
  it('is free only above ₹999', () => {
    expect(getTotals([lineOf(998)], null, now)).toMatchObject({ delivery: 49, toFreeDelivery: 2 })
    expect(getTotals([lineOf(999)], null, now)).toMatchObject({ delivery: 49, toFreeDelivery: 1, payable: 1048 })
    expect(getTotals([lineOf(1000)], null, now)).toMatchObject({ delivery: 0, toFreeDelivery: 0, payable: 1000 })
  })
  it('stays free when a coupon brings the amount below ₹999', () => {
    expect(getTotals([lineOf(1050)], coupon('TONIGHT10'), now)).toMatchObject({ delivery: 0, payable: 945 })
  })
  it('costs nothing on an empty bag', () => {
    expect(getTotals([], null, now)).toMatchObject({ delivery: 0, payable: 0, itemCount: 0 })
  })
})

describe('totals', () => {
  it('always add up', () => {
    for (const c of [null, ...coupons]) {
      for (const price of [89, 299, 799, 999, 1000, 3500, 6000]) {
        const t = getTotals([lineOf(price, 2, price + 40)], c, now)
        expect(t.totalMrp - t.productDiscount - t.couponDiscount + t.delivery).toBe(t.payable)
        expect(t.savings).toBe(t.productDiscount + t.couponDiscount)
      }
    }
  })
})

describe('coupons', () => {
  it('unlocks at exactly the minimum', () => {
    expect(checkCoupon(coupon('FULLFIT15'), 3998, now)).toEqual({ ok: false, reason: 'Add ₹1 more to unlock' })
    expect(checkCoupon(coupon('FULLFIT15'), 3999, now)).toEqual({ ok: true, saving: 599 })
  })
  it('caps a percentage coupon', () => {
    expect(checkCoupon(coupon('FULLFIT15'), 9000, now)).toEqual({ ok: true, saving: 900 })
  })
  it('works on its last day and not the day after', () => {
    expect(checkCoupon(coupon('DIWALI25'), 1500, new Date('2026-11-12T22:00:00')).ok).toBe(true)
    expect(checkCoupon(coupon('DIWALI25'), 1500, new Date('2026-11-13T00:01:00')).ok).toBe(false)
  })
  it('is worth nothing once the bag drops below its minimum', () => {
    expect(getTotals([lineOf(500)], coupon('TONIGHT10'), now).couponDiscount).toBe(0)
  })
  it('accepts a typed code in any case, with spaces', () => {
    expect(findByCode('  tonight10 ', coupons, 1200, now)).toMatchObject({ ok: true })
  })
  it('explains each kind of bad code', () => {
    const errorFor = (code: string) => {
      const result = findByCode(code, coupons, 100, now)
      return result.ok ? '' : result.error
    }
    expect(errorFor(' ')).toMatch('Type a coupon code')
    expect(errorFor('NOPE')).toMatch('called NOPE')
    expect(errorFor('DIWALI25')).toMatch('Expired')
    expect(errorFor('TONIGHT10')).toMatch('Add ₹899 more')
  })
  it('lists the biggest saving first', () => {
    const { available, unavailable } = sortCoupons(coupons, 5000, now)
    expect(available.map((a) => a.saving)).toEqual([750, 300, 250, 50])
    expect(unavailable).toHaveLength(2)
  })
})

import type { Coupon } from '../types'

export const coupons: Coupon[] = [
  { code: 'TAXI50', title: '₹50 off', description: 'Put it towards the ride there.', terms: 'One use per order. Works on every category.', minOrder: 499, expires: '2027-06-30', discount: { type: 'flat', amount: 50 } },
  { code: 'TONIGHT10', title: '10% off, up to ₹300', description: 'For plans made at the last minute.', terms: 'The discount stops at ₹300, which you reach on orders of ₹3,000.', minOrder: 999, expires: '2027-03-31', discount: { type: 'percent', percent: 10, upTo: 300 } },
  { code: 'PLUSONE', title: '₹250 off', description: 'Because your friend also has nothing to wear.', terms: 'One use per order. Works on every category.', minOrder: 2499, expires: '2027-05-31', discount: { type: 'flat', amount: 250 } },
  { code: 'FULLFIT15', title: '15% off, up to ₹900', description: 'Made for buying the whole outfit.', terms: 'The discount stops at ₹900, which you reach on orders of ₹6,000.', minOrder: 3999, expires: '2027-06-30', discount: { type: 'percent', percent: 15, upTo: 900 } },
  { code: 'SHAADI20', title: '20% off, up to ₹2,000', description: 'For wedding season and big groups.', terms: 'The discount stops at ₹2,000, which you reach on orders of ₹10,000.', minOrder: 7999, expires: '2027-06-30', discount: { type: 'percent', percent: 20, upTo: 2000 } },
  { code: 'DIWALI25', title: '25% off, up to ₹750', description: 'Our festival offer from November.', terms: 'This offer has ended.', minOrder: 999, expires: '2026-11-12', discount: { type: 'percent', percent: 25, upTo: 750 } },
]

export const findCoupon = (code: string | null) => coupons.find((coupon) => coupon.code === code) ?? null

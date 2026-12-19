import { formatINR } from '../lib/money'
import type { Totals } from '../types'

interface Props {
  totals: Totals
  couponCode: string | null
  payableLabel?: string
}

/** Used by the bag, checkout and success screens, so all three always agree. */
export function PriceBreakdown({ totals, couponCode, payableLabel = 'To pay' }: Props) {
  return (
    <dl className="breakdown">
      <div>
        <dt>Total MRP</dt>
        <dd>{formatINR(totals.totalMrp)}</dd>
      </div>
      <div>
        <dt>Discount on MRP</dt>
        <dd>−{formatINR(totals.productDiscount)}</dd>
      </div>
      {totals.couponDiscount > 0 && (
        <div>
          <dt>Coupon {couponCode}</dt>
          <dd>−{formatINR(totals.couponDiscount)}</dd>
        </div>
      )}
      <div>
        <dt>Delivery</dt>
        <dd>{totals.delivery ? formatINR(totals.delivery) : 'Free'}</dd>
      </div>
      <div className="breakdown-total">
        <dt>{payableLabel}</dt>
        <dd>{formatINR(totals.payable)}</dd>
      </div>
    </dl>
  )
}

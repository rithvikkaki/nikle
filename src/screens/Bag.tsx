import { Link } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { Price } from '../components/Price'
import { PriceBreakdown } from '../components/PriceBreakdown'
import { Stepper } from '../components/Stepper'
import { coupons } from '../data/coupons'
import { photo } from '../data/products'
import { checkCoupon, sortCoupons } from '../lib/coupons'
import { dayNote, formatMinutes, formatTime } from '../lib/dates'
import { formatINR } from '../lib/money'
import { FREE_DELIVERY_ABOVE } from '../lib/pricing'
import { useShop } from '../state/ShopContext'
import { useTrip } from '../state/TripContext'
import { useRemoveLine } from '../state/useRemoveLine'
import type { BagLine } from '../types'

export function Bag() {
  const { lines, coupon, totals } = useShop()
  if (lines.length === 0) {
    return <EmptyState title="Your bag is empty" text="Tell us your plan and we'll put an outfit together." linkTo="/" linkText="Find an outfit" />
  }
  return (
    <div className="two-column">
      <div>
        <h1>Your bag</h1>
        <TripNote />
        <ul className="bag-lines">
          {lines.map((line) => (
            <BagRow key={`${line.product.id} ${line.size}`} line={line} />
          ))}
        </ul>
      </div>
      <aside aria-label="Price summary">
        {totals.toFreeDelivery > 0 && (
          <div className="panel">
            <b>Add {formatINR(totals.toFreeDelivery)} more for free delivery</b>
            <div className="progress" aria-hidden="true">
              <div style={{ width: `${(totals.subtotal / (FREE_DELIVERY_ABOVE + 1)) * 100}%` }} />
            </div>
          </div>
        )}
        <CouponRow />
        <div className="panel">
          <PriceBreakdown totals={totals} couponCode={coupon?.code ?? null} />
          <p className="saving">You're saving {formatINR(totals.savings)} on this order.</p>
        </div>
        <div className="pay-bar">
          <p>
            <b>{formatINR(totals.payable)}</b> to pay
          </p>
          <Link className="button" to="/checkout">
            Go to checkout
          </Link>
        </div>
      </aside>
    </div>
  )
}

function TripNote() {
  const { timing, leaveAt, now } = useTrip()
  const leaving = formatTime(leaveAt) + dayNote(leaveAt, now)
  if (timing.status === 'ready') {
    return (
      <p className="panel trip-note">
        <b>
          Order by {formatTime(timing.orderBy)}
          {dayNote(timing.orderBy, now)} to be ready for {leaving}.
        </b>{' '}
        {timing.minutesToOrder > 0 ? `You have ${formatMinutes(timing.minutesToOrder)}.` : 'That is right now.'}
      </p>
    )
  }
  return (
    <p className="panel trip-note">
      <b>
        {timing.status === 'tight'
          ? `It will be close for ${leaving}.`
          : `This won't arrive before ${leaving}.`}
      </b>{' '}
      Order now and it reaches you by {formatTime(timing.arrivesAt)}. <Link to="/">Change your leaving time</Link>
    </p>
  )
}

function BagRow({ line }: { line: BagLine }) {
  const { dispatch } = useShop()
  const removeLine = useRemoveLine()
  const { product, size, qty } = line

  function remove() {
    removeLine(line)
    // The button disappears with its row, so hand keyboard focus back to the page.
    document.getElementById('main')?.focus({ preventScroll: true })
  }
  const row = { productId: product.id, size }
  return (
    <li className="panel bag-line">
      <img src={photo(product.id)} alt={product.alt} />
      <div className="bag-line-info">
        <h2>{product.name}</h2>
        <Price price={product.price * qty} mrp={product.mrp * qty} />
        {product.sizes.length > 1 ? (
          <label className="size-select">
            Size
            <select value={size} onChange={(event) => dispatch({ type: 'changeSize', ...row, newSize: event.target.value })}>
              {product.sizes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ) : (
          <p className="one-size">{size}</p>
        )}
      </div>
      <div className="bag-line-actions">
        <Stepper name={product.name} qty={qty} onChange={(next) => dispatch({ type: 'setQty', ...row, qty: next })} onRemove={remove} />
        <button type="button" className="text-button" aria-label={`Remove ${product.name}, ${size}`} onClick={remove}>
          Remove
        </button>
      </div>
    </li>
  )
}

function CouponRow() {
  const { coupon, totals, dispatch } = useShop()
  if (!coupon) {
    const best = sortCoupons(coupons, totals.subtotal).available[0]
    return (
      <Link className="panel coupon-row" to="/coupons">
        <span>
          <b>Apply a coupon</b>
          {best && (
            <>
              <br />
              {best.coupon.code} would save you {formatINR(best.saving)}
            </>
          )}
        </span>
        <span aria-hidden="true">→</span>
      </Link>
    )
  }
  // A coupon stays applied when the bag shrinks, but it waits until the bag qualifies again.
  const check = checkCoupon(coupon, totals.subtotal)
  return (
    <div className="panel coupon-row">
      <span>
        <b>{check.ok ? `${coupon.code} applied` : `${coupon.code} is on hold`}</b>
        <br />
        {check.ok ? `Saves ${formatINR(check.saving)}. ` : `${check.reason}. `}
        <Link to="/coupons">See all coupons</Link>
      </span>
      <button type="button" className="text-button" onClick={() => dispatch({ type: 'removeCoupon' })}>
        Remove<span className="sr-only"> coupon</span>
      </button>
    </div>
  )
}

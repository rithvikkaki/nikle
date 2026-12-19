import { useEffect, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { AddressPicker } from '../components/AddressPicker'
import { PaymentPicker } from '../components/PaymentPicker'
import { PriceBreakdown } from '../components/PriceBreakdown'
import { photo } from '../data/products'
import { addMinutes, dayNote, formatTime } from '../lib/dates'
import { formatINR } from '../lib/money'
import { makeOrderId, snapshotItems } from '../lib/order'
import { codBlockedReason, describePayment, emptyPayment, isMethod, isPaymentReady, mockCharge, type PaymentForm } from '../lib/payment'
import { load, save } from '../lib/storage'
import { nextSlot } from '../lib/trip'
import { saveOrder } from '../state/orders'
import { useShop } from '../state/ShopContext'
import { useTrip } from '../state/TripContext'
import { useAddresses } from '../state/useAddresses'
import type { Order } from '../types'

const METHOD_KEY = 'nikle.method'

/** Remembers how you paid last time, such as "upi". Never the details. */
function startingPayment(payable: number): PaymentForm {
  const last = load(METHOD_KEY)
  const canUse = isMethod(last) && !(last === 'cod' && codBlockedReason(payable))
  return { ...emptyPayment, method: canUse ? last : 'upi' }
}

export function Checkout() {
  const { lines, coupon, totals, dispatch } = useShop()
  const { timing, leaveAt, now } = useTrip()
  const book = useAddresses()
  const [addressMode, setAddressMode] = useState<'view' | 'choose' | 'add'>('view')
  const [payment, setPayment] = useState(() => startingPayment(totals.payable))
  const [slots] = useState(() => laterSlots(timing.arrivesAt))
  const [slot, setSlot] = useState('')
  const [isPaying, setIsPaying] = useState(false)
  const [failure, setFailure] = useState('')
  const [placedId, setPlacedId] = useState<string | null>(null)

  // State updates wait for the next render, so a ref is what stops a fast double tap.
  const inFlight = useRef(false)
  const isOnScreen = useRef(true)
  useEffect(() => {
    isOnScreen.current = true
    return () => {
      isOnScreen.current = false
    }
  }, [])

  // This has to come before the empty check: placing an order also empties the bag.
  if (placedId) return <Navigate to={`/order/${placedId}`} replace />
  if (lines.length === 0) return <Navigate to="/bag" replace />

  const deliverBy = slot ? new Date(slot) : timing.arrivesAt
  const canPay = isPaymentReady(payment, totals.payable) && addressMode !== 'add' && !isPaying
  const isCash = payment.method === 'cod'

  function changePayment(changes: Partial<PaymentForm>) {
    setPayment((current) => ({ ...current, ...changes }))
    setFailure('')
  }

  async function pay() {
    if (!canPay || inFlight.current) return
    inFlight.current = true
    setIsPaying(true)
    setFailure('')
    const result = await mockCharge(payment)
    inFlight.current = false
    // Leaving the page cancels the order.
    if (!isOnScreen.current) return
    setIsPaying(false)
    if (!result.ok) {
      setFailure(result.reason)
      return
    }

    const now = new Date()
    const order: Order = {
      id: makeOrderId(now),
      placedAt: now.toISOString(),
      deliverBy: (slot ? deliverBy : addMinutes(now, 60)).toISOString(),
      leaveAt: leaveAt.toISOString(),
      paidWith: describePayment(payment),
      cashOnDelivery: isCash,
      couponCode: totals.couponDiscount > 0 ? (coupon?.code ?? null) : null,
      address: book.selected,
      totals,
      items: snapshotItems(lines),
    }
    saveOrder(order)
    save(METHOD_KEY, payment.method)
    setPlacedId(order.id)
    dispatch({ type: 'clear' })
  }

  return (
    <div className="two-column checkout">
      <div>
        <Link className="back" to="/bag">
          ← Back to bag
        </Link>
        <h1>Checkout</h1>
        {/* One switch turns off every input while the payment runs. */}
        <fieldset className="plain" disabled={isPaying}>
          <legend className="sr-only">Delivery and payment</legend>
          <AddressPicker book={book} mode={addressMode} onMode={setAddressMode} />
          <section className="panel">
            <label className="field">
              <b>When should it arrive?</b>
              <select value={slot} onChange={(event) => setSlot(event.target.value)}>
                <option value="">As soon as possible, by {formatTime(timing.arrivesAt)}</option>
                {slots.map((time) => (
                  <option key={time.toISOString()} value={time.toISOString()}>
                    Later, by {formatTime(time)}
                    {dayNote(time, now)}
                  </option>
                ))}
              </select>
            </label>
            {deliverBy > leaveAt && <p className="field-error">That is after you leave at {formatTime(leaveAt)}
                {dayNote(leaveAt, now)}.</p>}
          </section>
          <PaymentPicker form={payment} payable={totals.payable} onChange={changePayment} />
        </fieldset>
        <p className="field-hint">This is a demo. No real payment is made and card details are never saved.</p>
      </div>

      <aside aria-label="Order summary">
        <div className="panel">
          <h2>Your order</h2>
          <ul className="mini-lines">
            {lines.map(({ product, size, qty }) => (
              <li key={`${product.id} ${size}`}>
                <img src={photo(product.id)} alt="" />
                <span>
                  {product.name}
                  <br />
                  {size} × {qty}
                </span>
                <span>{formatINR(product.price * qty)}</span>
              </li>
            ))}
          </ul>
          <PriceBreakdown totals={totals} couponCode={coupon?.code ?? null} />
        </div>
        <div className="pay-bar">
          {failure && (
            <p className="pay-failure" role="alert">
              {failure}
            </p>
          )}
          {addressMode === 'add' && <p className="pay-note">Save or cancel the new address first.</p>}
          <p>
            <b>{formatINR(totals.payable)}</b> {isCash ? 'in cash' : 'to pay'}
          </p>
          <button type="button" className="button button-pay" disabled={!canPay} onClick={pay}>
            {isPaying ? (
              <>
                <span className="spinner" aria-hidden="true" /> Processing
              </>
            ) : isCash ? (
              `Place order, ${formatINR(totals.payable)}`
            ) : (
              `${failure ? 'Try again: pay' : 'Pay'} ${formatINR(totals.payable)}`
            )}
          </button>
          <span className="sr-only" role="status">
            {isPaying ? 'Processing your payment' : ''}
          </span>
        </div>
      </aside>
    </div>
  )
}

/** Six later delivery times, an hour apart. */
function laterSlots(soonest: Date) {
  const first = nextSlot(addMinutes(soonest, 30))
  return Array.from({ length: 6 }, (_, i) => addMinutes(first, i * 60))
}

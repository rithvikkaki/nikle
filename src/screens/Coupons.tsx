import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { coupons } from '../data/coupons'
import { endOfDay, findByCode, sortCoupons } from '../lib/coupons'
import { formatDay } from '../lib/dates'
import { formatINR } from '../lib/money'
import { useShop } from '../state/ShopContext'
import { useToast } from '../state/ToastContext'
import type { Coupon } from '../types'

export function Coupons() {
  const { coupon: applied, totals, dispatch } = useShop()
  const navigate = useNavigate()
  const showToast = useToast()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const { available, unavailable } = sortCoupons(coupons, totals.subtotal)

  function apply(coupon: Coupon) {
    dispatch({ type: 'applyCoupon', code: coupon.code })
    showToast(applied && applied.code !== coupon.code ? `${coupon.code} replaced ${applied.code}` : `${coupon.code} applied`)
    navigate('/bag')
  }

  function applyTyped(event: FormEvent) {
    event.preventDefault()
    const result = findByCode(code, coupons, totals.subtotal)
    if (result.ok) apply(result.coupon)
    else setError(result.error)
  }

  return (
    <div className="narrow">
      <Link className="back" to="/bag">
        ← Back to bag
      </Link>
      <h1>Coupons</h1>
      <form className="code-form" onSubmit={applyTyped} noValidate>
        <label htmlFor="code">Have a code?</label>
        <div>
          <input
            id="code"
            value={code}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={error !== ''}
            aria-describedby="code-error"
            onChange={(event) => {
              setCode(event.target.value.toUpperCase())
              setError('')
            }}
          />
          <button type="submit" className="button">
            Apply
          </button>
        </div>
        <p id="code-error" className="field-error" role="alert">
          {error}
        </p>
      </form>

      {available.length > 0 && (
        <section>
          <h2>Available</h2>
          <ul className="tickets">
            {available.map(({ coupon, saving }, index) => (
              <Ticket key={coupon.code} coupon={coupon}>
                <p className="off">
                  {index === 0 ? 'Best for this bag: saves' : 'Saves'} {formatINR(saving)}
                </p>
                {applied?.code === coupon.code ? (
                  <button type="button" className="button button-outline" onClick={() => dispatch({ type: 'removeCoupon' })}>
                    Remove
                  </button>
                ) : (
                  <button type="button" className="button" aria-label={`Apply ${coupon.code}`} onClick={() => apply(coupon)}>
                    Apply
                  </button>
                )}
              </Ticket>
            ))}
          </ul>
        </section>
      )}
      <section>
        <h2>Unavailable</h2>
        <ul className="tickets">
          {unavailable.map(({ coupon, reason }) => (
            <Ticket key={coupon.code} coupon={coupon} isLocked>
              <p>
                <b>{reason}</b>
              </p>
            </Ticket>
          ))}
        </ul>
      </section>
    </div>
  )
}

interface TicketProps {
  coupon: Coupon
  isLocked?: boolean
  children: ReactNode
}

function Ticket({ coupon, isLocked, children }: TicketProps) {
  const showToast = useToast()

  async function copy() {
    try {
      await navigator.clipboard.writeText(coupon.code)
      showToast(`${coupon.code} copied`)
    } catch {
      showToast(`Couldn't copy. The code is ${coupon.code}`)
    }
  }

  return (
    <li className={`ticket ${isLocked ? 'is-locked' : ''}`}>
      <div className="ticket-main">
        <h3>{coupon.title}</h3>
        <p>{coupon.description}</p>
        <p>
          Orders of {formatINR(coupon.minOrder)} or more. Valid till {formatDay(endOfDay(coupon.expires))}.
        </p>
        <details>
          <summary>Terms</summary>
          <p>{coupon.terms} One coupon per order.</p>
        </details>
      </div>
      <div className="ticket-stub">
        <button type="button" className="code" aria-label={`Copy code ${coupon.code}`} onClick={copy}>
          {coupon.code}
        </button>
        {children}
      </div>
    </li>
  )
}

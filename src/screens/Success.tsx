import { useState, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { PriceBreakdown } from '../components/PriceBreakdown'
import { Timeline } from '../components/Timeline'
import { photo } from '../data/products'
import { formatDateTime, formatTime } from '../lib/dates'
import { formatINR } from '../lib/money'
import { receiptText } from '../lib/order'
import { findOrder } from '../state/orders'
import type { Order } from '../types'

export function Success() {
  const { id = '' } = useParams()
  const [order] = useState(() => findOrder(id))
  if (!order) {
    return <EmptyState title="We can't find that order" text="Orders in this demo are only saved in the browser that placed them." linkTo="/" linkText="Go to the shop" />
  }

  const placedAt = new Date(order.placedAt)
  const deliverBy = new Date(order.deliverBy)
  const leaveAt = new Date(order.leaveAt)
  const isInTime = leaveAt > deliverBy

  return (
    <div className="success">
      <div className="success-top">
        <h1>{isInTime ? 'Go get ready.' : 'Order placed.'}</h1>
        <p>
          {order.items.length === 1 ? 'Your piece is' : `Your ${order.items.length} pieces are`} on the way and should reach you by {formatTime(deliverBy)}.
        </p>
        <Timeline
          points={[
            { at: placedAt, label: 'order placed' },
            { at: deliverBy, label: 'at your door', isDelivery: true },
            ...(isInTime ? [{ at: leaveAt, label: 'out the door' }] : []),
          ]}
        />
        <div className="parade" aria-hidden="true">
          {order.items.slice(0, 5).map((item, index) => (
            <img key={`${item.productId} ${item.size}`} src={photo(item.productId)} alt="" style={{ '--order': index } as CSSProperties} />
          ))}
        </div>
        <div className="button-row">
          <Link className="button" to="/">
            Continue shopping
          </Link>
          <button type="button" className="button button-outline" onClick={() => downloadReceipt(order)}>
            Download receipt
          </button>
        </div>
      </div>

      <div className="success-details">
        <section className="panel">
          <h2>Order {order.id}</h2>
          <dl className="breakdown">
            <div>
              <dt>{order.cashOnDelivery ? 'To pay on delivery' : 'Amount paid'}</dt>
              <dd>{formatINR(order.totals.payable)}</dd>
            </div>
            <div>
              <dt>Payment method</dt>
              <dd>{order.paidWith}</dd>
            </div>
            <div>
              <dt>Placed</dt>
              <dd>{formatDateTime(placedAt)}</dd>
            </div>
            <div>
              <dt>Arrives by</dt>
              <dd>{formatDateTime(deliverBy)}</dd>
            </div>
            <div>
              <dt>Delivered to</dt>
              <dd>
                {order.address.line}, {order.address.city} {order.address.pin}
              </dd>
            </div>
          </dl>
        </section>
        <section className="panel">
          <h2>What's coming</h2>
          <ul className="mini-lines">
            {order.items.map((item) => (
              <li key={`${item.productId} ${item.size}`}>
                <img src={photo(item.productId)} alt="" />
                <span>
                  {item.name}
                  <br />
                  {item.size} × {item.qty}
                </span>
                <span>{formatINR(item.amount)}</span>
              </li>
            ))}
          </ul>
          <PriceBreakdown totals={order.totals} couponCode={order.couponCode} payableLabel={order.cashOnDelivery ? 'To pay on delivery' : 'Paid'} />
        </section>
      </div>
    </div>
  )
}

function downloadReceipt(order: Order) {
  const url = URL.createObjectURL(new Blob([receiptText(order)], { type: 'text/plain' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `nikle-${order.id}.txt`
  link.click()
  URL.revokeObjectURL(url)
}

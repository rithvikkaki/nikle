import type { BagLine, Order } from '../types'
import { formatDateTime } from './dates'
import { formatINR } from './money'

/** NK-1912-7K4P: the date, then four characters that are hard to misread. */
export function makeOrderId(now = new Date(), random = Math.random) {
  const letters = 'ACDEFGHJKLMNPQRTUVWXY34679'
  const tail = Array.from({ length: 4 }, () => letters[Math.floor(random() * letters.length)]).join('')
  const day = String(now.getDate()).padStart(2, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  return `NK-${day}${month}-${tail}`
}

export const snapshotItems = (lines: BagLine[]): Order['items'] =>
  lines.map(({ product, size, qty }) => ({
    productId: product.id,
    name: product.name,
    size,
    qty,
    amount: product.price * qty,
  }))

/** A plain text receipt the shopper can save. */
export function receiptText(order: Order) {
  const { totals, address } = order
  const row = (label: string, value: string) => `${label.padEnd(34)}${value.padStart(12)}`
  return [
    'nikle? receipt (demo order, no real payment)',
    '',
    `Order      ${order.id}`,
    `Placed     ${formatDateTime(new Date(order.placedAt))}`,
    `Arrives    ${formatDateTime(new Date(order.deliverBy))}`,
    `Payment    ${order.paidWith}`,
    `Deliver to ${address.name}, ${address.line}, ${address.city} ${address.pin}`,
    '',
    ...order.items.map((item) => row(`${item.name} (${item.size}) x ${item.qty}`, formatINR(item.amount))),
    '',
    row('Total MRP', formatINR(totals.totalMrp)),
    row('Discount on MRP', `-${formatINR(totals.productDiscount)}`),
    ...(totals.couponDiscount ? [row(`Coupon ${order.couponCode}`, `-${formatINR(totals.couponDiscount)}`)] : []),
    row('Delivery', totals.delivery ? formatINR(totals.delivery) : 'Free'),
    row(order.cashOnDelivery ? 'To pay on delivery' : 'Paid', formatINR(totals.payable)),
  ].join('\n')
}

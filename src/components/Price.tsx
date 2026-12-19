import { formatINR, percentOff } from '../lib/money'

interface Props {
  price: number
  mrp: number
  showPercent?: boolean
}

export function Price({ price, mrp, showPercent }: Props) {
  return (
    <p className="price">
      <span className="sr-only">Price </span>
      <b>{formatINR(price)}</b>
      {mrp > price && (
        <>
          {' '}
          <span className="sr-only">, MRP </span>
          <s>{formatINR(mrp)}</s>
          {showPercent && <span className="off"> {percentOff(mrp, price)}% off</span>}
        </>
      )}
    </p>
  )
}

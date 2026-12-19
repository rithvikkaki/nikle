import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { findProduct, photo } from '../data/products'
import { formatMinutes, formatTime } from '../lib/dates'
import { flyToBag } from '../lib/flyToBag'
import { formatINR } from '../lib/money'
import { earliestLeave } from '../lib/trip'
import { useShop } from '../state/ShopContext'
import { useTrip } from '../state/TripContext'
import type { Look, Product } from '../types'
import { AddControl } from './AddControl'
import { isForKids } from './DepartmentPicker'
import { Price } from './Price'
import { SizePicker } from './SizePicker'
import { useSwapFocus } from './useSwapFocus'

interface Props {
  look: Look
  onNext: () => void
}

/** One complete outfit: the picture on one side, its pieces and prices on the other. */
export function OutfitPanel({ look, onNext }: Props) {
  const pieces = look.productIds.map((id) => findProduct(id)!)
  const stage = useRef<HTMLDivElement>(null)
  const { lines, sizeOf, dispatch } = useShop()
  const { timing } = useTrip()
  const [actions, onSwap] = useSwapFocus()

  const missing = pieces.filter((p) => !lines.some((line) => line.product.id === p.id && line.size === sizeOf(p)))
  const total = pieces.reduce((sum, p) => sum + p.price, 0)
  const mrp = pieces.reduce((sum, p) => sum + p.mrp, 0)

  function addMissing() {
    dispatch({ type: 'add', pieces: missing.map((p) => ({ productId: p.id, size: sizeOf(p) })) })
    onSwap()
    flyToBag(stage.current?.querySelectorAll('img') ?? [])
  }

  return (
    <section className="outfit" aria-label="Suggested outfit">
      <div className={`stage stage-${look.department.toLowerCase()}`} ref={stage}>
        {pieces.map((product, index) => (
          <img
            key={product.id}
            className={`piece piece-${product.category.toLowerCase()}`}
            style={{ '--order': index } as CSSProperties}
            src={photo(product.id)}
            alt={product.alt}
          />
        ))}
      </div>

      <div className="outfit-details">
        <Verdict />
        <ul className="outfit-pieces">
          {pieces.map((product) => (
            <OutfitPiece key={product.id} product={product} size={sizeOf(product)} />
          ))}
        </ul>
        <div className="outfit-buy">
          <div>
            <Price price={total} mrp={mrp} />
            <p>{timing.status === 'late' ? 'Arrives after you leave' : 'All four pieces'}</p>
          </div>
          <div className="outfit-actions" ref={actions}>
            <button type="button" className="button button-outline" onClick={onNext}>
              Show another look
            </button>
            {missing.length > 0 ? (
              <button type="button" className="button" onClick={addMissing}>
                {missing.length === pieces.length
                  ? 'Add the whole look'
                  : `Add the other ${missing.length === 1 ? 'piece' : missing.length}, ${formatINR(missing.reduce((sum, p) => sum + p.price, 0))}`}
              </button>
            ) : (
              <Link className="button" to="/bag">
                Go to your bag
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function OutfitPiece({ product, size }: { product: Product; size: string }) {
  const image = useRef<HTMLImageElement>(null)
  return (
    <li>
      <img ref={image} src={photo(product.id, 2)} alt="" />
      <div>
        <h3>{product.name}</h3>
        <Price price={product.price} mrp={product.mrp} showPercent />
      </div>
      <SizePicker product={product} />
      <AddControl product={product} size={size} image={image} />
    </li>
  )
}

/** Says in plain words whether the outfit arrives in time. */
function Verdict() {
  const { department, timing, now, update } = useTrip()
  if (timing.status === 'late') {
    const better = earliestLeave(now)
    return (
      <div className="verdict">
        <h2>This would reach you after you've left.</h2>
        <button type="button" className="button button-outline" onClick={() => update({ leaveAt: better.toISOString() })}>
          Leave at {formatTime(better)} instead
        </button>
      </div>
    )
  }
  // Nobody needs to hear that they have 14 hours to dress up.
  if (timing.minutesToDress > 180) {
    return (
      <div className="verdict">
        <h2>Plenty of time. It can be at your door by {formatTime(timing.arrivesAt)}.</h2>
      </div>
    )
  }
  const time = formatMinutes(timing.minutesToDress)
  return (
    <div className="verdict">
      <h2>{timing.status === 'tight' ? `It will be close. You get ${time} to dress up.` : `Order now and you get ${time} to ${isForKids(department) ? 'catch them and dress them' : 'dress up'}.`}</h2>
    </div>
  )
}

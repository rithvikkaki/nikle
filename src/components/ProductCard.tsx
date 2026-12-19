import { useRef } from 'react'
import { photo } from '../data/products'
import { useShop } from '../state/ShopContext'
import type { Product } from '../types'
import { AddControl } from './AddControl'
import { Price } from './Price'
import { SizePicker } from './SizePicker'

export function ProductCard({ product }: { product: Product }) {
  const { saved, sizeOf, dispatch } = useShop()
  const image = useRef<HTMLImageElement>(null)
  return (
    <li className="card">
      <div className="card-photo">
        <img ref={image} src={photo(product.id)} alt={product.alt} loading="lazy" />
        {/* Shown on hover. It is the same item, so screen readers can skip it. */}
        <img src={photo(product.id, 2)} alt="" loading="lazy" />
        <button
          type="button"
          className="heart"
          aria-label={`Save ${product.name}`}
          aria-pressed={saved.includes(product.id)}
          onClick={() => dispatch({ type: 'toggleSaved', productId: product.id })}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.1-8.5 11.2-8.5 11.2Z" />
          </svg>
        </button>
      </div>
      <p className="card-brand">{product.brand}</p>
      <h3>{product.name}</h3>
      <Price price={product.price} mrp={product.mrp} showPercent />
      <SizePicker product={product} />
      <AddControl product={product} size={sizeOf(product)} image={image} />
    </li>
  )
}

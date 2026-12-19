import { useRef, useState } from 'react'
import { defaultSize, photo } from '../data/products'
import type { Product } from '../types'
import { AddControl } from './AddControl'
import { Price } from './Price'
import { SizePicker } from './SizePicker'

export function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState(defaultSize(product))
  const image = useRef<HTMLImageElement>(null)
  return (
    <li className="card">
      <div className="card-photo">
        <img ref={image} src={photo(product.id)} alt={product.alt} loading="lazy" />
        {/* Shown on hover. It is the same item, so screen readers can skip it. */}
        <img src={photo(product.id, 2)} alt="" loading="lazy" />
      </div>
      <p className="card-brand">{product.brand}</p>
      <h3>{product.name}</h3>
      <Price price={product.price} mrp={product.mrp} showPercent />
      <SizePicker product={product} value={size} onChange={setSize} />
      <AddControl product={product} size={size} image={image} />
    </li>
  )
}

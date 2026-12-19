import { useEffect, useState } from 'react'
import type { Product } from '../types'
import { products } from './products'

let loaded: Product[] | null = null

/**
 * Stands in for GET /products: null while loading, then the list.
 * To use a real API, only this file has to change.
 */
export function useCatalogue() {
  const [catalogue, setCatalogue] = useState(loaded)

  useEffect(() => {
    if (loaded) return
    const timer = setTimeout(() => {
      loaded = products
      setCatalogue(loaded)
    }, 700)
    return () => clearTimeout(timer)
  }, [])

  return catalogue
}

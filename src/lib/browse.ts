import { percentOff } from './money'
import type { Category, Department, Product } from '../types'

export const sortOptions = {
  featured: 'Best for your plan',
  'price-low': 'Price: low to high',
  'price-high': 'Price: high to low',
  discount: 'Biggest discount',
} as const

export type SortKey = keyof typeof sortOptions

export interface Filters {
  department: Department
  category: Category | null
  search: string
  sort: SortKey
  /** Pieces that belong to the chosen plan's outfits. */
  suggestedIds: Set<string>
}

export const isSortKey = (value: string | null): value is SortKey => value !== null && Object.hasOwn(sortOptions, value)

export function browse(products: Product[], { department, category, search, sort, suggestedIds }: Filters) {
  // Every word has to match, so "black bag" does not list every black thing.
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  const found = products.filter((product) => {
    const text = `${product.name} ${product.brand} ${product.category}`.toLowerCase()
    return (
      product.departments.includes(department) &&
      (!category || product.category === category) &&
      words.every((word) => text.includes(word))
    )
  })
  const off = (product: Product) => percentOff(product.mrp, product.price)
  const suggested = (product: Product) => (suggestedIds.has(product.id) ? 1 : 0)
  // sort() keeps the catalogue order for products that tie.
  return found.sort((a, b) => {
    if (sort === 'price-low') return a.price - b.price
    if (sort === 'price-high') return b.price - a.price
    if (sort === 'discount') return off(b) - off(a)
    return suggested(b) - suggested(a)
  })
}

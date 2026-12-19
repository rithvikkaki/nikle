export type Department = 'Women' | 'Men' | 'Girls' | 'Boys'

export type Category = 'Dresses' | 'Shirts' | 'Shoes' | 'Bags' | 'Jewellery' | 'Watches' | 'Sunglasses'

export interface Product {
  id: string
  name: string
  brand: string
  category: Category
  /** Sunglasses and some watches suit both. */
  departments: Department[]
  /** What the photo shows, for people who can't see it. */
  alt: string
  /** Whole rupees. */
  price: number
  mrp: number
  sizes: string[]
}

export type PlanId = 
  | 'date-night'
  | 'house-party'
  | 'brunch'
  | 'office-party'
  | 'concert'
  | 'movie'
  | 'family-dinner'
  | 'weekend-trip'
  | 'birthday'
  | 'picnic'

export interface Plan {
  id: PlanId
  /** Finishes the sentence "I'm going to ...", or "We're going to ..." for kids. */
  label: string
  colour: string
}

/** A full outfit. The first piece is the main one and is drawn biggest. */
export interface Look {
  id: string
  plan: PlanId
  department: Department
  productIds: [string, string, string, string]
}

/** What we store for each row in the bag: ids only, never prices. */
export interface BagItem {
  productId: string
  size: string
  qty: number
}

/** A bag item joined with its product, ready to show. */
export interface BagLine {
  product: Product
  size: string
  qty: number
}

export interface Coupon {
  code: string
  title: string
  description: string
  terms: string
  minOrder: number
  /** Last valid day, as YYYY-MM-DD. */
  expires: string
  discount: { type: 'flat'; amount: number } | { type: 'percent'; percent: number; upTo: number }
}

export interface Totals {
  itemCount: number
  totalMrp: number
  productDiscount: number
  subtotal: number
  couponDiscount: number
  delivery: number
  payable: number
  savings: number
  /** Rupees still needed for free delivery; 0 when it is already free. */
  toFreeDelivery: number
}

export interface Address {
  id: string
  label: string
  name: string
  phone: string
  line: string
  city: string
  pin: string
}

/** A snapshot, so a receipt never changes when the catalogue does. */
export interface Order {
  id: string
  placedAt: string
  deliverBy: string
  leaveAt: string
  paidWith: string
  cashOnDelivery: boolean
  couponCode: string | null
  address: Address
  totals: Totals
  items: { productId: string; name: string; size: string; qty: number; amount: number }[]
}

import { describe, expect, it } from 'vitest'
import { colourFor, looks, looksFor, plans, plansFor } from '../data/looks'
import { categories, findProduct, products } from '../data/products'
import { browse, type Filters } from './browse'

const filters: Filters = { department: 'Women', category: null, search: '', sort: 'featured', suggestedIds: new Set() }
const ids = (changes: Partial<Filters>) => browse(products, { ...filters, ...changes }).map((p) => p.id)

describe('browse', () => {
  it('keeps departments apart but shows shared pieces in both', () => {
    expect(ids({})).not.toContain('floral-shirt')
    expect(ids({})).toContain('aviators')
    expect(ids({ department: 'Men' })).toContain('aviators')
  })
  it('matches every word of a search', () => {
    expect(ids({ search: ' Black BAG ' })).toEqual(['black-bag'])
    expect(ids({ search: 'zebra' })).toEqual([])
  })
  it('sorts by price both ways', () => {
    const prices = (sort: Filters['sort']) => browse(products, { ...filters, sort }).map((p) => p.price)
    expect(prices('price-low')).toEqual([...prices('price-low')].sort((a, b) => a - b))
    expect(prices('price-high')).toEqual([...prices('price-high')].sort((a, b) => b - a))
  })
  it('puts pieces for the plan first', () => {
    expect(ids({ suggestedIds: new Set(['leaf-earrings']) })[0]).toBe('leaf-earrings')
  })
  it('never reorders the catalogue itself', () => {
    const before = products.map((p) => p.id)
    ids({ sort: 'price-low' })
    expect(products.map((p) => p.id)).toEqual(before)
  })
})

describe('catalogue', () => {
  it('has outfits for every plan, made of pieces that exist and suit the department', () => {
    expect(plans.every((plan) => looks.some((look) => look.plan === plan.id))).toBe(true)
    for (const department of ['Women', 'Men', 'Girls', 'Boys'] as const) {
      expect(plansFor(department).length).toBeGreaterThanOrEqual(5)
      for (const plan of plansFor(department)) expect(looksFor(plan.id, department).length).toBeGreaterThan(1)
    }
    expect(new Set(looks.map((look) => look.id)).size).toBe(looks.length)
    for (const look of looks) {
      for (const id of look.productIds) expect(findProduct(id)?.departments).toContain(look.department)
    }
  })
  it('gives every department and plan a colour of its own', () => {
    const all = (['Women', 'Men', 'Girls', 'Boys'] as const).flatMap((d) => plansFor(d).map((plan) => colourFor(d, plan.id)))
    expect(new Set(all).size).toBe(all.length)
  })
  it('never offers a child a grown-up plan', () => {
    const ids = plansFor('Girls').map((plan) => plan.id)
    expect(ids).not.toContain('date-night')
    expect(ids).toContain('birthday')
  })
  it('has at least 12 products, each cheaper than its MRP', () => {
    expect(products.length).toBeGreaterThanOrEqual(12)
    for (const p of products) expect(p.price).toBeLessThan(p.mrp)
    expect(new Set(products.map((p) => p.category))).toEqual(new Set(categories))
  })
})

import { describe, expect, it } from 'vitest'
import { emptyShop, readSavedShop, shopReducer, type ShopAction } from './shop'

const run = (...actions: ShopAction[]) => actions.reduce(shopReducer, emptyShop)
const gown = { productId: 'black-gown', size: 'M' }
const gownL = { productId: 'black-gown', size: 'L' }
const heels = { productId: 'gold-heels', size: '38' }

describe('bag', () => {
  it('adds the same size twice as one row', () => {
    expect(run({ type: 'add', pieces: [gown] }, { type: 'add', pieces: [gown] }).items).toEqual([{ ...gown, qty: 2 }])
  })
  it('adds a whole outfit in one go', () => {
    expect(run({ type: 'add', pieces: [gown, heels] }).items).toEqual([{ ...gown, qty: 1 }, { ...heels, qty: 1 }])
  })
  it('keeps different sizes apart', () => {
    expect(run({ type: 'add', pieces: [gown] }, { type: 'add', pieces: [gownL] }).items).toHaveLength(2)
  })
  it('keeps the quantity between 1 and 10', () => {
    expect(run({ type: 'add', pieces: [gown] }, { type: 'setQty', ...gown, qty: 99 }).items[0]?.qty).toBe(10)
    expect(run({ type: 'add', pieces: [gown] }, { type: 'setQty', ...gown, qty: 0 }).items[0]?.qty).toBe(1)
  })
  it('joins rows when a size changes to one already in the bag', () => {
    const state = run(
      { type: 'add', pieces: [gown] },
      { type: 'add', pieces: [gownL] },
      { type: 'changeSize', ...gown, newSize: 'L' },
    )
    expect(state.items).toEqual([{ ...gownL, qty: 2 }])
  })
  it('puts an undone item back where it was', () => {
    const before = run({ type: 'add', pieces: [gown] }, { type: 'add', pieces: [heels] })
    const removed = shopReducer(before, { type: 'remove', ...gown })
    expect(removed.items).toHaveLength(1)
    expect(shopReducer(removed, { type: 'restore', item: before.items[0]!, index: 0 })).toEqual(before)
  })
})

describe('saved bag', () => {
  it('survives junk', () => {
    expect(readSavedShop(null)).toEqual(emptyShop)
    expect(readSavedShop('hello')).toEqual(emptyShop)
    expect(readSavedShop({ items: [null, { productId: 'gone', size: 'x', qty: 1 }], couponCode: 'FAKE' })).toEqual(emptyShop)
  })
  it('keeps good rows and caps the quantity', () => {
    expect(readSavedShop({ items: [{ ...gown, qty: 50 }], couponCode: 'TONIGHT10' })).toEqual({
      items: [{ ...gown, qty: 10 }],
      couponCode: 'TONIGHT10',
    })
  })
})

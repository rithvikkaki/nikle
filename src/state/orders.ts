import { load, save } from '../lib/storage'
import type { Order } from '../types'

const keyFor = (id: string) => `nikle.order.${id}`

/** Saved, so refreshing the success screen still shows the receipt. */
export const saveOrder = (order: Order) => save(keyFor(order.id), order)

export const findOrder = (id: string) => load(keyFor(id)) as Order | null

import { addMinutes, MINUTE } from './dates'

/** How long an order takes to arrive. */
export const DELIVERY_MINUTES = 60
/** The least time we think anyone needs to get dressed. */
export const DRESSING_MINUTES = 15
const SLOT_MINUTES = 15

export interface TripTiming {
  arrivesAt: Date
  /** Order after this and there is no time left to dress. */
  orderBy: Date
  /** Whole minutes between delivery and leaving. Negative when it arrives too late. */
  minutesToDress: number
  minutesToOrder: number
  status: 'ready' | 'tight' | 'late'
  /** Where delivery sits on the way from now to leaving, from 0 to 1. */
  doorPosition: number
}

/** The idea behind the whole shop: will this order arrive before you leave? */
export function getTiming(now: Date, leaveAt: Date): TripTiming {
  const arrivesAt = addMinutes(now, DELIVERY_MINUTES)
  const orderBy = addMinutes(leaveAt, -(DELIVERY_MINUTES + DRESSING_MINUTES))
  const minutesUntil = (date: Date, from: Date) => Math.floor((date.getTime() - from.getTime()) / MINUTE)
  const minutesToDress = minutesUntil(leaveAt, arrivesAt)
  return {
    arrivesAt,
    orderBy,
    minutesToDress,
    minutesToOrder: Math.max(0, minutesUntil(orderBy, now)),
    status: minutesToDress < 0 ? 'late' : minutesToDress < DRESSING_MINUTES ? 'tight' : 'ready',
    doorPosition: Math.min(1, (DELIVERY_MINUTES * MINUTE) / Math.max(1, leaveAt.getTime() - now.getTime())),
  }
}

/** Rounds up to the next quarter of an hour. */
export function nextSlot(date: Date) {
  const size = SLOT_MINUTES * MINUTE
  return new Date(Math.ceil(date.getTime() / size) * size)
}

/** The earliest leaving time that still leaves room to dress. */
export const earliestLeave = (now: Date) => nextSlot(addMinutes(now, DELIVERY_MINUTES + DRESSING_MINUTES))

/** A comfortable first guess: about 40 minutes to get ready. */
export const suggestLeave = (now: Date) => nextSlot(addMinutes(now, DELIVERY_MINUTES + 35))

/** A full day of leaving times, so a morning shopper can plan tonight: quarter hours first, then half hours. */
export function leaveSlots(now: Date) {
  const first = nextSlot(addMinutes(now, 30))
  const quarters = Array.from({ length: 96 }, (_, i) => addMinutes(first, i * SLOT_MINUTES))
  return quarters.filter((slot, i) => i < 16 || slot.getMinutes() % 30 === 0).filter((slot) => slot < addMinutes(now, 24 * 60))
}

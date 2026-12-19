import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { colourFor, findPlan, plansFor } from '../data/looks'
import { load, save } from '../lib/storage'
import { getTiming, suggestLeave, type TripTiming } from '../lib/trip'
import type { Department, Plan, PlanId } from '../types'

const KEY = 'nikle.trip'

interface SavedTrip {
  planId: PlanId
  department: Department
  /** ISO time, or null while we are still suggesting one. */
  leaveAt: string | null
}

interface Trip {
  plan: Plan
  /** The page colour for this department and plan. */
  colour: string
  department: Department
  now: Date
  leaveAt: Date
  timing: TripTiming
  update: (changes: Partial<SavedTrip>) => void
}

const TripContext = createContext<Trip | null>(null)

function readSavedTrip(): SavedTrip {
  const departments: Department[] = ['Women', 'Men', 'Girls', 'Boys']
  const saved = (load(KEY) ?? {}) as Partial<SavedTrip>
  return {
    planId: findPlan(saved.planId as PlanId).id,
    department: departments.find((d) => d === saved.department) ?? 'Women',
    leaveAt: typeof saved.leaveAt === 'string' ? saved.leaveAt : null,
  }
}

export function TripProvider({ children }: { children: ReactNode }) {
  const [trip, setTrip] = useState(readSavedTrip)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => save(KEY, trip), [trip])

  // The clock on screen is real, so the countdown has to keep up.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(timer)
  }, [])

  // A leaving time from yesterday is no use, so go back to suggesting one.
  const chosen = trip.leaveAt ? new Date(trip.leaveAt) : null
  const leaveAt = chosen && chosen > now ? chosen : suggestLeave(now)

  // Switching to kids can leave a plan that doesn't suit them, so move to one that does.
  const choices = plansFor(trip.department)
  const plan = choices.find((p) => p.id === trip.planId) ?? choices[0] ?? findPlan(trip.planId)

  const value: Trip = {
    plan,
    colour: colourFor(trip.department, plan.id),
    department: trip.department,
    now,
    leaveAt,
    timing: getTiming(now, leaveAt),
    update: (changes) => setTrip((current) => ({ ...current, ...changes })),
  }
  return <TripContext value={value}>{children}</TripContext>
}

export function useTrip() {
  const trip = useContext(TripContext)
  if (!trip) throw new Error('useTrip must be used inside TripProvider')
  return trip
}

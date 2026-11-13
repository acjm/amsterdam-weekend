import routesJson from '../data/routes.generated.json'
import { place } from '../data/places'
import { haversineKm } from './geo'
import type { BudgetCategory, Confidence, Day, Mode, Place, Stop, TierPlan } from '../data/types'

interface Route {
  km: number
  min: number
  coords: [number, number][]
}
const routes = routesJson as unknown as Record<string, Route>

/** GVB pay-as-you-go with a contactless bank card (OVpay), 2026: per person. */
export const OVPAY = { base: 1.16, perKm: 0.217 }
/** Dutch legal maximum taxi fare 2026 (car, up to 4 people). */
export const TAXI = { start: 4.31, perKm: 3.17, perMin: 0.52 }

export interface ResolvedLeg {
  mode: Mode
  how?: string
  km: number
  minutes: number
  /** Map geometry (lat, lng). Empty when the stop is in the same place. */
  coords: [number, number][]
  /** True when the walking/driving route itself was computed (not an estimate). */
  routed: boolean
  cost: number
  costNote?: string
}

export interface ResolvedStop extends Stop {
  placeData: Place
  from?: Place
  legResolved?: ResolvedLeg
  dayId: Day['id']
  index: number
}

function routeFor(a: string, b: string, profile: 'foot' | 'car'): Route {
  const r = routes[`${a}>${b}>${profile}`]
  if (r) return r
  // Not pre-routed (new stop): straight line × 1.3 for streets, 4.8 km/h on foot. Marked as not routed.
  const A = place(a), B = place(b)
  const km = haversineKm(A, B) * 1.3
  return { km, min: profile === 'car' ? km * 3 : (km / 4.8) * 60, coords: [[A.lat, A.lng], [B.lat, B.lng]] }
}

function resolveLeg(fromId: string, stop: Stop): ResolvedLeg | undefined {
  if (fromId === stop.place) return undefined
  const mode = stop.leg?.mode ?? 'walk'
  const foot = routeFor(fromId, stop.place, 'foot')
  if (mode === 'walk') {
    return { mode, how: stop.leg?.how, km: foot?.km ?? 0, minutes: foot?.min ?? 0, coords: foot?.coords ?? [], routed: !!foot, cost: 0 }
  }
  if (mode === 'taxi') {
    const car = routeFor(fromId, stop.place, 'car') ?? foot
    // OSRM drive times assume empty streets; double them (min. +4 min) for the old centre.
    const minutes = Math.max(car.min * 2, car.min + 4)
    const cost = TAXI.start + TAXI.perKm * car.km + TAXI.perMin * minutes
    return { mode, how: stop.leg?.how, km: car.km, minutes, coords: car.coords, routed: true, cost: Math.round(cost), costNote: `taxi ≈ €${Math.round(cost)} (2026 maximum: €4.31 + €3.17/km + €0.52/min)` }
  }
  if (mode === 'ferry') {
    return { mode, how: stop.leg?.how, km: foot?.km ?? 0, minutes: stop.leg?.minutes ?? foot?.min ?? 0, coords: foot?.coords ?? [], routed: false, cost: 0, costNote: 'IJ ferries are free' }
  }
  // tram / metro: OVpay fare from the route length, for two people
  const km = foot?.km ?? 0
  const cost = 2 * (OVPAY.base + OVPAY.perKm * km)
  return { mode, how: stop.leg?.how, km, minutes: stop.leg?.minutes ?? Math.round(km * 4 + 6), coords: foot?.coords ?? [], routed: false, cost: Math.round(cost * 100) / 100, costNote: `2 × (€1.16 + €0.217/km) contactless fare` }
}

export function resolveDay(day: Day): ResolvedStop[] {
  let prev = day.startFrom
  return day.stops.map((s, i) => {
    const placeData = place(s.place)
    const legResolved = prev ? resolveLeg(prev, s) : undefined
    const from = prev ? place(prev) : undefined
    prev = s.place
    return { ...s, placeData, from, legResolved, dayId: day.id, index: i }
  })
}

export function resolvePlan(plan: TierPlan) {
  return plan.days.map((d) => ({ day: d, stops: resolveDay(d) }))
}

export interface CostLine {
  category: BudgetCategory
  amount: number
  confidence: Confidence
  note?: string
  label: string
}

/** Every cost in a plan, including computed transport, excluding optional stops. */
export function costLines(plan: TierPlan): CostLine[] {
  const lines: CostLine[] = []
  for (const { stops } of resolvePlan(plan)) {
    for (const s of stops) {
      if (s.optional) continue
      for (const c of s.costs) lines.push({ ...c, label: s.title ?? s.placeData.name })
      if (s.legResolved && s.legResolved.cost > 0)
        lines.push({ category: 'transport', amount: s.legResolved.cost, confidence: 'estimate', note: s.legResolved.costNote, label: `${s.legResolved.mode === 'taxi' ? 'Taxi' : 'Tram'} to ${s.placeData.name}` })
    }
  }
  return lines
}

export function walkingKm(plan: TierPlan, dayId?: Day['id']) {
  let km = 0
  for (const { day, stops } of resolvePlan(plan)) {
    if (dayId && day.id !== dayId) continue
    for (const s of stops) if (s.legResolved?.mode === 'walk') km += s.legResolved.km
  }
  return km
}

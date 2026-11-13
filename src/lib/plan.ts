import { plans } from '../data/itinerary.ts'
import { addOns } from '../data/culture.ts'
import type { AddOn, Interest, Stop, Tier, TierPlan } from '../data/types.ts'

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

/** History first (it's the traveller's passion), then art, music, comedy. Used to settle clashes. */
export const INTEREST_ORDER: Interest[] = ['history', 'art', 'music', 'comedy']

export interface Selection {
  accepted: AddOn[]
  /** Events left out because they clash with a higher-priority pick: [event, the one it clashed with]. */
  clashes: [AddOn, AddOn][]
}

/** Picks the add-ons for the chosen interests, dropping any that overlap an event already chosen. */
export function selectAddOns(tier: Tier, interests: Interest[]): Selection {
  const chosen = INTEREST_ORDER.filter((i) => interests.includes(i))
  const pool = addOns[tier]
  const accepted: AddOn[] = []
  const clashes: [AddOn, AddOn][] = []
  for (const interest of chosen) {
    for (const a of pool.filter((x) => x.interest === interest && !x.parent)) {
      const clash = accepted.find(
        (b) =>
          !b.parent &&
          b.day === a.day &&
          (Math.abs(toMin(b.time) - toMin(a.time)) < 90 || (b.replaces ?? []).some((r) => (a.replaces ?? []).includes(r))),
      )
      if (clash) {
        clashes.push([a, clash])
        continue
      }
      accepted.push(a, ...pool.filter((q) => q.parent === a.id))
    }
  }
  return { accepted, clashes }
}

/** The plan for a tier, with the chosen interests' events merged in by time. */
export function getPlan(tier: Tier, interests: Interest[]): TierPlan {
  const base = plans[tier]
  if (!interests.length) return base
  const { accepted } = selectAddOns(tier, interests)
  const replaced = new Set(accepted.flatMap((a) => a.replaces ?? []))
  return {
    ...base,
    days: base.days.map((d) => {
      const add: Stop[] = accepted.filter((a) => a.day === d.id).map((a) => ({ ...a, addon: !a.quiet }))
      const stops = [...d.stops.filter((s) => !replaced.has(s.id)), ...add].sort((x, y) => toMin(x.time) - toMin(y.time))
      return { ...d, stops }
    }),
  }
}

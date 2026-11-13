import { getPlan } from './plan'
import type { BudgetCategory, Interest, Tier } from '../data/types'
import { costLines, type CostLine } from './legs'

export const CATEGORIES: { id: BudgetCategory; label: string; hint: string }[] = [
  { id: 'breakfast', label: 'Breakfasts & brunch', hint: '3 mornings' },
  { id: 'lunch', label: 'Lunches', hint: '' },
  { id: 'dinner', label: 'Dinners', hint: 'Friday' },
  { id: 'birthday', label: 'Birthday dinner', hint: 'cap €70' },
  { id: 'treats', label: 'Coffee, drinks & small treats', hint: 'incl. flowers' },
  { id: 'culture', label: 'Museums, concerts & views', hint: '' },
  { id: 'cruise', label: 'Canal cruise', hint: 'Light Festival' },
  { id: 'transport', label: 'Local transport', hint: 'tram, ferry, taxi' },
]

export interface CategoryTotal {
  id: BudgetCategory
  label: string
  hint: string
  published: number
  estimate: number
  total: number
  lines: CostLine[]
}

export function budgetFor(tier: Tier, interests: Interest[] = []) {
  const lines = costLines(getPlan(tier, interests))
  const cats: CategoryTotal[] = CATEGORIES.map((c) => {
    const ls = lines.filter((l) => l.category === c.id)
    const published = ls.filter((l) => l.confidence === 'published').reduce((s, l) => s + l.amount, 0)
    const estimate = ls.filter((l) => l.confidence === 'estimate').reduce((s, l) => s + l.amount, 0)
    return { ...c, published, estimate, total: published + estimate, lines: ls }
  })
  const total = cats.reduce((s, c) => s + c.total, 0)
  const published = cats.reduce((s, c) => s + c.published, 0)
  return { cats, total, published, estimate: total - published }
}

const cache = new Map<string, Record<Tier, number>>()
export function totalsFor(interests: Interest[]): Record<Tier, number> {
  const key = [...interests].sort().join(',')
  if (!cache.has(key))
    cache.set(key, {
      budget: Math.round(budgetFor('budget', interests).total),
      comfort: Math.round(budgetFor('comfort', interests).total),
      special: Math.round(budgetFor('special', interests).total),
    })
  return cache.get(key)!
}

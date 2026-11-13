import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { DayId, Interest, Tier } from '../data/types'

type Theme = 'day' | 'night'

interface TripState {
  tier: Tier
  setTier: (t: Tier) => void
  theme: Theme
  toggleTheme: () => void
  rainPlan: boolean
  setRainPlan: (v: boolean) => void
  day: DayId
  setDay: (d: DayId) => void
  interests: Interest[]
  toggleInterest: (i: Interest) => void
}

const TripContext = createContext<TripState | null>(null)

function read<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    if (v && (allowed as readonly string[]).includes(v)) return v as T
  } catch {
    /* storage unavailable (private mode, previews): use the default */
  }
  return fallback
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* ignore */
  }
}

function initialTier(): Tier {
  const fromHash = new URLSearchParams(location.hash.split('?')[1] ?? '').get('tier')
  if (fromHash === 'budget' || fromHash === 'comfort' || fromHash === 'special') return fromHash
  return read('aw-tier', ['budget', 'comfort', 'special'] as const, 'comfort')
}

function initialTheme(): Theme {
  const stored = read<Theme | ''>('aw-theme', ['day', 'night'] as const, '')
  return stored || 'day'
}

export function TripProvider({ children }: { children: ReactNode }) {
  const [tier, setTierState] = useState<Tier>(initialTier)
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [rainPlan, setRainPlan] = useState(false)
  const [day, setDay] = useState<DayId>('fri')
  const [interests, setInterests] = useState<Interest[]>(() => {
    try {
      const v = JSON.parse(localStorage.getItem('aw-interests') ?? '[]')
      return Array.isArray(v) ? v.filter((x) => ['history', 'art', 'music', 'comedy'].includes(x)) : []
    } catch {
      return []
    }
  })
  const toggleInterest = useCallback((i: Interest) => {
    setInterests((prev) => {
      const next = prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
      write('aw-interests', JSON.stringify(next))
      return next
    })
  }, [])

  const setTier = useCallback((t: Tier) => {
    setTierState(t)
    write('aw-tier', t)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'day' ? 'night' : 'day'
      write('aw-theme', next)
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const value = useMemo(
    () => ({ tier, setTier, theme, toggleTheme, rainPlan, setRainPlan, day, setDay, interests, toggleInterest }),
    [tier, setTier, theme, toggleTheme, rainPlan, day, interests, toggleInterest],
  )
  return <TripContext.Provider value={value}>{children}</TripContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTrip() {
  const ctx = useContext(TripContext)
  if (!ctx) throw new Error('useTrip must be used inside TripProvider')
  return ctx
}

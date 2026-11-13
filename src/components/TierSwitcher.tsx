import { useRef, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import { useTrip } from '../lib/state'
import { totalsFor } from '../lib/budget'
import { euro } from '../lib/format'
import type { Tier } from '../data/types'

const TIERS: { id: Tier; label: string; sub: string }[] = [
  { id: 'budget', label: 'Budget', sub: 'Affordable, memorable' },
  { id: 'comfort', label: 'Comfort', sub: 'Best value' },
  { id: 'special', label: 'Special', sub: 'Worthwhile upgrades' },
]

/** Accessible radiogroup: arrow keys move between tiers, the active pill glides. */
export function TierSwitcher({ variant, idPrefix }: { variant: 'hero' | 'nav' | 'inline'; idPrefix: string }) {
  const { tier, setTier, interests } = useTrip()
  const totals = totalsFor(interests)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + TIERS.length) % TIERS.length
    setTier(TIERS[next].id)
    refs.current[next]?.focus()
  }

  const hero = variant === 'hero'
  const nav = variant === 'nav'

  return (
    <div
      role="radiogroup"
      aria-label="Experience level"
      className={`relative inline-flex rounded-full p-1 ${
        hero ? 'border border-white/25 bg-black/30 backdrop-blur-md' : 'border border-line bg-paper-2/80'
      }`}
    >
      {TIERS.map((t, i) => {
        const active = t.id === tier
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => setTier(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`relative rounded-full text-left transition-colors duration-300 ${
              nav ? 'px-3 py-1.5 text-[0.8rem]' : hero ? 'px-4 py-2.5 sm:px-6 sm:py-3' : 'px-4 py-2 text-sm'
            } ${active ? (hero ? 'text-[#1b2520]' : 'text-pill-ink') : hero ? 'text-white/85 hover:text-white' : 'text-ink-2 hover:text-ink'}`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-pill`}
                className={`absolute inset-0 rounded-full ${hero ? 'bg-[#f4eee3] shadow-lg' : 'bg-pill'}`}
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative block font-semibold tracking-wide">{t.label}</span>
            {hero && (
              <span className={`relative hidden text-[0.72rem] sm:block ${active ? 'text-[#435049]' : 'text-white/65'}`}>
                {t.sub} · {euro(totals[t.id])}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

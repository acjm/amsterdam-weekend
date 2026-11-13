import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Laugh, Music, Palette, Shield, type LucideIcon } from 'lucide-react'
import type { Interest } from '../data/types'
import { useTrip } from '../lib/state'
import { budgetFor } from '../lib/budget'
import { INTEREST_ORDER, selectAddOns } from '../lib/plan'
import { euro } from '../lib/format'
import { place } from '../data/places'

export const INTERESTS: Record<Interest, { label: string; line: string; icon: LucideIcon }> = {
  history: { label: 'War & history', line: 'Resistance, WWII, the city’s maritime past', icon: Shield },
  art: { label: 'Art & photography', line: 'Blockbuster shows and photo museums', icon: Palette },
  music: { label: 'Music', line: 'Concerts, candlelight quartets, late jazz', icon: Music },
  comedy: { label: 'Comedy', line: 'English stand-up and improv', icon: Laugh },
}

const DAY: Record<string, string> = { fri: 'Fri', sat: 'Sat', sun: 'Sun' }

function extraFor(tier: Parameters<typeof budgetFor>[0], interests: Interest[]) {
  return budgetFor(tier, interests).total - budgetFor(tier, []).total
}

/** "+€48", or "no extra cost" when swaps cancel out. */
function delta(n: number) {
  if (Math.abs(n) < 5) return 'no extra cost'
  return n > 0 ? `+${euro(n)}` : `−${euro(-n)}`
}

/** "Make it yours": pick interests, and the weekend gains matching events, without clashes. */
export function InterestPicker({ variant = 'card' }: { variant?: 'card' | 'compact' | 'hero' }) {
  const { tier, interests, toggleInterest } = useTrip()

  if (variant === 'hero') {
    return (
      <a href="#make-it-yours" className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-4 py-2 text-sm text-white backdrop-blur-md transition-colors hover:bg-black/45">
        <span className="flex -space-x-1">
          {INTEREST_ORDER.map((i) => {
            const Icon = INTERESTS[i].icon
            return <Icon key={i} className={`h-4 w-4 ${interests.includes(i) ? 'text-[#e9d3a0]' : 'text-white/45'}`} aria-hidden />
          })}
        </span>
        {interests.length ? `Tailored: ${interests.map((i) => INTERESTS[i].label.split(' ')[0]).join(', ')}` : 'Make it yours: history, art, music, comedy'}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </a>
    )
  }

  if (variant === 'compact') {
    return (
      <div role="group" aria-label="Interests" className="flex items-center gap-1 rounded-full border border-line bg-card p-0.5">
        {INTEREST_ORDER.map((i) => {
          const { icon: Icon, label } = INTERESTS[i]
          const on = interests.includes(i)
          return (
            <button key={i} onClick={() => toggleInterest(i)} aria-pressed={on} title={label} aria-label={label} className={`grid h-8 w-8 place-items-center rounded-full transition-colors ${on ? 'bg-pill text-pill-ink' : 'text-muted hover:text-ink'}`}>
              <Icon className="h-4 w-4" aria-hidden />
            </button>
          )
        })}
      </div>
    )
  }

  const { accepted, clashes } = selectAddOns(tier, interests)
  const events = accepted.filter((a) => !a.parent)
  const extra = extraFor(tier, interests)

  return (
    <div id="make-it-yours" className="scroll-mt-24 rounded-[22px] border border-line bg-card p-5 sm:p-6">
      <p className="eyebrow mb-1.5 text-gold">Make it yours</p>
      <p className="font-display text-2xl leading-tight font-medium text-ink">What do you two love?</p>
      <p className="mt-1 text-sm text-ink-2">Pick any. Matching events that are really on that weekend slot into your days, priced for your plan.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {INTEREST_ORDER.map((i) => {
          const { icon: Icon, label, line } = INTERESTS[i]
          const on = interests.includes(i)
          const solo = selectAddOns(tier, [i]).accepted.filter((a) => !a.parent).length
          return (
            <button key={i} onClick={() => toggleInterest(i)} aria-pressed={on} className={`rounded-2xl border p-3 text-left transition-all ${on ? 'border-gold bg-gold/10' : 'border-line hover:border-line-strong'}`}>
              <span className="flex items-center justify-between">
                <Icon className={`h-4 w-4 ${on ? 'text-gold' : 'text-muted'}`} aria-hidden />
                <span className={`grid h-4 w-4 place-items-center rounded-full border text-[0.6rem] ${on ? 'border-gold bg-gold text-white' : 'border-line-strong'}`}>{on ? '✓' : ''}</span>
              </span>
              <span className="mt-2 block text-sm font-semibold text-ink">{label}</span>
              <span className="block text-[0.75rem] leading-snug text-muted">{line}</span>
              <span className="lining mt-1 block text-[0.72rem] font-semibold text-gold">
                {solo} {solo === 1 ? 'event' : 'events'} · {delta(extraFor(tier, [i]))}
              </span>
            </button>
          )
        })}
      </div>
      <AnimatePresence initial={false}>
        {interests.length > 0 && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <ul className="mt-4 space-y-2 border-t border-line pt-3 text-sm">
              {events.map((a) => {
                const Icon = INTERESTS[a.interest].icon
                return (
                  <li key={a.id} className="flex gap-3">
                    <span className="lining w-[4.5rem] shrink-0 font-semibold whitespace-nowrap text-ink">
                      {DAY[a.day]} {a.time}
                    </span>
                    <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    <span className="text-ink-2">{a.title}</span>
                  </li>
                )
              })}
            </ul>
            {clashes.length > 0 && (
              <p className="mt-3 text-[0.78rem] leading-snug text-muted">
                Left out to avoid a clash: {clashes.map(([a, b]) => `${a.title} (same time as ${place(b.place).name})`).join('; ')}.
              </p>
            )}
            <p className="lining mt-3 text-sm font-semibold text-ink">{delta(extra) === 'no extra cost' ? 'No extra cost: the events replace paid stops' : `${delta(extra)} for two on top of the plan`}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

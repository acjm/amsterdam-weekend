import { AnimatePresence, motion } from 'motion/react'
import { eveningDinners } from '../data/dinners'
import { place } from '../data/places'
import { plans } from '../data/itinerary'
import type { Tier } from '../data/types'
import { useTrip } from '../lib/state'
import { euro } from '../lib/format'
import { DinnerCard, billTotal } from './birthday/DinnerCard'
import { SectionHeader } from './ui/SectionHeader'

const TIERS: Tier[] = ['budget', 'comfort', 'special']
const RANGE: Record<Tier, string> = { budget: 'about €35–55 for two', comfort: 'about €80–120 for two', special: 'about €120–180 for two' }

/** What dinner looks like at each level, so the plans can be compared plate by plate. */
export function EveningDinners() {
  const { tier, setTier } = useTrip()
  const list = eveningDinners[tier]
  if (!list.length) return null
  return (
    <section id="dinners" className="bg-paper px-4 py-20 sm:px-8 md:py-28">
      <SectionHeader kicker="Dinner, by plan" title={<>What a {plans[tier].name.toLowerCase()} dinner <span className="text-gold italic">looks like</span></>}>
        Friday night and any other evening. The birthday dinner stays under €70 in every plan; these are the other nights, and they grow with the plan. Switch plans to compare.
      </SectionHeader>

      <div className="mx-auto mb-10 grid max-w-4xl gap-3 sm:grid-cols-3" role="group" aria-label="Compare Friday dinners">
        {TIERS.map((t) => {
          const pick = eveningDinners[t][0]
          const active = t === tier
          return (
            <button key={t} onClick={() => setTier(t)} aria-pressed={active} className={`rounded-[20px] border p-4 text-left transition-all ${active ? 'border-pill bg-pill text-pill-ink shadow-soft' : 'border-line bg-card text-ink hover:-translate-y-0.5'}`}>
              <span className="eyebrow block opacity-80">{plans[t].name} · Friday</span>
              <span className="font-display mt-1 block text-xl leading-tight">{pick ? place(pick.place).name : '—'}</span>
              <span className="lining mt-1 block text-sm opacity-80">{pick ? `${euro(billTotal(pick))} for two` : ''} · {RANGE[t]}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tier} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4 }} className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((d, i) => (
            <DinnerCard key={d.place} option={d} highlight={i === 0} index={i} pickLabel={`Friday dinner in your ${plans[tier].name} plan`} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

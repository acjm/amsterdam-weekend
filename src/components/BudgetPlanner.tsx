import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Info } from 'lucide-react'
import { budgetFor, totalsFor } from '../lib/budget'
import { useTrip } from '../lib/state'
import { euro } from '../lib/format'
import type { Tier } from '../data/types'
import { plans } from '../data/itinerary'
import { SectionHeader } from './ui/SectionHeader'
import { ConfidenceBadge } from './ui/Badge'
import { AnimatedNumber } from './ui/AnimatedNumber'

const TIERS: Tier[] = ['budget', 'comfort', 'special']
const HATCH = 'repeating-linear-gradient(135deg, var(--gold) 0 3px, color-mix(in oklab, var(--gold) 35%, transparent) 3px 7px)'

export function BudgetPlanner() {
  const { tier, setTier, interests } = useTrip()
  const totals = totalsFor(interests)
  const [buffer, setBuffer] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const b = budgetFor(tier, interests)
  const max = Math.max(...b.cats.map((c) => c.total))
  const maxTotal = Math.max(...Object.values(totals))
  const grand = b.total * (buffer ? 1.1 : 1)
  const pctPublished = Math.round((b.published / b.total) * 100)

  return (
    <section id="budget" className="bg-paper-2/60 px-4 py-20 sm:px-8 md:py-28">
      <SectionHeader kicker="What it costs" title={<>The weekend, <span className="text-gold italic">in euros</span></>}>
        Everything the two of you will spend in Amsterdam, from the first coffee to the last tram. Solid bars are prices read from official menus and ticket pages; hatched bars are our planning estimates. Your Airbnb and the trip from Paris aren’t included.
      </SectionHeader>

      <div className="mx-auto max-w-6xl">
        {/* Tier comparison */}
        <div className="mb-10 grid gap-3 sm:grid-cols-3" role="group" aria-label="Compare the three plans">
          {TIERS.map((t) => {
            const active = t === tier
            return (
              <button
                key={t}
                onClick={() => setTier(t)}
                aria-pressed={active}
                className={`rounded-[22px] border p-5 text-left transition-all ${active ? 'border-green bg-green text-green-ink shadow-soft' : 'border-line bg-card text-ink hover:-translate-y-0.5'}`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold">{plans[t].name}</span>
                  <span className={`text-[0.75rem] ${active ? 'text-green-ink/70' : 'text-muted'}`}>≈ {euro(totals[t] / 2)} pp</span>
                </div>
                <p className="font-display lining mt-1 text-4xl">{euro(totals[t])}</p>
                <div className={`mt-3 h-1.5 overflow-hidden rounded-full ${active ? 'bg-white/15' : 'bg-paper-2'}`}>
                  <motion.div className={`h-full rounded-full ${active ? 'bg-gold-soft' : 'bg-gold'}`} initial={{ width: 0 }} whileInView={{ width: `${(totals[t] / maxTotal) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
                </div>
              </button>
            )
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Category breakdown */}
          <div className="rounded-[26px] border border-line bg-card p-5 sm:p-7">
            <ul className="divide-y divide-line">
              {b.cats.map((c) => {
                const isOpen = open === c.id
                return (
                  <li key={c.id} className="py-3.5">
                    <button onClick={() => setOpen(isOpen ? null : c.id)} aria-expanded={isOpen} className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 text-left sm:grid-cols-[13rem_1fr_6rem]">
                      <span>
                        <span className="block font-semibold text-ink">{c.label}</span>
                        {c.hint && <span className="text-[0.75rem] text-muted">{c.hint}</span>}
                      </span>
                      <span className="lining order-last col-span-2 flex h-3 overflow-hidden rounded-full bg-paper-2 sm:order-none sm:col-span-1">
                        <motion.span className="h-full bg-fri" initial={false} animate={{ width: `${(c.published / max) * 100}%` }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
                        <motion.span className="h-full" style={{ backgroundImage: HATCH }} initial={false} animate={{ width: `${(c.estimate / max) * 100}%` }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
                      </span>
                      <span className="lining flex items-center justify-end gap-1.5 font-semibold text-ink">
                        {c.total === 0 ? <span className="font-normal text-muted">€0</span> : <AnimatedNumber value={c.total} format={(n) => euro(n)} />}
                        <ChevronDown className={`h-4 w-4 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          {c.lines.length === 0 && <li className="pt-3 text-sm text-muted">Nothing to pay in this plan.</li>}
                          {c.lines.map((l, i) => (
                            <li key={i} className="flex items-start justify-between gap-4 pt-3 text-sm">
                              <span className="min-w-0">
                                <span className="text-ink">{l.label}</span>
                                {l.note && <span className="block text-[0.78rem] leading-snug text-muted">{l.note}</span>}
                              </span>
                              <span className="flex shrink-0 items-center gap-2">
                                <ConfidenceBadge confidence={l.confidence} compact />
                                <span className="lining w-16 text-right font-semibold text-ink">{euro(l.amount, { cents: l.amount % 1 !== 0 })}</span>
                              </span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Totals */}
          <aside className="flex flex-col gap-4">
            <div className="rounded-[26px] bg-green p-7 text-green-ink shadow-soft">
              <p className="eyebrow text-gold-soft">{plans[tier].name} · total for two</p>
              <p className="font-display lining mt-2 text-6xl">
                <AnimatedNumber value={grand} format={(n) => euro(n)} />
              </p>
              <p className="mt-1 text-green-ink/75">≈ {euro(grand / 2)} per person</p>
              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-[#6fb3b8]" /> Published prices
                  </span>
                  <span className="lining font-semibold">{euro(b.published)}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm" style={{ backgroundImage: 'repeating-linear-gradient(135deg,#e3cf9f 0 2px,transparent 2px 4px)' }} /> Planning estimates
                  </span>
                  <span className="lining font-semibold">{euro(b.estimate)}</span>
                </div>
                <p className="text-[0.78rem] text-green-ink/65">{pctPublished}% of the total comes from a published price.</p>
              </div>
              <label className="mt-5 flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm">
                <span>Add a 10% cushion for surprises</span>
                <input type="checkbox" checked={buffer} onChange={(e) => setBuffer(e.target.checked)} className="h-4 w-4 accent-[#c9a45b]" />
              </label>
            </div>
            <div className="rounded-[22px] border border-line bg-card p-5 text-[0.82rem] leading-relaxed text-ink-2">
              <p className="mb-2 flex items-center gap-2 font-semibold text-ink">
                <Info className="h-4 w-4 text-gold" aria-hidden /> How to read this
              </p>
              <ul className="list-disc space-y-1.5 pl-4">
                <li>Not included: your Airbnb (and any city tax on it) and the trip from Paris.</li>
                <li>Estimates are used where a menu isn’t online or a price depends on what you order.</li>
                <li>Trams are priced at the 2026 contactless fare (€1.16 + €0.217/km each). Taxis use the 2026 legal maximum fare.</li>
                <li>Prices were checked on 11 November 2026 and may change.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

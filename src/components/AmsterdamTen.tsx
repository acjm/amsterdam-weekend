import { motion } from 'motion/react'
import { Check, Plus, Info } from 'lucide-react'
import { ten } from '../data/ten'
import { place } from '../data/places'
import { DAY_LABEL } from '../data/meta'
import { useTrip } from '../lib/state'
import { getPlan } from '../lib/plan'
import { addOns } from '../data/culture'
import { Photo } from './Photo'
import { SectionHeader } from './ui/SectionHeader'
import { INTERESTS } from './InterestPicker'

/** The essentials, and exactly where each one sits in your weekend. */
export function AmsterdamTen() {
  const { tier, interests, toggleInterest } = useTrip()
  const plan = getPlan(tier, interests)
  const where = (places: string[]) => {
    for (const d of plan.days) for (const s of d.stops) if (places.includes(s.place)) return `${DAY_LABEL[d.id]} ${s.time}`
    return null
  }
  // An event for this place exists in one of the plan's interests (not yet picked)
  const potential = (places: string[]) => addOns[tier].find((a) => !a.parent && places.includes(a.place) && !interests.includes(a.interest))
  const clashed = (places: string[]) => addOns[tier].some((a) => !a.parent && places.includes(a.place) && interests.includes(a.interest))
  const inPlan = ten.filter((t) => where(t.places)).length

  return (
    <section id="ten" className="bg-paper px-4 pb-20 sm:px-8 md:pb-28">
      <SectionHeader kicker="The Amsterdam Ten" title={<>The essentials, <span className="text-gold italic">and where they fit</span></>}>
        Ten things every good weekend list agrees on, re-ranked for winter and for the two of you. Your {plan.name} plan already includes {inPlan} of them; your interests can add more.
      </SectionHeader>
      <ol className="mx-auto grid max-w-6xl gap-x-10 gap-y-2 md:grid-cols-2">
        {ten.map((t, i) => {
          const at = where(t.places)
          const add = !at && potential(t.places)
          const p = place(t.photoPlace)
          return (
            <motion.li key={t.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.05 }} className="flex gap-4 border-b border-line py-4">
              <span className="font-display lining w-8 shrink-0 pt-0.5 text-3xl leading-none text-gold">{i + 1}</span>
              <Photo photo={p.photo} fallback={p.fallback} sizes="72px" className="h-[72px] w-[72px] shrink-0 rounded-xl" label={p.name} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                  <h3 className="font-display text-xl leading-tight font-medium text-ink">{t.title}</h3>
                  {at ? (
                    <span className="lining inline-flex shrink-0 items-center gap-1 rounded-full bg-pill px-2.5 py-0.5 text-[0.72rem] font-semibold text-pill-ink">
                      <Check className="h-3 w-3" aria-hidden /> {at}
                    </span>
                  ) : clashed(t.places) ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-[0.72rem] text-muted">
                      <Info className="h-3 w-3" aria-hidden /> Clashes with another pick
                    </span>
                  ) : add ? (
                    <button onClick={() => toggleInterest(add.interest)} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/50 px-2.5 py-0.5 text-[0.72rem] font-semibold text-gold hover:bg-gold/10">
                      <Plus className="h-3 w-3" aria-hidden /> Add with {INTERESTS[add.interest].label}
                    </button>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-[0.72rem] text-muted">
                      <Info className="h-3 w-3" aria-hidden /> Not in this plan
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[0.9rem] leading-snug text-ink-2">{t.why}</p>
                <p className="lining mt-1.5 text-[0.75rem] text-muted">
                  {t.time} · {t.cost}
                  {t.warning && <span className="text-brick"> · {t.warning}</span>}
                  {!at && !add && t.otherwise && <span> · {t.otherwise}</span>}
                </p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}

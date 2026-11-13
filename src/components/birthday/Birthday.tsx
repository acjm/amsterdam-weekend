import { motion } from 'motion/react'
import { Camera, Cake, Flower2, Languages, Phone, Cookie } from 'lucide-react'
import { brunches, dinners, notChosen, touches } from '../../data/birthday'
import { place } from '../../data/places'
import { P } from '../../data/photoLibrary'
import { useTrip } from '../../lib/state'
import { euro } from '../../lib/format'
import { Photo } from '../Photo'
import { DinnerCard, billTotal } from './DinnerCard'
import { SurpriseCard } from './SurpriseCard'
import { ConfidenceBadge } from '../ui/Badge'
import { plans } from '../../data/itinerary'

const CAP = 70
const TOUCH_ICONS = [Phone, Cake, Flower2, Camera, Languages, Cookie]

export function Birthday() {
  const { tier } = useTrip()
  const pick = dinners.find((d) => d.pickFor === tier)!
  const pickTotal = billTotal(pick)
  const pickPlace = place(pick.place)
  const ordered = [pick, ...dinners.filter((d) => d !== pick)]

  return (
    <section id="birthday" className="relative isolate overflow-hidden bg-green px-4 py-20 text-green-ink sm:px-8 md:py-28">
      <div className="absolute inset-0 -z-10 opacity-25">
        <Photo photo={P.oudezijdsDusk} sizes="100vw" className="h-full w-full" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-green via-green/95 to-green" />

      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4 text-gold-soft">Saturday 9 January · Her day</p>
          <h2 className="font-display text-[2.7rem] leading-[1.02] font-medium md:text-[4.2rem]">
            A birthday dinner <span className="text-[#e9d3a0] italic whitespace-nowrap">under €70</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-green-ink/80">
            For two people, drinks and a small tip included. Every bill below is built from the restaurant’s own current menu. Nothing luxurious: places with atmosphere, warmth and a story.
          </p>
        </header>

        {/* Cap meter for the selected tier */}
        <motion.div layout className="mx-auto mb-14 max-w-3xl rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm text-green-ink/75">
              In your <strong className="font-semibold text-green-ink">{plans[tier].name}</strong> plan: <span className="font-display text-xl text-green-ink italic">{pickPlace.name}</span>
            </p>
            <p className="lining text-sm text-green-ink/75">
              <span className="font-display text-3xl text-green-ink">{euro(pickTotal)}</span> of {euro(CAP)}
            </p>
          </div>
          <div className="relative mt-4 h-3 overflow-hidden rounded-full bg-white/10" role="meter" aria-valuemin={0} aria-valuemax={CAP} aria-valuenow={pickTotal} aria-label="Birthday dinner bill against the €70 cap">
            <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#b8914a] to-[#e9d3a0]" initial={false} animate={{ width: `${(pickTotal / CAP) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 22 }} />
          </div>
          <p className="mt-3 text-sm text-green-ink/70">
            {euro(CAP - pickTotal)} to spare: enough for a coffee each, or a bigger tip if they made the evening special.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {ordered.map((d, i) => (
            <DinnerCard key={d.place} option={d} highlight={d === pick} index={i} cap={CAP} />
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 p-5 text-sm text-green-ink/75">
          <p className="eyebrow mb-2 text-gold-soft">Checked and left out</p>
          <ul className="space-y-1.5">
            {notChosen.map((n) => (
              <li key={n.name}>
                <strong className="font-semibold text-green-ink">{n.name}:</strong> {n.reason}
              </li>
            ))}
          </ul>
        </div>

        {/* Sunday brunch */}
        <div className="mt-24">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-3 text-gold-soft">Optional · Sunday 10 January</p>
              <h3 className="font-display text-4xl leading-tight font-medium md:text-5xl">
                A birthday brunch, <span className="italic text-[#e9d3a0]">one more slow morning</span>
              </h3>
            </div>
            <p className="max-w-sm text-sm text-green-ink/70">Your train is at 15:00, so brunch is the last proper meal. Each plan already includes one; here are the alternatives.</p>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {brunches.map((b) => {
              const p = place(b.place)
              return (
                <article key={b.name} className="w-[78%] shrink-0 snap-start overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.04] sm:w-auto">
                  <Photo photo={p.photo} fallback={p.fallback} sizes="(min-width: 1024px) 33vw, 80vw" className="aspect-[16/10]" label={p.name} />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-2xl leading-tight font-medium">{b.name}</h4>
                      <span className="lining shrink-0 text-right text-sm">
                        <span className="font-semibold">≈ {euro(b.forTwo)}</span>
                        <span className="block text-[0.7rem] text-green-ink/60">for two</span>
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-green-ink/75">{b.note}</p>
                    <div className="mt-3 flex items-center justify-between gap-2 text-[0.75rem] text-green-ink/60">
                      <span>{b.booking}</span>
                      <ConfidenceBadge confidence={b.confidence} />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Thoughtful touches + card */}
        <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-3 text-gold-soft">Small things, done well</p>
            <h3 className="font-display text-4xl leading-tight font-medium md:text-5xl">Thoughtful details</h3>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {touches.map((t, i) => {
                const Icon = TOUCH_ICONS[i % TOUCH_ICONS.length]
                return (
                  <motion.li key={t.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <Icon className="mb-3 h-5 w-5 text-[#e9d3a0]" aria-hidden />
                    <p className="font-semibold">{t.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-green-ink/75">{t.body}</p>
                  </motion.li>
                )
              })}
            </ul>
          </div>
          <SurpriseCard />
        </div>
      </div>
    </section>
  )
}

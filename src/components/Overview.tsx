import { AnimatePresence, motion } from 'motion/react'
import { Check, CloudRain, Minus, Sparkles, Sunrise, Sunset, Thermometer, TrainFront, Footprints } from 'lucide-react'
import { LIGHT, WEATHER, DAY_COLORS } from '../data/meta'
import { place } from '../data/places'
import type { DayId } from '../data/types'
import { useTrip } from '../lib/state'
import { totalsFor } from '../lib/budget'
import { getPlan } from '../lib/plan'
import { walkingKm } from '../lib/legs'
import { euro } from '../lib/format'
import { AnimatedNumber } from './ui/AnimatedNumber'
import { Photo } from './Photo'
import { InterestPicker } from './InterestPicker'

export function Overview() {
  const { tier, setDay, interests } = useTrip()
  const plan = getPlan(tier, interests)
  const totals = totalsFor(interests)
  const km = walkingKm(plan)

  const facts = [
    { icon: TrainFront, label: 'Arrive · leave', value: 'Fri 09:00 · Sun 15:00' },
    { icon: Sunrise, label: 'Sunrise', value: `${LIGHT.fri.sunrise}` },
    { icon: Sunset, label: 'Sunset', value: `${LIGHT.fri.sunset}–${LIGHT.sun.sunset}` },
    { icon: Thermometer, label: 'Typical January', value: `${Math.round(WEATHER.high)}° / ${Math.round(WEATHER.low)}°` },
    { icon: CloudRain, label: 'Rain', value: `≈${Math.round(WEATHER.rainDays)} wet days a month` },
    { icon: Sparkles, label: 'Light Festival', value: 'Nightly 16:30–23:00' },
  ]

  const goToDay = (d: DayId) => {
    setDay(d)
    document.getElementById('weekend')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="overview" className="relative overflow-hidden bg-paper px-4 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-5 text-gold">The plan, in one breath</p>
          <AnimatePresence mode="wait">
            <motion.div key={tier} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <h2 className="font-display text-[2.5rem] leading-[1.02] font-medium text-ink md:text-[3.6rem]">
                {plan.name}: <span className="text-gold italic">{plan.tagline.toLowerCase()}.</span>
              </h2>
              <p className="font-display mt-6 text-[1.45rem] leading-[1.45] text-ink-2 md:text-[1.7rem]">{plan.description}</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="eyebrow mb-3 text-ink-2">Where the money goes</p>
                  <ul className="space-y-2">
                    {plan.includes.map((t) => (
                      <li key={t} className="flex gap-2.5 text-[0.95rem] text-ink">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-fri" aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-3 text-ink-2">What it skips</p>
                  <ul className="space-y-2">
                    {plan.skips.map((t) => (
                      <li key={t} className="flex gap-2.5 text-[0.95rem] text-ink-2">
                        <Minus className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-[28px] bg-green p-7 text-green-ink shadow-soft sm:p-8">
            <p className="eyebrow text-gold-soft">Estimated total for two</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-display lining text-6xl font-medium sm:text-7xl">
                <AnimatedNumber value={totals[tier]} format={(n) => euro(n)} />
              </span>
              <span className="text-green-ink/70">≈ {euro(totals[tier] / 2)} each</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-green-ink/75">
              Everything you’ll spend in Amsterdam: every meal, the birthday dinner, tickets, drinks and local transport. Your Airbnb and the trip from Paris aren’t included.{' '}
              <a href="#budget" className="underline decoration-gold-soft/50 underline-offset-4 hover:text-green-ink">
                See the breakdown
              </a>
            </p>
            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-green-ink/80">
              <Footprints className="h-4 w-4 text-gold-soft" aria-hidden />
              About <span className="lining font-semibold text-green-ink">{km.toFixed(0)} km</span> on foot over three days, at a slow pace.
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-line bg-card p-4">
                <f.icon className="mb-2 h-4 w-4 text-gold" aria-hidden />
                <dt className="text-[0.72rem] font-semibold tracking-wide text-muted uppercase">{f.label}</dt>
                <dd className="lining mt-0.5 text-[0.95rem] font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
          <InterestPicker />
        </div>
      </div>

      {/* Three day previews */}
      <div className="mx-auto mt-16 grid max-w-7xl gap-4 md:grid-cols-3">
        {plan.days.map((d, i) => {
          // The day's signature moment: the birthday dinner, else the evening lights, else brunch or culture
          const hero =
            d.stops.find((s) => s.costs.some((c) => c.category === 'birthday')) ??
            d.stops.find((s) => s.kind === 'night') ??
            d.stops.find((s) => s.kind === 'birthday' || s.kind === 'culture') ??
            d.stops[1]
          const p = place(hero.place)
          return (
            <motion.button
              key={`${tier}-${d.id}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              onClick={() => goToDay(d.id)}
              className="group relative h-72 overflow-hidden rounded-[24px] text-left text-white shadow-soft"
            >
              <Photo photo={p.photo} fallback={p.fallback} sizes="(min-width: 768px) 33vw, 100vw" className="absolute inset-0" imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-105" label={p.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="eyebrow mb-2 flex items-center gap-2 text-white/80">
                  <span className="h-2 w-2 rounded-full" style={{ background: DAY_COLORS[d.id] }} />
                  {d.weekday}
                </p>
                <h3 className="font-display text-3xl leading-tight font-medium">{d.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-white/80">{d.subtitle}</p>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}

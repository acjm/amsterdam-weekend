import { useRef, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CloudRain, Footprints, MapPin, Sunset, Wallet } from 'lucide-react'
import { Switch } from '../ui/Switch'
import { InterestPicker } from '../InterestPicker'
import { getPlan } from '../../lib/plan'
import { DAY_COLORS, LIGHT } from '../../data/meta'
import type { DayId } from '../../data/types'
import { useTrip } from '../../lib/state'
import { resolvePlan } from '../../lib/legs'
import { euro } from '../../lib/format'
import { SectionHeader } from '../ui/SectionHeader'
import { StopCard } from './StopCard'
import { LegConnector } from './LegConnector'

const DAYS: { id: DayId; short: string; date: string }[] = [
  { id: 'fri', short: 'Fri', date: '8 Jan' },
  { id: 'sat', short: 'Sat', date: '9 Jan' },
  { id: 'sun', short: 'Sun', date: '10 Jan' },
]

export function Itinerary() {
  const { tier, day, setDay, rainPlan, setRainPlan, interests } = useTrip()
  const plan = getPlan(tier, interests)
  const resolved = resolvePlan(plan)
  const current = resolved.find((r) => r.day.id === day)!
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const spend = current.stops.reduce(
    (sum, s) => sum + s.costs.reduce((a, c) => a + c.amount, 0) + (s.legResolved?.cost ?? 0),
    0,
  )
  const walked = current.stops.reduce((sum, s) => sum + (s.legResolved?.mode === 'walk' ? s.legResolved.km : 0), 0)

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + DAYS.length) % DAYS.length
    setDay(DAYS[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <section id="weekend" className="relative bg-paper-2/60 px-4 py-20 sm:px-8 md:py-28">
      <SectionHeader kicker="The weekend, hour by hour" title={<>Three days, <span className="text-gold italic">walked slowly</span></>}>
        A geographically sensible route for winter: indoor warmth every hour or two, the canals at their best light, and nothing booked so tightly you can’t stop for a second coffee.
      </SectionHeader>

      {/* Sticky day tabs */}
      <div className="sticky top-16 z-30 -mx-4 mb-10 border-y border-line bg-paper/90 px-4 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div role="tablist" aria-label="Day" className="flex gap-1.5">
            {DAYS.map((d, i) => {
              const active = d.id === day
              return (
                <button
                  key={d.id}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  role="tab"
                  id={`tab-${d.id}`}
                  aria-selected={active}
                  aria-controls="day-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setDay(d.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors sm:px-4 ${active ? 'text-pill-ink' : 'text-ink-2 hover:text-ink'}`}
                >
                  {active && <motion.span layoutId="day-pill" className="absolute inset-0 rounded-full bg-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                  <span className="relative h-2 w-2 rounded-full" style={{ background: DAY_COLORS[d.id] }} aria-hidden />
                  <span className="relative">
                    {d.short} <span className={`hidden font-normal sm:inline ${active ? 'opacity-70' : 'text-muted'}`}>{d.date}</span>
                  </span>
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-sm text-ink-2 sm:flex">
              <span className="hidden lg:inline">Interests</span>
              <InterestPicker variant="compact" />
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-2 select-none">
              <CloudRain className="h-4 w-4 text-fri" aria-hidden />
              <span className="hidden md:inline">Rainy-day swaps</span>
              <Switch checked={rainPlan} onChange={setRainPlan} label="Rainy-day swaps" />
            </label>
          </div>
        </div>
      </div>

      <div id="day-panel" role="tabpanel" aria-labelledby={`tab-${day}`} className="mx-auto max-w-5xl">
        <AnimatePresence mode="wait">
          <motion.div key={`${tier}-${day}-${interests.join('')}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            {/* Day header */}
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow mb-2" style={{ color: DAY_COLORS[day] }}>
                  {current.day.weekday}
                </p>
                <h3 className="font-display text-5xl leading-none font-medium text-ink md:text-6xl">{current.day.title}</h3>
                <p className="mt-3 max-w-xl text-ink-2">{current.day.subtitle}</p>
              </div>
              <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold" aria-hidden />
                  <dt className="sr-only">Stops</dt>
                  <dd className="lining text-ink">{current.stops.length} stops</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Footprints className="h-4 w-4 text-gold" aria-hidden />
                  <dt className="sr-only">Walking</dt>
                  <dd className="lining text-ink">{walked.toFixed(1)} km walking</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-gold" aria-hidden />
                  <dt className="sr-only">Spend</dt>
                  <dd className="lining text-ink">{euro(spend)} for two</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Sunset className="h-4 w-4 text-gold" aria-hidden />
                  <dt className="sr-only">Sunset</dt>
                  <dd className="lining text-ink">sunset {LIGHT[day].sunset}</dd>
                </div>
              </dl>
            </div>

            <ol className="relative">
              {current.stops.map((s, i) => (
                <li key={s.id}>
                  {s.legResolved && s.from && <LegConnector leg={s.legResolved} from={s.from} to={s.placeData} day={day} />}
                  {!s.legResolved && i > 0 && <div className="h-6" aria-hidden />}
                  <StopCard stop={s} index={i} rainPlan={rainPlan} />
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

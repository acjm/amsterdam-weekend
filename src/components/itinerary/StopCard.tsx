import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, CalendarCheck, CloudRain, Gift, Info, Landmark, Navigation, Ticket, Languages } from 'lucide-react'
import type { ResolvedStop } from '../../lib/legs'
import type { AddOn } from '../../data/types'
import { DAM, directionsUrl, formatKm, haversineKm } from '../../lib/geo'
import { euro } from '../../lib/format'
import { DAY_COLORS } from '../../data/meta'
import { ConfidenceBadge } from '../ui/Badge'
import { Photo } from '../Photo'

const KIND_LABEL: Record<ResolvedStop['kind'], string> = {
  arrive: 'Arrival',
  stay: 'Home base',
  food: 'Food',
  coffee: 'Coffee & treats',
  culture: 'Culture',
  walk: 'Walk',
  night: 'Evening',
  birthday: 'Birthday',
  depart: 'Departure',
  event: 'Cultural add-on',
}

function costSummary(stop: ResolvedStop) {
  const items = stop.costs.filter((c) => c.category !== 'transport' || stop.costs.length === 1)
  if (items.length === 0) {
    if (stop.kind === 'stay') return { text: 'Your Airbnb' }
    if (stop.kind === 'arrive' || stop.kind === 'depart') return { text: '—' }
    return { text: 'Free' }
  }
  const total = items.reduce((s, c) => s + c.amount, 0)
  const confidence = items.every((c) => c.confidence === 'published') ? 'published' : 'estimate'
  const note = items.map((c) => c.note).filter(Boolean).join(' · ')
  return { text: euro(total, { cents: total % 1 !== 0 }), confidence, note } as const
}

export function StopCard({ stop, index, rainPlan }: { stop: ResolvedStop; index: number; rainPlan: boolean }) {
  const p = stop.placeData
  const fromCentre = haversineKm(DAM, p)
  const cost = costSummary(stop)
  const birthday = stop.kind === 'birthday'
  const event = (stop as Partial<AddOn>).event
  const extraTransport = stop.costs.find((c) => c.category === 'transport' && stop.costs.length > 1)

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index, 3) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative grid overflow-hidden rounded-[26px] border bg-card shadow-soft md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] ${
        birthday ? 'border-gold/50 ring-1 ring-gold/25' : stop.addon ? 'border-fri/50 ring-1 ring-fri/25' : 'border-line'
      }`}
    >
      <div className="relative">
        <Photo
          photo={p.photo}
          fallback={p.fallback}
          sizes="(min-width: 768px) 460px, 100vw"
          className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[300px]"
          imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          label={p.name}
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="font-display lining rounded-full bg-black/55 px-3.5 py-1.5 text-xl leading-none font-medium text-white backdrop-blur-md">{stop.time}</span>
          {stop.addon && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2e6a70] px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-white uppercase">
              <Ticket className="h-3 w-3" aria-hidden /> Culture
            </span>
          )}
          {birthday && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e9d3a0] px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-[#3a2c0d] uppercase">
              <Gift className="h-3 w-3" aria-hidden /> Her day
            </span>
          )}
        </div>
        <p className="absolute right-3 bottom-3 left-3 line-clamp-1 text-[0.66rem] text-white/80 drop-shadow md:line-clamp-2">{p.photo.alt}</p>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="flex flex-col p-6 sm:p-7">
        <p className="eyebrow mb-2 flex items-center gap-2" style={{ color: DAY_COLORS[stop.dayId] }}>
          {KIND_LABEL[stop.kind]}
          <span className="text-muted">·</span>
          <span className="text-muted normal-case tracking-normal font-medium">{p.area}</span>
        </p>
        <h4 className="font-display text-[1.9rem] leading-[1.08] font-medium text-ink">{stop.title ?? p.name}</h4>
        {stop.title && !stop.title.includes(p.name) && <p className="mt-1 text-sm text-muted">{p.name}</p>}
        <p className="mt-3.5 text-[0.98rem] leading-relaxed text-ink-2">{stop.why}</p>

        {event && (
          <div className="mt-4 rounded-xl border border-fri/25 px-3.5 py-3 text-[0.85rem] leading-snug" style={{ background: 'color-mix(in oklab, var(--day-fri) 7%, transparent)' }}>
            <p className="font-semibold text-ink">{event.what}</p>
            <p className="mt-0.5 text-ink-2">{event.when}</p>
            {event.language && (
              <p className="mt-1 flex items-center gap-1.5 text-ink-2">
                <Languages className="h-3.5 w-3.5 text-fri" aria-hidden /> {event.language}
              </p>
            )}
          </div>
        )}

        {stop.tip && (
          <p className="mt-4 flex gap-2 rounded-xl bg-paper-2/70 px-3.5 py-2.5 text-[0.85rem] leading-snug text-ink-2">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            <span>{stop.tip}</span>
          </p>
        )}

        <AnimatePresence initial={false}>
          {rainPlan && stop.planB && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <span className="mt-3 flex gap-2 rounded-xl border border-fri/30 px-3.5 py-2.5 text-[0.85rem] leading-snug text-ink" style={{ background: 'color-mix(in oklab, var(--day-fri) 9%, transparent)' }}>
                <CloudRain className="mt-0.5 h-4 w-4 shrink-0 text-fri" aria-hidden />
                <span>
                  <strong className="font-semibold">Rainy-day swap: </strong>
                  {stop.planB}
                </span>
              </span>
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-auto pt-5">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-sm">
            <div>
              <dt className="text-[0.7rem] font-semibold tracking-wide text-muted uppercase">For two</dt>
              <dd className="mt-0.5 flex flex-wrap items-center gap-2">
                <span className="lining text-base font-semibold text-ink">{cost.text}</span>
                {'confidence' in cost && cost.confidence && <ConfidenceBadge confidence={cost.confidence} compact />}
              </dd>
              {'note' in cost && cost.note && <dd className="mt-0.5 text-[0.75rem] leading-snug text-muted">{cost.note}</dd>}
              {extraTransport && <dd className="mt-0.5 text-[0.75rem] leading-snug text-muted">+ {extraTransport.note}</dd>}
            </div>
            <div>
              <dt className="text-[0.7rem] font-semibold tracking-wide text-muted uppercase">From Dam Square</dt>
              <dd className="lining mt-0.5 flex items-center gap-1.5 font-semibold text-ink">
                <Landmark className="h-3.5 w-3.5 text-muted" aria-hidden />
                {fromCentre < 0.15 ? 'In the centre' : `${formatKm(fromCentre)} as the crow flies`}
              </dd>
            </div>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={directionsUrl(stop.from, p, stop.legResolved?.mode ?? 'walk')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-pill px-4 py-2 text-[0.8rem] font-semibold text-pill-ink transition-transform hover:-translate-y-0.5"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden /> Directions
            </a>
            {event && (
              <a href={event.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-fri/40 px-4 py-2 text-[0.8rem] font-semibold text-fri transition-colors hover:bg-fri/10">
                <Ticket className="h-3.5 w-3.5" aria-hidden /> Tickets
              </a>
            )}
            {!event && p.booking && (
              <a href={p.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 text-[0.8rem] font-semibold text-gold transition-colors hover:bg-gold/10">
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden /> Book
              </a>
            )}
            {p.website && (
              <a href={p.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-[0.8rem] font-semibold text-ink transition-colors hover:bg-paper-2">
                Official site <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

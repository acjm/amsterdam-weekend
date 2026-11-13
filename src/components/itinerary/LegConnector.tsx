import { CarTaxiFront, Footprints, Ship, TramFront, TrainFront, ArrowUpRight } from 'lucide-react'
import type { DayId, Mode, Place } from '../../data/types'
import type { ResolvedLeg } from '../../lib/legs'
import { directionsUrl, formatKm, formatMinutes } from '../../lib/geo'
import { DAY_COLORS } from '../../data/meta'
import { euro } from '../../lib/format'

export const MODE_META: Record<Mode, { icon: typeof Footprints; label: string }> = {
  walk: { icon: Footprints, label: 'Walk' },
  tram: { icon: TramFront, label: 'Tram' },
  metro: { icon: TrainFront, label: 'Metro' },
  ferry: { icon: Ship, label: 'Free ferry' },
  taxi: { icon: CarTaxiFront, label: 'Taxi' },
}

export function legSummary(leg: ResolvedLeg) {
  const parts = [MODE_META[leg.mode].label]
  if (leg.km > 0) parts.push(formatKm(leg.km))
  if (leg.minutes > 0) parts.push(`${leg.mode === 'walk' ? '' : '≈'}${formatMinutes(leg.minutes)}`)
  return parts.join(' · ')
}

export function LegConnector({ leg, from, to, day }: { leg: ResolvedLeg; from: Place; to: Place; day: DayId }) {
  const Icon = MODE_META[leg.mode].icon
  const color = DAY_COLORS[day]
  return (
    <div className="relative flex gap-4 py-3 pl-6 sm:pl-10">
      <div className="absolute top-0 bottom-0 left-[2.15rem] w-px sm:left-[3.15rem]" style={{ backgroundImage: `linear-gradient(${color} 50%, transparent 0)`, backgroundSize: '1px 8px', opacity: 0.6 }} aria-hidden />
      <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 bg-card" style={{ borderColor: color, color }}>
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-sm">
        <span className="lining font-semibold text-ink">{legSummary(leg)}</span>
        {leg.how && <span className="text-ink-2">{leg.how}</span>}
        {leg.cost > 0 && <span className="lining text-muted">· {euro(leg.cost, { cents: leg.cost % 1 !== 0 })} for two</span>}
        <a href={directionsUrl(from, to, leg.mode)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-[0.8rem] font-semibold text-gold hover:underline">
          Route <ArrowUpRight className="h-3 w-3" aria-hidden />
          <span className="sr-only">
            from {from.name} to {to.name} in Google Maps
          </span>
        </a>
      </div>
    </div>
  )
}

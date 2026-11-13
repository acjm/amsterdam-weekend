import { useEffect, useMemo, useRef, useState } from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet'
import L, { type LatLngBoundsExpression, type Marker as LMarker } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { ArrowUpRight, House, Landmark } from 'lucide-react'
import { getPlan } from '../../lib/plan'
import { DAY_LABEL } from '../../data/meta'
import type { DayId } from '../../data/types'
import { useTrip } from '../../lib/state'
import { resolvePlan, type ResolvedStop } from '../../lib/legs'
import { DAM, directionsUrl, placeUrl, formatKm, haversineKm } from '../../lib/geo'
import { place } from '../../data/places'
import { bestSrc, photoMeta } from '../../lib/photos'
import { SectionHeader } from '../ui/SectionHeader'
import { MODE_META, legSummary } from '../itinerary/LegConnector'

/* Leaflet needs real colours, not CSS variables, for SVG strokes. */
const HEX: Record<'day' | 'night', Record<DayId, string>> = {
  day: { fri: '#2e6a70', sat: '#a5443a', sun: '#9a7224' },
  night: { fri: '#6fb3b8', sat: '#e08b7c', sun: '#dcb35e' },
}

const DASH: Record<string, string | undefined> = { walk: undefined, tram: '2 9', metro: '2 9', ferry: '1 8', taxi: '10 8' }

type Filter = 'all' | DayId

interface Pin {
  key: string
  stop: ResolvedStop
  labels: string[]
  times: string[]
  hotel: boolean
}

function pinIcon(color: string, label: string, hotel: boolean) {
  const size = 30
  const html = hotel
    ? `<div style="width:${size}px;height:${size}px;border-radius:50%;background:#1f3b31;border:2.5px solid #e3cf9f;color:#e3cf9f;display:grid;place-items:center;font:700 13px Manrope,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35)">H</div>`
    : `<div style="width:${size}px;height:${size}px;border-radius:50% 50% 50% 6px;transform:rotate(-45deg);background:${color};border:2px solid #fff;box-shadow:0 4px 14px rgba(0,0,0,.3);display:grid;place-items:center"><span style="transform:rotate(45deg);color:#fff;font:700 12px Manrope,sans-serif">${label}</span></div>`
  return L.divIcon({ html, className: '', iconSize: [size, size], iconAnchor: hotel ? [size / 2, size / 2] : [size / 2, size], popupAnchor: [0, -size + 4] })
}

const damIcon = L.divIcon({
  html: `<div style="display:flex;align-items:center;gap:4px;font:600 11px Manrope,sans-serif;color:#1b2520;background:rgba(251,248,241,.92);padding:3px 8px;border-radius:99px;border:1px solid rgba(27,37,32,.2);white-space:nowrap">◆ Dam Square · centre</div>`,
  className: '',
  iconSize: [130, 22],
  iconAnchor: [10, 11],
})

function FitBounds({ bounds }: { bounds: LatLngBoundsExpression }) {
  const map = useMap()
  useEffect(() => {
    map.flyToBounds(bounds, { padding: [40, 40], duration: 0.8, maxZoom: 15 })
  }, [map, bounds])
  return null
}

function FlyTo({ target }: { target: { lat: number; lng: number; n: number } | null }) {
  const map = useMap()
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 15), { duration: 0.6 })
  }, [map, target])
  return null
}

export default function MapSection() {
  const { tier, theme, interests } = useTrip()
  const [filter, setFilter] = useState<Filter>('all')
  const [focus, setFocus] = useState<{ lat: number; lng: number; n: number } | null>(null)
  const markers = useRef<Record<string, LMarker | null>>({})
  const plan = getPlan(tier, interests)
  const resolved = useMemo(() => resolvePlan(plan), [plan])
  const colors = HEX[theme]

  const days = resolved.filter((r) => filter === 'all' || r.day.id === filter)

  // One pin per place per day (home appears several times a day)
  const pins: Pin[] = []
  for (const { day, stops } of days) {
    const seen = new Map<string, Pin>()
    stops.forEach((s, i) => {
      const hotel = s.place === plan.hotel
      const existing = seen.get(s.place)
      if (existing) {
        existing.labels.push(String(i + 1))
        existing.times.push(s.time)
        return
      }
      const pin: Pin = { key: `${day.id}-${s.place}`, stop: s, labels: [String(i + 1)], times: [s.time], hotel }
      seen.set(s.place, pin)
      pins.push(pin)
    })
  }

  const bounds = useMemo<LatLngBoundsExpression>(() => {
    const pts: [number, number][] = []
    for (const { stops } of days) for (const s of stops) pts.push([s.placeData.lat, s.placeData.lng])
    return L.latLngBounds(pts).pad(0.05)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tier, filter, interests])

  // OpenStreetMap's own tiles, softened with a CSS filter per theme (see index.css)
  const tiles = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'

  const openPin = (s: ResolvedStop, n: number) => {
    setFocus({ lat: s.placeData.lat, lng: s.placeData.lng, n })
    const key = `${s.dayId}-${s.place}`
    setTimeout(() => markers.current[key]?.openPopup(), 650)
  }

  return (
    <section className="bg-paper px-4 py-20 sm:px-8 md:py-28">
      <SectionHeader kicker="The map" title={<>Every step, <span className="text-gold italic">on one map</span></>}>
        Walking lines follow real streets, routed on OpenStreetMap. Dashed lines are tram, ferry or taxi legs. Distances and walking times are computed, not guessed; transit times are estimates, so check live times with the Route links.
      </SectionHeader>

      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Show day" className="flex flex-wrap gap-1.5">
            {(['all', 'fri', 'sat', 'sun'] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${filter === f ? 'border-pill bg-pill text-pill-ink' : 'border-line bg-card text-ink-2 hover:text-ink'}`}
              >
                {f !== 'all' && <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[f] }} aria-hidden />}
                {f === 'all' ? 'Whole weekend' : DAY_LABEL[f]}
              </button>
            ))}
          </div>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.78rem] text-muted" aria-label="Legend">
            <li className="flex items-center gap-1.5">
              <svg width="26" height="6" aria-hidden><line x1="0" y1="3" x2="26" y2="3" stroke="currentColor" strokeWidth="3" /></svg> walk
            </li>
            <li className="flex items-center gap-1.5">
              <svg width="26" height="6" aria-hidden><line x1="0" y1="3" x2="26" y2="3" stroke="currentColor" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" /></svg> tram / ferry
            </li>
            <li className="flex items-center gap-1.5">
              <svg width="26" height="6" aria-hidden><line x1="0" y1="3" x2="26" y2="3" stroke="currentColor" strokeWidth="3" strokeDasharray="8 5" /></svg> taxi
            </li>
            <li className="flex items-center gap-1.5">
              <House className="h-3.5 w-3.5" aria-hidden /> your Airbnb (assumed area)
            </li>
          </ul>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className={`relative h-[62vh] min-h-[420px] overflow-hidden rounded-[26px] border border-line shadow-soft lg:h-[680px] ${theme === 'night' ? 'map-night' : 'map-day'}`}>
            <MapContainer center={[52.3702, 4.8902]} zoom={14} scrollWheelZoom={false} className="h-full w-full" attributionControl>
              <TileLayer url={tiles} maxZoom={19} attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · routes: OSRM / FOSSGIS' />
              <FitBounds bounds={bounds} />
              <FlyTo target={focus} />
              {days.flatMap(({ day, stops }) =>
                stops
                  .filter((s) => s.legResolved && s.legResolved.coords.length > 1)
                  .map((s) => (
                    <Polyline
                      key={`${tier}-${s.id}`}
                      positions={s.legResolved!.coords}
                      pathOptions={{ color: colors[day.id], weight: s.legResolved!.mode === 'walk' ? 4.5 : 3.5, opacity: 0.88, dashArray: DASH[s.legResolved!.mode], lineCap: 'round', lineJoin: 'round' }}
                    />
                  )),
              )}
              <Marker position={[DAM.lat, DAM.lng]} icon={damIcon} interactive={false} keyboard={false} />
              {pins.map((pin) => {
                const s = pin.stop
                const m = photoMeta(s.placeData.photo)
                return (
                  <Marker
                    key={`${tier}-${pin.key}`}
                    position={[s.placeData.lat, s.placeData.lng]}
                    icon={pinIcon(colors[s.dayId], pin.labels[0], pin.hotel)}
                    title={`${s.placeData.name}, ${DAY_LABEL[s.dayId]} ${pin.times.join(', ')}`}
                    ref={(r) => {
                      markers.current[pin.key] = r
                    }}
                    zIndexOffset={pin.hotel ? -100 : 0}
                  >
                    <Popup>
                      {m && <img src={bestSrc(m, 500)} alt={s.placeData.photo.alt} referrerPolicy="no-referrer" style={{ width: '100%', height: 120, objectFit: 'cover', display: 'block' }} />}
                      <div style={{ padding: '10px 14px 12px' }}>
                        <div style={{ font: '700 10px Manrope', letterSpacing: '.14em', textTransform: 'uppercase', color: colors[s.dayId] }}>
                          {DAY_LABEL[s.dayId]} · {pin.times.join(' & ')}
                        </div>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 21, lineHeight: 1.1, margin: '4px 0 2px', fontWeight: 600 }}>{s.placeData.name}</div>
                        <div style={{ fontSize: 12, opacity: 0.75 }}>{s.placeData.address}</div>
                        <div style={{ display: 'flex', gap: 10, marginTop: 8, fontSize: 12, fontWeight: 600 }}>
                          <a href={placeUrl(s.placeData)} target="_blank" rel="noreferrer">Google Maps ↗</a>
                          {s.from && (
                            <a href={directionsUrl(s.from, s.placeData, s.legResolved?.mode)} target="_blank" rel="noreferrer">
                              Directions ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                )
              })}
            </MapContainer>
          </div>

          {/* Leg list */}
          <div className="flex max-h-[680px] flex-col overflow-hidden rounded-[26px] border border-line bg-card">
            <div className="border-b border-line px-5 py-4">
              <p className="font-display text-2xl font-medium text-ink">{filter === 'all' ? 'The whole weekend' : DAY_LABEL[filter]}</p>
              <p className="text-sm text-muted">{plan.name} plan · tap a stop to find it on the map</p>
            </div>
            <ol className="flex-1 overflow-y-auto px-2 py-2">
              {days.map(({ day, stops }) => (
                <li key={day.id}>
                  {filter === 'all' && <p className="eyebrow px-3 pt-3 pb-1" style={{ color: colors[day.id] }}>{DAY_LABEL[day.id]}</p>}
                  <ol>
                    {stops.map((s, i) => {
                      const Icon = s.legResolved ? MODE_META[s.legResolved.mode].icon : Landmark
                      return (
                        <li key={s.id}>
                          <button onClick={() => openPin(s, i)} className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-paper-2">
                            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold text-white" style={{ background: s.place === plan.hotel ? '#1f3b31' : colors[day.id] }}>
                              {s.place === plan.hotel ? 'H' : i + 1}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="lining flex items-baseline gap-2 text-sm">
                                <span className="font-semibold text-ink">{s.time}</span>
                                <span className="truncate text-ink">{s.placeData.name}</span>
                              </span>
                              {s.legResolved ? (
                                <span className="lining mt-0.5 flex items-center gap-1.5 text-[0.78rem] text-muted">
                                  <Icon className="h-3.5 w-3.5" aria-hidden /> {legSummary(s.legResolved)}
                                </span>
                              ) : (
                                <span className="mt-0.5 block text-[0.78rem] text-muted">{i === 0 ? 'Start of the day' : 'Same place'}</span>
                              )}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ol>
                </li>
              ))}
            </ol>
            <div className="border-t border-line px-5 py-3 text-[0.75rem] text-muted">
              Routes start from an assumed Airbnb area ({place(plan.hotel).area.replace('Assumed base · ', '')}), {formatKm(haversineKm(DAM, place(plan.hotel)))} from Dam Square. If yours is elsewhere, the Route links still work.
              <a className="ml-1 inline-flex items-center gap-0.5 font-semibold text-gold" href={placeUrl(place(plan.hotel))} target="_blank" rel="noreferrer">
                Area on Google Maps <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import type { Mode, Place } from '../data/types'

/** Dam Square: the reference point for "distance from the centre". */
export const DAM = { lat: 52.37308, lng: 4.89245 }

export function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(s))
}

export function formatKm(km: number) {
  if (km < 0.95) return `${Math.max(50, Math.round((km * 1000) / 50) * 50)} m`
  return `${km.toFixed(1)} km`
}

export function formatMinutes(min: number) {
  if (min < 60) return `${Math.max(1, Math.round(min))} min`
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  return m ? `${h} h ${m} min` : `${h} h`
}

const travelMode: Record<Mode, string> = {
  walk: 'walking',
  tram: 'transit',
  metro: 'transit',
  ferry: 'transit',
  taxi: 'driving',
}

const q = (p: Place) => (p.useCoords ? `${p.lat},${p.lng}` : encodeURIComponent(`${p.name}, ${p.address}`))

export function directionsUrl(from: Place | undefined, to: Place, mode: Mode = 'walk') {
  const origin = from ? `&origin=${q(from)}` : ''
  return `https://www.google.com/maps/dir/?api=1${origin}&destination=${q(to)}&travelmode=${travelMode[mode]}`
}

export function placeUrl(p: Place) {
  return `https://www.google.com/maps/search/?api=1&query=${q(p)}`
}

// Computes every leg of every plan with OSRM on OpenStreetMap data (FOSSGIS servers):
// walking legs use the foot profile, taxi legs the car profile. Tram/ferry legs store the
// walking-route distance too (used for the fare estimate and as an honest "as the crow walks" figure).
import fs from 'node:fs'
import { plans } from '../src/data/itinerary.ts'
import { places } from '../src/data/places.ts'
import { getPlan } from '../src/lib/plan.ts'
import type { Interest, Tier } from '../src/data/types.ts'

const out: Record<string, { km: number; min: number; coords: [number, number][] }> =
  fs.existsSync('src/data/routes.generated.json') ? JSON.parse(fs.readFileSync('src/data/routes.generated.json', 'utf8')) : {}

const pairs = new Set<string>()
const ALL: Interest[] = ['history', 'art', 'music', 'comedy']
const subsets = Array.from({ length: 16 }, (_, m) => ALL.filter((_, i) => m & (1 << i)))
for (const tier of Object.keys(plans) as Tier[])
  for (const interests of subsets)
    for (const day of getPlan(tier, interests).days) {
      let prev = day.startFrom
      for (const s of day.stops) {
        if (prev && prev !== s.place) {
          const profile = s.leg?.mode === 'taxi' ? 'car' : 'foot'
          pairs.add(`${prev}>${s.place}>${profile}`)
          if (profile === 'car') pairs.add(`${prev}>${s.place}>foot`)
        }
        prev = s.place
      }
    }

for (const key of pairs) {
  if (out[key]) continue
  const [a, b, profile] = key.split('>')
  const A = places[a], B = places[b]
  const url = `https://routing.openstreetmap.de/routed-${profile}/route/v1/driving/${A.lng},${A.lat};${B.lng},${B.lat}?overview=full&geometries=geojson`
  const j = await (await fetch(url, { headers: { 'User-Agent': 'AmsterdamWeekendPlanner/1.0 (personal trip planner)' } })).json()
  const r = j.routes?.[0]
  if (!r) { console.log('NO ROUTE', key); continue }
  // keep every 2nd point (plenty for a city map), always keep the ends
  const c = r.geometry.coordinates as [number, number][]
  const coords = c.filter((_, i) => i % 2 === 0 || i === c.length - 1).map(([lng, lat]) => [+lat.toFixed(5), +lng.toFixed(5)] as [number, number])
  out[key] = { km: +(r.distance / 1000).toFixed(2), min: +(r.duration / 60).toFixed(1), coords }
  console.log(key, out[key].km, 'km', out[key].min, 'min')
  fs.writeFileSync('src/data/routes.generated.json', JSON.stringify(out))
  await new Promise((res) => setTimeout(res, 700))
}
console.log(Object.keys(out).length, 'legs')

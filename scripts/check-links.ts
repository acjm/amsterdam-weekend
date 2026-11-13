// Checks every external link in the data files responds.
import { places } from '../src/data/places.ts'
import { sources, checklist } from '../src/data/meta.ts'
import { dinners } from '../src/data/birthday.ts'
const urls = new Set<string>()
for (const p of Object.values(places)) { if (p.website) urls.add(p.website); if (p.booking) urls.add(p.booking) }
for (const s of sources) urls.add(s.url)
for (const c of checklist) if (c.link) urls.add(c.link)
for (const d of dinners) urls.add(d.source)
const results = await Promise.all([...urls].map(async (u) => {
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/130 Safari/537.36', Accept: 'text/html,application/pdf,*/*' }, signal: AbortSignal.timeout(20000) })
    return [r.status, u] as const
  } catch (e) { return [String((e as Error).name), u] as const }
}))
const bad = results.filter(([s]) => typeof s !== 'number' || s >= 400)
console.log(`${results.length} links, ${bad.length} not OK`)
for (const [s, u] of bad) console.log(s, u)

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Printer } from 'lucide-react'
import { sources, TRIP } from '../data/meta'
import { P } from '../data/photoLibrary'
import { photoMeta } from '../lib/photos'

export function Footer() {
  const [credits, setCredits] = useState(false)
  const photos = Object.values(P)
    .map((p) => ({ p, m: photoMeta(p) }))
    .filter((x) => x.m)

  return (
    <footer className="bg-green px-4 pt-20 pb-10 text-green-ink sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-display text-5xl leading-[1.05] font-medium md:text-6xl">
              Tot ziens, <span className="text-[#e9d3a0] italic">Amsterdam.</span>
            </p>
            <p className="mt-4 max-w-md text-green-ink/75">“See you soon.” Print the plan for your pocket, or keep this page open on your phone. Everything works offline once loaded, except the map.</p>
            <button onClick={() => window.print()} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e9d3a0] px-5 py-3 text-sm font-semibold text-[#2a230f] transition-transform hover:-translate-y-0.5">
              <Printer className="h-4 w-4" aria-hidden /> Print the itinerary
            </button>
          </div>
          <div>
            <p className="eyebrow mb-4 text-gold-soft">Sources · checked {TRIP.checked}</p>
            <ul className="columns-1 gap-6 space-y-1.5 text-[0.82rem] sm:columns-2">
              {sources.map((s) => (
                <li key={s.url} className="break-inside-avoid">
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-1 text-green-ink/80 hover:text-green-ink hover:underline">
                    {s.label} <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <button onClick={() => setCredits(!credits)} aria-expanded={credits} className="flex items-center gap-2 text-sm font-semibold text-green-ink/85">
            Photo credits ({photos.length} photographs from Wikimedia Commons) <ChevronDown className={`h-4 w-4 transition-transform ${credits ? 'rotate-180' : ''}`} aria-hidden />
          </button>
          {credits && (
            <ul className="mt-4 grid gap-x-8 gap-y-2 text-[0.75rem] text-green-ink/70 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map(({ p, m }) => (
                <li key={p.file}>
                  <a href={m!.page} target="_blank" rel="noreferrer" className="hover:text-green-ink hover:underline">
                    {p.alt}
                  </a>
                  <span className="block text-green-ink/50">
                    {m!.artist || 'Unknown author'} · {m!.license}
                    {m!.date ? ` · ${m!.date.slice(0, 4)}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-8 text-[0.75rem] text-green-ink/50">
            Map data and tiles © OpenStreetMap contributors, routing OSRM on FOSSGIS servers. Prices for two people in euros. Some menu items are planning estimates and are marked as such. Your Airbnb and the trip from Paris aren’t included. Made for a birthday.
          </p>
        </div>
      </div>
    </footer>
  )
}

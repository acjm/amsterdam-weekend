import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown, Clock, Navigation, Phone, Sparkles, TriangleAlert } from 'lucide-react'
import type { DinnerOption } from '../../data/birthday'
import { place } from '../../data/places'
import { plans } from '../../data/itinerary'
import { DAM, formatKm, haversineKm, placeUrl } from '../../lib/geo'
import { euro } from '../../lib/format'
import { Photo } from '../Photo'
import { ConfidenceBadge } from '../ui/Badge'

/** Makes Dutch phone numbers in a sentence tappable. */
function PhoneText({ text }: { text: string }) {
  const m = text.match(/0\d{2} \d{3} \d{4}/)
  if (!m) return <>{text}</>
  const [before, after] = text.split(m[0])
  return (
    <span>
      {before}
      <a href={`tel:+31${m[0].slice(1).replace(/ /g, '')}`} className="font-semibold underline underline-offset-2">
        {m[0]}
      </a>
      {after}
    </span>
  )
}

export const billTotal = (d: DinnerOption) => d.bill.reduce((s, b) => s + b.amount, 0)

export function DinnerCard({ option, highlight, index, cap, pickLabel }: { option: DinnerOption; highlight: boolean; index: number; cap?: number; /** Badge text when highlighted, e.g. "Friday dinner in your Comfort plan". */ pickLabel?: string }) {
  const [open, setOpen] = useState(highlight)
  const p = place(option.place)
  const total = billTotal(option)
  const id = `bill-${option.place}`

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 3) * 0.06, duration: 0.55 }}
      className={`relative flex flex-col overflow-hidden rounded-[26px] border bg-[#fbf8f1] text-[#1b2520] shadow-soft ${highlight ? 'border-[#c9a45b] ring-2 ring-[#c9a45b]/60' : 'border-white/10'}`}
    >
      <div className="relative">
        <Photo photo={p.photo} fallback={p.fallback} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="aspect-[16/10]" label={p.name} />
        {highlight && (
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#e9d3a0] px-3 py-1 text-[0.7rem] font-bold tracking-wide text-[#3a2c0d] uppercase shadow">
            <Sparkles className="h-3 w-3" aria-hidden /> {pickLabel ?? `In your ${plans[option.pickFor!].name} plan`}
          </span>
        )}
        {!highlight && option.pickFor && !pickLabel && (
          <span className="absolute top-4 left-4 rounded-full bg-black/55 px-3 py-1 text-[0.7rem] font-semibold text-white backdrop-blur">{plans[option.pickFor].name} plan’s pick</span>
        )}
        <div className="absolute right-4 bottom-4 rounded-2xl bg-[#1f3b31]/90 px-3.5 py-2 text-right text-[#f3ecdf] backdrop-blur">
          <span className="font-display lining block text-2xl leading-none">{euro(total)}</span>
          <span className="text-[0.65rem] tracking-wide uppercase opacity-75">for two · all in</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-[#8a6826] uppercase">{option.vibe}</p>
        <h3 className="font-display mt-1.5 text-[1.9rem] leading-tight font-medium">{p.name}</h3>
        <p className="mt-0.5 text-sm text-[#5f675f]">
          {p.area} · {formatKm(haversineKm(DAM, p))} from Dam Square
        </p>
        <p className="mt-3 text-[0.96rem] leading-relaxed text-[#435049]">{option.why}</p>

        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={id}
          className="mt-4 flex items-center justify-between rounded-xl bg-[#ebe2d1] px-4 py-2.5 text-sm font-semibold"
        >
          <span>
            The bill, line by line {cap !== undefined && <span className="font-normal text-[#5f675f]">· {euro(cap - total)} under the cap</span>}
          </span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <table className="mt-3 w-full text-sm">
                <caption className="sr-only">Estimated bill for two at {p.name}</caption>
                <tbody>
                  {option.bill.map((b) => (
                    <tr key={b.label} className="border-b border-dashed border-[#1b2520]/12">
                      <th scope="row" className="py-2 pr-2 text-left font-normal text-[#435049]">
                        {b.label}
                      </th>
                      <td className="py-2 pr-2 text-right">
                        <ConfidenceBadge confidence={b.confidence} compact onLight />
                      </td>
                      <td className="lining py-2 text-right font-semibold tabular-nums">{euro(b.amount, { cents: b.amount % 1 !== 0 })}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="pt-3 text-left font-semibold">
                      Total for two
                    </th>
                    <td />
                    <td className="font-display lining pt-3 text-right text-xl">{euro(total, { cents: total % 1 !== 0 })}</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {option.watchOut && (
          <p className="mt-4 flex gap-2 text-[0.82rem] leading-snug text-[#7a4a1f]">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {option.watchOut}
          </p>
        )}

        <div className="mt-auto space-y-1.5 pt-5 text-[0.82rem] text-[#435049]">
          <p className="flex gap-2">
            <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8a6826]" aria-hidden /> <PhoneText text={option.booking} />
          </p>
          <p className="flex gap-2">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8a6826]" aria-hidden /> {option.hours}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={p.booking ?? p.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#1f3b31] px-4 py-2 text-[0.8rem] font-semibold text-[#f3ecdf]">
            {p.booking ? 'Book a table' : 'Website'} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <a href={placeUrl(p)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[#1b2520]/15 px-4 py-2 text-[0.8rem] font-semibold">
            <Navigation className="h-3.5 w-3.5" aria-hidden /> Map
          </a>
          <a href={option.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full px-2 py-2 text-[0.75rem] text-[#5f675f] underline decoration-dotted underline-offset-4">
            Menu source
          </a>
        </div>
      </div>
    </motion.article>
  )
}

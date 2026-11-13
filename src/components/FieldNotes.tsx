import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Bike, CreditCard, Shirt, Snowflake, Sunrise, Sunset, Umbrella, Check } from 'lucide-react'
import { checklist, LIGHT, phrases, WEATHER, DAY_LABEL } from '../data/meta'
import type { DayId } from '../data/types'
import { useTrip } from '../lib/state'
import { P } from '../data/photoLibrary'
import { Photo } from './Photo'
import { SectionHeader } from './ui/SectionHeader'

const KEY = 'aw-checklist'

function useChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '{}')
    } catch {
      return {}
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(done))
    } catch {
      /* ignore */
    }
  }, [done])
  return [done, (id: string) => setDone((d) => ({ ...d, [id]: !d[id] }))] as const
}

const tips = [
  { icon: CreditCard, title: 'Pay by card, tap for trams', body: 'Almost everywhere is card-only. On trams and metros each of you taps in and out with your own contactless card or phone. No tickets are sold on board.' },
  { icon: Bike, title: 'Mind the red lanes', body: 'Red asphalt is for bicycles. Never stand or walk in it, and look both ways twice: bikes are silent and fast.' },
  { icon: Umbrella, title: 'Hood, not umbrella', body: 'Canal wind turns umbrellas inside out. A waterproof with a hood and shoes with grip on wet cobbles matter more.' },
  { icon: Shirt, title: 'Layers', body: 'Cafés are warm, streets are raw. A thin wool layer, a scarf and gloves, and a coat you can open indoors.' },
]

export function FieldNotes() {
  const { tier } = useTrip()
  const [done, toggle] = useChecklist()
  const items = checklist.filter((c) => c.tiers.includes(tier))
  const completed = items.filter((c) => done[c.id]).length

  return (
    <section id="notes" className="bg-paper px-4 py-20 sm:px-8 md:py-28">
      <SectionHeader kicker="Field notes" title={<>Before you go, <span className="text-gold italic">and while you’re there</span></>} />

      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        {/* Weather & light */}
        <div className="relative overflow-hidden rounded-[26px] text-white shadow-soft lg:row-span-2">
          <Photo photo={P.kloveniersWinter} sizes="(min-width: 1024px) 33vw, 100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" />
          <div className="relative flex h-full min-h-[520px] flex-col p-7">
            <p className="eyebrow text-white/80">January in Amsterdam</p>
            <p className="font-display lining mt-3 text-7xl leading-none">
              {Math.round(WEATHER.high)}°<span className="text-white/60"> / {Math.round(WEATHER.low)}°</span>
            </p>
            <p className="mt-2 text-sm text-white/80">Typical daytime high and night-time low. About {Math.round(WEATHER.rainDays)} days in January bring rain and about {WEATHER.frostDays} bring frost. Pack for both.</p>
            <ul className="mt-auto space-y-3 pt-8">
              {(['fri', 'sat', 'sun'] as DayId[]).map((d) => (
                <li key={d} className="flex items-center justify-between border-t border-white/15 pt-3 text-sm">
                  <span className="font-semibold">{DAY_LABEL[d]}</span>
                  <span className="lining flex items-center gap-4 text-white/85">
                    <span className="flex items-center gap-1.5">
                      <Sunrise className="h-4 w-4 text-[#e9d3a0]" aria-hidden /> {LIGHT[d].sunrise}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Sunset className="h-4 w-4 text-[#e9d3a0]" aria-hidden /> {LIGHT[d].sunset}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 text-[0.78rem] leading-snug text-white/70">
              <Snowflake className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              Best light for photographs: the 40 minutes after sunset, when the sky turns blue and the windows glow. That’s the photo at the top of this page.
            </p>
            <p className="mt-3 text-[0.68rem] text-white/50">{WEATHER.source} · {P.kloveniersWinter.alt}</p>
          </div>
        </div>

        {/* Practical tips */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {tips.map((t, i) => (
            <motion.div key={t.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-[22px] border border-line bg-card p-6">
              <t.icon className="mb-3 h-5 w-5 text-gold" aria-hidden />
              <p className="font-semibold text-ink">{t.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{t.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Checklist */}
        <div className="rounded-[26px] border border-line bg-card p-6 sm:p-7 lg:col-span-1">
          <div className="flex items-baseline justify-between">
            <p className="font-display text-3xl font-medium text-ink">To book & pack</p>
            <span className="lining text-sm text-muted">
              {completed}/{items.length}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted">For the {tier} plan. Ticks are saved in this browser.</p>
          <ul className="mt-5 space-y-1">
            {items.map((c) => (
              <li key={c.id}>
                <label className="group flex cursor-pointer gap-3 rounded-xl px-2 py-2 hover:bg-paper-2">
                  <input type="checkbox" checked={!!done[c.id]} onChange={() => toggle(c.id)} className="peer sr-only" />
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-gold-bright ${done[c.id] ? 'border-pill bg-pill text-pill-ink' : 'border-line-strong'}`}>
                    {done[c.id] && <Check className="h-3.5 w-3.5" aria-hidden />}
                  </span>
                  <span className="text-sm">
                    <span className="eyebrow block text-gold">{c.when}</span>
                    <span className={`${done[c.id] ? 'text-muted line-through' : 'text-ink'}`}>{c.task}</span>
                    {c.link && (
                      <a href={c.link} target="_blank" rel="noreferrer" className="ml-1 inline-flex items-center text-[0.8rem] font-semibold text-gold hover:underline">
                        Open <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </a>
                    )}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Phrases */}
        <div className="rounded-[26px] bg-green p-6 text-green-ink sm:p-7 lg:col-span-1">
          <p className="font-display text-3xl font-medium">Five words of Dutch</p>
          <p className="mt-1 text-sm text-green-ink/70">Everyone speaks English, and everyone smiles at the first one.</p>
          <dl className="mt-5 space-y-4">
            {phrases.map((p) => (
              <div key={p.nl} className="border-t border-white/10 pt-3">
                <dt className="font-display text-2xl italic" lang="nl">
                  {p.nl}
                </dt>
                <dd className="text-sm text-green-ink/75">
                  {p.en} · <span className="text-[#e9d3a0]">{p.say}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

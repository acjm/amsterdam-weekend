import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { plans } from '../data/itinerary'
import { TRIP } from '../data/meta'
import { useTrip } from '../lib/state'
import { useNow } from '../lib/useNow'
import { photoMeta, srcSet, bestSrc } from '../lib/photos'
import { TierSwitcher } from './TierSwitcher'
import { InterestPicker } from './InterestPicker'
import { ThemeToggle } from './Nav'

function Countdown() {
  const now = useNow()
  const ms = TRIP.arrive.getTime() - now.getTime()
  if (ms <= 0) {
    const during = now < TRIP.depart
    return <p className="text-sm text-white/80">{during ? 'You’re in Amsterdam. Enjoy every minute.' : 'Welcome home.'}</p>
  }
  const days = Math.floor(ms / 86_400_000)
  const hours = Math.floor((ms % 86_400_000) / 3_600_000)
  const mins = Math.floor((ms % 3_600_000) / 60_000)
  const cells = [
    { n: days, l: days === 1 ? 'day' : 'days' },
    { n: hours, l: 'hours' },
    { n: mins, l: 'min' },
  ]
  return (
    <div className="flex items-end gap-5" aria-label={`${days} days, ${hours} hours and ${mins} minutes until you arrive`}>
      {cells.map((c) => (
        <div key={c.l} className="text-center" aria-hidden>
          <div className="font-display lining text-4xl leading-none font-medium text-white sm:text-5xl">{String(c.n).padStart(2, '0')}</div>
          <div className="eyebrow mt-1.5 text-white/60">{c.l}</div>
        </div>
      ))}
      <p className="max-w-[10rem] pb-1 text-[0.8rem] leading-snug text-white/70">until you step off the train, Friday 09:00</p>
    </div>
  )
}

export function Hero() {
  const { tier } = useTrip()
  const plan = plans[tier]
  const m = photoMeta(plan.heroPhoto)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0d1512] text-white">
      {/* Photo layer: crossfades when the tier changes */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          {m && (
            <motion.img
              key={plan.heroPhoto.file}
              src={bestSrc(m, 1920)}
              srcSet={srcSet(m)}
              sizes="100vw"
              alt={plan.heroPhoto.alt}
              fetchPriority="high"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 1.1 }, scale: { duration: 14, ease: 'easeOut' } }}
              style={{ objectPosition: plan.heroPhoto.focus ?? 'center' }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
      </motion.div>

      {/* Top line */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-5 sm:px-8 sm:pt-7">
        <p className="eyebrow text-white/80">A weekend for two · Amsterdam</p>
        <ThemeToggle onDark />
      </div>

      <motion.div style={{ opacity: fade }} className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-10 sm:px-8 sm:pb-14">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="eyebrow mb-5 text-gold-soft">
          Friday 8 – Sunday 10 January 2027 · A birthday weekend
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-4xl text-[3.4rem] leading-[0.92] font-medium tracking-[-0.02em] text-balance sm:text-7xl lg:text-[7.5rem]"
        >
          Amsterdam,
          <br />
          <span className="text-[#e9d3a0] italic">in winter light.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 1 }} className="mt-6 max-w-xl text-[1.06rem] leading-relaxed text-white/85 sm:text-lg">
          Three slow days, one birthday, and a city that switches on its lights at half past four. No checklist: just canals, cafés, art and each other.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-sm text-white/75">Choose your weekend. Everything below changes with it.</p>
            <TierSwitcher variant="hero" idPrefix="hero" />
            <div>
              <InterestPicker variant="hero" />
            </div>
          </div>
          <Countdown />
        </motion.div>
      </motion.div>

      <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-4 pb-5 text-[0.7rem] text-white/55 sm:px-8">
        {m && (
          <p className="max-w-md leading-snug">
            {plan.heroPhoto.alt}. Photo:{' '}
            <a className="underline decoration-white/30 underline-offset-2 hover:text-white" href={m.page} target="_blank" rel="noreferrer">
              {m.artist || 'Wikimedia Commons'}, {m.license}
            </a>
          </p>
        )}
        <a href="#overview" className="flex shrink-0 items-center gap-2 text-white/75 hover:text-white">
          <span className="eyebrow">Begin</span>
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
            <ArrowDown className="h-4 w-4" aria-hidden />
          </motion.span>
        </a>
      </div>
    </section>
  )
}

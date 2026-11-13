import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Pencil, Printer, Check, MailOpen } from 'lucide-react'

const KEY = 'aw-card'
const DEFAULT = {
  to: 'My love',
  message:
    'Happy birthday. Here’s to slow mornings, canal light at half past four, apple pie with a candle in it, and many more weekends that feel like this one.',
  from: 'Ayman',
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...DEFAULT, ...JSON.parse(raw) } as typeof DEFAULT
  } catch {
    /* ignore */
  }
  return DEFAULT
}

/** A birthday card to write here and print, or show her on Saturday morning. */
export function SurpriseCard() {
  const [opened, setOpened] = useState(false)
  const [editing, setEditing] = useState(false)
  const [card, setCard] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(card))
    } catch {
      /* ignore */
    }
  }, [card])

  const [printing, setPrinting] = useState(false)
  useEffect(() => {
    if (!printing) return
    document.documentElement.dataset.print = 'card'
    const done = () => {
      delete document.documentElement.dataset.print
      setPrinting(false)
    }
    window.addEventListener('afterprint', done, { once: true })
    const id = requestAnimationFrame(() => window.print())
    return () => cancelAnimationFrame(id)
  }, [printing])
  const printCard = () => setPrinting(true)

  return (
    <div>
      <p className="eyebrow mb-3 text-gold-soft">For Saturday morning</p>
      <h3 className="font-display text-4xl leading-tight font-medium md:text-5xl">A card, written here</h3>
      <p className="mt-3 max-w-md text-sm text-green-ink/70">Write it now, open it on her birthday, or print it on good paper. It’s saved only in this browser.</p>

      {printing &&
        createPortal(
          <div className="print-card-sheet">
            <p className="pc-eyebrow">Amsterdam · 9 January 2027</p>
            <p className="pc-title">Gefeliciteerd</p>
            <p className="pc-body">{card.to},</p>
            <p className="pc-body pc-message">{card.message}</p>
            <p className="pc-sign">— {card.from}</p>
          </div>,
          document.body,
        )}
      <div className="relative mt-8 flex min-h-[420px] items-center justify-center" style={{ perspective: 1400 }}>
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="envelope"
              onClick={() => setOpened(true)}
              initial={{ opacity: 0, rotateX: 12 }}
              animate={{ opacity: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 40, rotateX: -20 }}
              whileHover={{ y: -4 }}
              className="group relative aspect-[1.55] w-full max-w-md rounded-[14px] bg-[#efe4cf] shadow-2xl"
              aria-label="Open the birthday card"
            >
              <svg viewBox="0 0 310 200" className="absolute inset-0 h-full w-full" aria-hidden>
                <path d="M0 0 L155 112 L310 0" fill="none" stroke="#c8b48c" strokeWidth="1.5" />
                <path d="M0 200 L120 92 M310 200 L190 92" stroke="#d8c7a3" strokeWidth="1.2" />
              </svg>
              <span className="absolute top-[46%] left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#9a4630] text-[#f3dccb] shadow-lg transition-transform group-hover:scale-105">
                <span className="font-display text-2xl italic">A</span>
              </span>
              <span className="font-display absolute bottom-5 left-0 w-full text-center text-lg text-[#6a5a3a] italic">for {card.to.toLowerCase() === 'my love' ? 'you' : card.to}</span>
              <span className="absolute right-4 bottom-4 flex items-center gap-1 text-[0.7rem] font-semibold tracking-wide text-[#8a6826] uppercase">
                <MailOpen className="h-3.5 w-3.5" aria-hidden /> Open
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="card"
              initial={{ opacity: 0, y: 60, rotateX: 25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className="print-card relative w-full max-w-md rounded-[6px] bg-[#fbf7ee] p-8 text-[#2a2a24] shadow-2xl sm:p-10"
            >
              <div className="pointer-events-none absolute inset-3 rounded-[3px] border border-[#c9a45b]/50" aria-hidden />
              <p className="text-center text-[0.68rem] font-bold tracking-[0.3em] text-[#8a6826] uppercase">Amsterdam · 9 January 2027</p>
              <p className="font-display mt-6 text-center text-5xl leading-none text-[#1f3b31] italic">Gefeliciteerd</p>
              <p className="mt-1 text-center text-[0.72rem] tracking-wide text-[#6b6b60]">happy birthday, in Dutch</p>

              {editing ? (
                <div className="mt-7 space-y-3 text-sm">
                  <label className="block">
                    <span className="text-[0.7rem] font-semibold tracking-wide text-[#6b6b60] uppercase">To</span>
                    <input value={card.to} onChange={(e) => setCard({ ...card, to: e.target.value })} className="mt-1 w-full rounded-lg border border-[#d8cdb6] bg-white px-3 py-2" />
                  </label>
                  <label className="block">
                    <span className="text-[0.7rem] font-semibold tracking-wide text-[#6b6b60] uppercase">Message</span>
                    <textarea value={card.message} onChange={(e) => setCard({ ...card, message: e.target.value })} rows={5} className="mt-1 w-full resize-none rounded-lg border border-[#d8cdb6] bg-white px-3 py-2 leading-relaxed" />
                  </label>
                  <label className="block">
                    <span className="text-[0.7rem] font-semibold tracking-wide text-[#6b6b60] uppercase">From</span>
                    <input value={card.from} onChange={(e) => setCard({ ...card, from: e.target.value })} className="mt-1 w-full rounded-lg border border-[#d8cdb6] bg-white px-3 py-2" />
                  </label>
                </div>
              ) : (
                <div className="font-display mt-7 text-[1.35rem] leading-[1.5] text-[#2a2a24]">
                  <p>{card.to},</p>
                  <p className="mt-3 whitespace-pre-line">{card.message}</p>
                  <p className="mt-5 text-right italic">— {card.from}</p>
                </div>
              )}

              <div className="no-print mt-8 flex flex-wrap justify-center gap-2">
                <button onClick={() => setEditing(!editing)} className="inline-flex items-center gap-1.5 rounded-full bg-[#1f3b31] px-4 py-2 text-[0.8rem] font-semibold text-[#f3ecdf]">
                  {editing ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Pencil className="h-3.5 w-3.5" aria-hidden />}
                  {editing ? 'Done' : 'Write your own words'}
                </button>
                <button onClick={printCard} className="inline-flex items-center gap-1.5 rounded-full border border-[#1b2520]/15 px-4 py-2 text-[0.8rem] font-semibold">
                  <Printer className="h-3.5 w-3.5" aria-hidden /> Print card
                </button>
                <button onClick={() => { setOpened(false); setEditing(false) }} className="rounded-full px-3 py-2 text-[0.8rem] text-[#6b6b60] underline underline-offset-4">
                  Close
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

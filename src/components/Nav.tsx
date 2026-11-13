import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Moon, Printer, Sun } from 'lucide-react'
import { useTrip } from '../lib/state'
import { TierSwitcher } from './TierSwitcher'

const LINKS = [
  { href: '#weekend', label: 'Itinerary' },
  { href: '#birthday', label: 'Birthday' },
  { href: '#map', label: 'Map' },
  { href: '#budget', label: 'Budget' },
  { href: '#notes', label: 'Notes' },
]

export function ThemeToggle({ onDark }: { onDark?: boolean }) {
  const { theme, toggleTheme } = useTrip()
  const night = theme === 'night'
  return (
    <button
      onClick={toggleTheme}
      aria-label={night ? 'Switch to daylight mode' : 'Switch to evening mode'}
      title={night ? 'Daylight' : 'Evening'}
      className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
        onDark ? 'border-white/25 text-white hover:bg-white/10' : 'border-line text-ink hover:bg-paper-2'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ rotate: -60, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 60, opacity: 0 }} transition={{ duration: 0.25 }}>
          {night ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function Nav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {solid && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 34 }}
          className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-xl"
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
            <a href="#top" aria-label="Back to top" className="font-display text-xl font-semibold whitespace-nowrap text-ink">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-green text-base text-gold-soft italic sm:hidden" aria-hidden>
                A
              </span>
              <span className="hidden sm:inline">
                Amsterdam <span className="text-gold italic">·</span> 8–10 Jan
              </span>
            </a>
            <nav aria-label="Sections" className="ml-4 hidden items-center gap-1 lg:flex">
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-sm text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <TierSwitcher variant="nav" idPrefix="nav" />
              <button onClick={() => window.print()} aria-label="Print the itinerary" title="Print / save as PDF" className="hidden h-9 w-9 place-items-center rounded-full border border-line text-ink hover:bg-paper-2 sm:grid">
                <Printer className="h-4 w-4" aria-hidden />
              </button>
              <ThemeToggle />
            </div>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  )
}

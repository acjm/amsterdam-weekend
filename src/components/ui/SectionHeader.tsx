import type { ReactNode } from 'react'

export function SectionHeader({ kicker, title, children, invert }: { kicker: string; title: ReactNode; children?: ReactNode; invert?: boolean }) {
  return (
    <header className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <p className={`eyebrow mb-4 ${invert ? 'text-gold-soft' : 'text-gold'}`}>{kicker}</p>
      <h2 className={`font-display text-[2.6rem] leading-[1.02] font-medium tracking-[-0.01em] md:text-6xl ${invert ? 'text-green-ink' : 'text-ink'}`}>{title}</h2>
      {children && <div className={`mx-auto mt-5 max-w-2xl text-[1.05rem] leading-relaxed ${invert ? 'text-green-ink/80' : 'text-ink-2'}`}>{children}</div>}
    </header>
  )
}

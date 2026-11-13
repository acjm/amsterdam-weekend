import { motion } from 'motion/react'

/** An accessible on/off switch. */
export function Switch({ checked, onChange, label, color = 'var(--day-fri)' }: { checked: boolean; onChange: (v: boolean) => void; label: string; color?: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      onClick={() => onChange(!checked)}
      className="relative h-6 w-11 shrink-0 rounded-full transition-colors"
      style={{ background: checked ? color : 'var(--line-strong)' }}
    >
      <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 34 }} className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow ${checked ? 'right-0.5' : 'left-0.5'}`} />
    </button>
  )
}

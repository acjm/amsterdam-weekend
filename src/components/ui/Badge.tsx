import { BadgeCheck, PencilRuler } from 'lucide-react'
import type { Confidence } from '../../data/types'

/** Marks a number as read from an official price list ("Published") or our planning figure ("Estimate"). */
export function ConfidenceBadge({ confidence, compact, onLight }: { confidence: Confidence; compact?: boolean; /** Force daylight colours (badge sits on a cream card in any theme). */ onLight?: boolean }) {
  const published = confidence === 'published'
  const Icon = published ? BadgeCheck : PencilRuler
  const color = published ? (onLight ? '#2e6a70' : 'var(--day-fri)') : onLight ? '#8a6826' : 'var(--gold)'
  return (
    <span
      title={published ? 'Read from the venue’s own current price list or menu (checked 11 Nov 2026)' : 'Planning estimate: typical prices, or the menu isn’t online'}
      style={{ color, background: `color-mix(in oklab, ${color} 13%, transparent)` }}
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.68rem] font-semibold tracking-wide whitespace-nowrap"
    >
      <Icon className="h-3 w-3" aria-hidden />
      {compact ? <span className="sr-only">{published ? 'Published price' : 'Estimate'}</span> : published ? 'Published price' : 'Estimate'}
    </span>
  )
}

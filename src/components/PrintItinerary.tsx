import { getPlan } from '../lib/plan'
import { useTrip } from '../lib/state'
import { resolvePlan } from '../lib/legs'
import { legSummary } from './itinerary/LegConnector'
import { budgetFor } from '../lib/budget'
import { euro } from '../lib/format'
import { dinners } from '../data/birthday'
import { place } from '../data/places'

/** A compact, ink-friendly version of the selected plan, shown only when printing. */
export function PrintItinerary() {
  const { tier, interests } = useTrip()
  const plan = getPlan(tier, interests)
  const b = budgetFor(tier, interests)
  const bday = dinners.find((d) => d.pickFor === tier)!
  return (
    <div className="print-only" style={{ fontFamily: 'Manrope, sans-serif', color: '#111' }}>
      <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28pt', margin: 0 }}>Amsterdam · 8–10 January 2027</h1>
      <p style={{ margin: '2pt 0 10pt' }}>
        {plan.name} plan · spending in Amsterdam for two ≈ {euro(b.total)} (Airbnb and travel not included) · birthday dinner: {place(bday.place).name} ({bday.booking})
      </p>
      {resolvePlan(plan).map(({ day, stops }) => (
        <section key={day.id} style={{ breakInside: 'avoid-page', marginBottom: '10pt' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '17pt', borderBottom: '0.6pt solid #999', margin: '8pt 0 4pt' }}>
            {day.weekday}: {day.title}
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9pt' }}>
            <tbody>
              {stops.map((s) => (
                <tr key={s.id} style={{ verticalAlign: 'top', breakInside: 'avoid' }}>
                  <td style={{ width: '34pt', fontWeight: 700, padding: '3pt 0' }}>{s.time}</td>
                  <td style={{ padding: '3pt 6pt 3pt 0' }}>
                    <strong>{s.title ?? s.placeData.name}</strong> · {s.placeData.address}
                    {s.legResolved && <span style={{ color: '#555' }}> · {legSummary(s.legResolved)}</span>}
                    {s.tip && <div style={{ color: '#444' }}>{s.tip}</div>}
                  </td>
                  <td style={{ width: '48pt', textAlign: 'right', padding: '3pt 0' }}>{s.costs.length ? euro(s.costs.reduce((a, c) => a + c.amount, 0)) : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <p style={{ fontSize: '8pt', color: '#555', marginTop: '8pt' }}>Prices for two, checked 11 Nov 2026. Live transit times: Google Maps or the 9292 app.</p>
    </div>
  )
}

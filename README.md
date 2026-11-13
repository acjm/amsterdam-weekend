# Amsterdam, in winter light

A romantic birthday weekend in Amsterdam (8–10 January 2027) as an interactive site:
three plans (Budget, Comfort, Special), an hour-by-hour itinerary, birthday dinners under €70,
a routed map, a budget planner and field notes.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

Live at https://acjm.github.io/amsterdam-weekend/ (GitHub Pages, served from the `gh-pages` branch).
To update it: `npm run build`, then push the contents of `dist/` to `gh-pages`.

## Where things live
- `src/data/itinerary.ts`: the three plans (stops, times, costs, tips, rainy-day swaps)
- `src/data/places.ts`: venues with geocoded coordinates and official links
- `src/data/birthday.ts`: birthday dinner candidates with line-by-line bills
- `src/data/photoLibrary.ts`: every photo (Wikimedia Commons) with accurate captions
- `src/lib/legs.ts`: walking/taxi routing, OVpay and taxi fares
- `scripts/`: data tools (Commons photo search, geocoding, OSRM routes, link check)

Re-route after editing the itinerary: `node --experimental-strip-types scripts/routes.ts`.
Prices were checked on 11 November 2026; hotel rates are estimates.

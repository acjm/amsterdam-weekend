import type { DinnerOption } from './birthday'
import type { Tier } from './types'

/*
 * Evening dinners (Friday, or any night) for each plan. The first of each list is the plan's Friday dinner.
 * Prices from the restaurants' own 2026 menus (checked 11 Nov 2026); wine is an estimate where no list is online.
 */
export const eveningDinners: Record<Tier, DinnerOption[]> = {
  budget: [
    {
      place: 'foodhallen', pickFor: 'budget', vibe: 'Food hall · casual · lively',
      why: 'About twenty food stands under the iron roof of a 1902 tram depot. Each of you picks a different cuisine, then you share at a long table.',
      bill: [
        { label: '2 dishes from different stands', amount: 28, confidence: 'estimate' },
        { label: '2 drinks', amount: 8, confidence: 'estimate' },
      ],
      booking: 'No reservations', hours: 'Daily 12:00–23:00', source: 'https://www.foodhallen.nl/amsterdam/',
    },
    {
      place: 'cafe-de-prins', vibe: 'Canal-side eetcafé · relaxed',
      why: 'A neighbourhood café on the Prinsengracht with a proper dinner menu: pasta, burgers, satay, even cheese fondue, at prices locals pay.',
      bill: [
        { label: 'Pasta + burger', amount: 39.5, confidence: 'published' },
        { label: '2 drinks', amount: 9, confidence: 'estimate' },
        { label: 'Apple pie with cream to share', amount: 7.25, confidence: 'published' },
        { label: 'Tip (rounding up)', amount: 3, confidence: 'estimate' },
      ],
      booking: 'Online, by phone (020 624 9382) or walk in', hours: 'Kitchen until 22:00 · dinner from 18:00', source: 'https://deprins.nl/wp-content/uploads/2025/12/Dag_avond_menu_De_Prins_dec2025.pdf',
    },
    {
      place: 'bistro-amsterdam', vibe: 'Cosy · Dutch home cooking',
      why: 'Stamppot and apple pie in a small canal-side room by the Westerkerk: the warm, wintry Dutch dinner, simply done.',
      bill: [
        { label: '2 × stamppot', amount: 34, confidence: 'published' },
        { label: '2 glasses house wine', amount: 10, confidence: 'published' },
        { label: 'Apple pie with cream', amount: 8, confidence: 'published' },
        { label: 'Tip (rounding up)', amount: 3, confidence: 'estimate' },
      ],
      booking: 'Online at bistroamsterdam.nl', hours: 'Wed–Sun 14:00–23:00 · kitchen until 22:00', source: 'https://www.bistroamsterdam.nl/docs/nl/dinerkaart-2026.pdf',
    },
  ],

  comfort: [
    {
      place: 'struisvogel', pickFor: 'comfort', vibe: 'Candle-lit · canal-house cellar · French',
      why: 'Down a few steps into the cellar of a Keizersgracht canal house: about thirty seats, candles, a short French menu. The restaurant itself calls it ideal for a romantic dinner.',
      bill: [
        { label: '2 × three-course menu', amount: 77, confidence: 'published' },
        { label: '3 glasses of wine', amount: 21, confidence: 'estimate' },
        { label: 'Tip', amount: 8, confidence: 'estimate' },
      ],
      booking: 'Guestplan online or 020 423 3817', hours: 'Daily from 17:30', watchOut: 'The wine list wasn’t readable online, so wine is our estimate.', source: 'https://www.restaurantdestruisvogel.nl/',
    },
    {
      place: 'sampurna', vibe: 'Indonesian rijsttafel · by the flower market',
      why: 'The great Dutch-Indonesian feast: a rijsttafel of many small dishes shared across the table, on the Singel by the flower market. Slow, generous, very Amsterdam.',
      bill: [
        { label: '2 × rijsttafel (€41.50 pp)', amount: 83, confidence: 'published' },
        { label: '3 glasses of wine (€5.40–8.90)', amount: 20, confidence: 'estimate' },
        { label: 'Dessert to share (€7.90–10.50)', amount: 9, confidence: 'estimate' },
        { label: 'Tip', amount: 8, confidence: 'estimate' },
      ],
      booking: 'Booking widget on sampurna.com or +31 20 625 32 64', hours: 'Opening hours not on the site: confirm when booking', watchOut: 'Rijsttafels are ordered for the whole table. Lighter versions cost €31.50 or €36.50 pp.', source: 'https://www.sampurna.com/sampurna-singel/menu/',
    },
    {
      place: 'wildschut', vibe: 'Grand café · concert menu',
      why: 'On Roelof Hartplein, a square of Amsterdam School brick architecture: a three-course “Dinner & Concert” menu served from 17:00, made for a night at the Concertgebouw.',
      bill: [
        { label: '2 × three-course concert menu', amount: 76, confidence: 'published' },
        { label: '3 glasses house wine', amount: 18, confidence: 'published' },
        { label: 'Tip', amount: 5, confidence: 'estimate' },
      ],
      booking: 'TheFork or 020 676 8220', hours: 'Dinner 17:00–21:30', source: 'https://www.cafewildschut.nl/menus/Wildschut-ETEN-2026.pdf',
    },
  ],

  special: [
    {
      place: 'keyzer', pickFor: 'special', vibe: 'Grand brasserie · next to the Concertgebouw',
      why: 'White tablecloths and brasserie classics, sole included, right beside the Concertgebouw. Linger over dessert, then walk next door to your seats for Liszt.',
      bill: [
        { label: '2 starters (€18–20)', amount: 38, confidence: 'published' },
        { label: '2 mains (from €26)', amount: 62, confidence: 'estimate' },
        { label: '3 glasses of wine', amount: 27, confidence: 'estimate' },
        { label: 'Dessert to share', amount: 15, confidence: 'published' },
        { label: 'Tip', amount: 8, confidence: 'estimate' },
      ],
      booking: 'By phone: 020 675 18 66', hours: 'Food served 12:00–22:00', watchOut: 'Wine prices aren’t online. The sole (€58) would push the bill towards €180.', source: 'https://brasseriekeyzer.nl/menu/',
    },
    {
      place: 'toscanini', vibe: 'Jordaan trattoria · since 1985',
      why: 'A Jordaan Italian since 1985, with a regional menu that changes often. The one to book if you want a second special night.',
      bill: [
        { label: '2 antipasti (€19–22)', amount: 42, confidence: 'estimate' },
        { label: '2 secondi (€27–31)', amount: 58, confidence: 'estimate' },
        { label: 'Bread & water service (€3 pp)', amount: 6, confidence: 'published' },
        { label: '3 glasses of wine (from €7)', amount: 22, confidence: 'estimate' },
        { label: 'Dolce to share', amount: 11.5, confidence: 'published' },
        { label: 'Tip', amount: 10, confidence: 'estimate' },
      ],
      booking: 'Online, exactly one month ahead (from about 8 Dec for 8–9 Jan)', hours: 'Mon–Sat dinner 18:00–21:30 · closed Sunday', source: 'https://restauranttoscanini.nl/menu/',
    },
    {
      place: 'rem', vibe: 'Chef’s menu · on an old sea platform',
      why: 'A former North Sea broadcasting platform, now standing in the Houthaven: dinner high above the water, looking out over the IJ. Unusual, a little adventurous, unforgettable.',
      bill: [
        { label: '2 × four-course chef’s menu', amount: 130, confidence: 'published' },
        { label: '3 glasses of wine', amount: 25, confidence: 'estimate' },
        { label: 'Tip', amount: 10, confidence: 'estimate' },
      ],
      booking: 'Online at rem.amsterdam', hours: 'Tue–Sat from 17:00', watchOut: 'Outside the centre (Houthaven): about 15 minutes by taxi from the canal ring.', source: 'https://rem.amsterdam/',
    },
  ],
}

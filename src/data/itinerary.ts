import { P } from './photoLibrary.ts'
import type { BudgetCategory, Confidence, Cost, Tier, TierPlan } from './types.ts'

/*
 * Prices: "published" = read from the venue's own 2026/2027 menu, price list or ticket page
 * (checked 11 Nov 2026). "estimate" = our planning number. Every amount is for two people.
 * Local transport is computed from each leg (see lib/transport.ts), so it isn't listed here.
 */
const c = (amount: number, category: BudgetCategory, confidence: Confidence, note?: string): Cost => ({
  amount,
  category,
  confidence,
  note,
})

const FRI = { id: 'fri', date: '2027-01-08', weekday: 'Friday 8 January' } as const
const SAT = { id: 'sat', date: '2027-01-09', weekday: 'Saturday 9 January' } as const
const SUN = { id: 'sun', date: '2027-01-10', weekday: 'Sunday 10 January' } as const

const LIGHT_TIP =
  'Edition 15 runs 26 Nov 2026 – 17 Jan 2027, lights on daily 16:30–23:00. The 4.5 km route takes about 1.5 h; start anywhere. Free online maps are unreliable: the official “Light Walk” in the festival app is €7.99.'

export const plans: Record<Tier, TierPlan> = {
  /* ------------------------------------------------------------------ */
  budget: {
    tier: 'budget',
    name: 'Budget',
    tagline: 'Affordable, but memorable',
    description:
      'Walk everywhere you can, eat where Amsterdammers eat, and spend only on what you will remember: apple pie on market morning, the lights on the water, a birthday dinner under old stadium floodlights.',
    hotel: 'hotel-dehallen',
    heroPhoto: P.heroBudget,
    includes: ['Saturday market breakfast in the Jordaan', 'The Light Festival on foot', 'A birthday dinner well under €70'],
    skips: ['Paid museums (one upgrade suggested)', 'Canal cruises', 'Taxis'],
    days: [
      {
        ...FRI,
        title: 'Canals on foot',
        subtitle: 'Arrive, drop the bags, and let the Jordaan set the pace. The lights come on at 16:30.',
        stops: [
          { id: 'b-f1', time: '09:00', place: 'centraal', kind: 'arrive', title: 'Arrive at Amsterdam Centraal', why: 'You step out onto the old harbour front. On trams, each of you taps in and out with your own contactless bank card: no ticket to buy.', costs: [] },
          { id: 'b-f2', time: '09:25', place: 'hotel-dehallen', kind: 'stay', title: 'Drop your bags at the Airbnb', leg: { mode: 'tram', how: 'Tram from Centraal towards Oud-West (≈22 min; check the GVB app for 2026 diversions)', minutes: 22 }, why: 'This plan assumes your Airbnb is in Oud-West, near De Hallen and the Foodhallen: a calm, local neighbourhood 20 minutes’ walk from the Jordaan. Times and distances are measured from here.', costs: [], tip: 'Airbnb check-in is usually mid-afternoon: ask your host now whether you can drop bags in the morning. If not, the lockers at Centraal are the fallback.' },
          { id: 'b-f3', time: '09:45', place: 'lot61', kind: 'coffee', title: 'Breakfast at Lot Sixty One', why: 'Two Australians roast their own beans here. A flat white and a pastry on the bench is the right first hour in a new city.', costs: [c(18, 'breakfast', 'estimate', '2 coffees + 2 pastries (menu not online)')], tip: 'Opens 08:00 on Fridays.' },
          { id: 'b-f4', time: '10:45', place: 'jordaan-canals', kind: 'walk', title: 'The Jordaan’s quiet canals', why: 'Bloemgracht and Egelantiersgracht are the Jordaan at its most intimate: narrow, gabled and lived-in. In January the low sun rakes across the facades. Bring a camera.', costs: [], planB: 'Sleet? Duck into the covered shops of the Nine Streets, or wait out a shower at Café ’t Smalle (opens around midday).' },
          { id: 'b-f5', time: '12:00', place: 'cafe-de-prins', kind: 'food', title: 'Lunch at Café de Prins', why: 'A relaxed canal-side eetcafé where locals lunch: tostis, soup and apple pie, with a window on the Prinsengracht.', costs: [c(26, 'lunch', 'estimate', 'e.g. 2 tostis (from €4.90) + soup + 2 drinks')], tip: 'Walk-ins welcome; lunch until 18:00.' },
          { id: 'b-f6', time: '13:15', place: 'westerkerk', kind: 'culture', title: 'Westerkerk', why: 'Rembrandt was buried here in 1669; the exact spot is unknown. The church is open only on weekdays, so Friday is your one chance to stand inside.', costs: [], tip: 'Mon–Fri 11:00–15:00, free (donation welcome). The tower is closed.' },
          { id: 'b-f7', time: '13:45', place: 'nine-streets', kind: 'walk', title: 'Browse the Nine Streets', why: 'Nine tiny streets crossing the three great canals: vintage shops, bookshops, small galleries. Browse rather than buy.', planB: 'Rain is no problem here: the shops are the shelter.', costs: [] },
          { id: 'b-f8', time: '14:45', place: 'begijnhof', kind: 'culture', title: 'Begijnhof', why: 'A medieval courtyard behind a plain door off the Spui. Step through and the city goes silent.', costs: [], tip: 'Daily 09:00–17:00, free. Residents live here, so keep voices low.' },
          { id: 'b-f9', time: '15:15', place: 'van-stapele', kind: 'coffee', title: 'One perfect cookie', why: 'Van Stapele bakes one thing only: a warm dark-chocolate cookie with a molten white-chocolate heart.', costs: [c(6, 'treats', 'published', '2 × €3 (2026 menu)')], tip: 'Moved to Rokin 17 in 2024. Expect a 5–10 minute queue.' },
          { id: 'b-f10', time: '16:30', place: 'light-walk', kind: 'night', title: 'Amsterdam Light Festival, on foot', why: 'Nineteen light artworks along the canals switch on at 16:30, and sunset is 16:46, so you watch the city change from day to night. Walking the route costs nothing.', costs: [], tip: LIGHT_TIP, planB: 'Pouring? Take the covered official cruise instead (€29.75 pp).' },
          { id: 'b-f11', time: '18:45', place: 'foodhallen', kind: 'food', title: 'Dinner at Foodhallen', leg: { mode: 'tram', how: 'Tram back west to Kinkerstraat (≈25 min; check live times)', minutes: 25 }, why: 'About twenty food stands under the iron roof of the old tram depot. Everyone chooses their own dish, nobody pays restaurant prices, and home is a few minutes away.', costs: [c(36, 'dinner', 'estimate', '2 dishes (~€14) + 2 drinks')], tip: 'Daily 12:00–23:00, no reservations.' },
        ],
      },
      {
        ...SAT,
        title: 'Her day',
        subtitle: 'Market breakfast with a candle in the apple pie, a long canal walk south, and dinner under 22 floodlights.',
        startFrom: 'hotel-dehallen',
        stops: [
          { id: 'b-s1', time: '08:50', place: 'noordermarkt', kind: 'walk', title: 'Saturday farmers’ market', leg: { mode: 'tram', how: 'Tram towards Centraal, then a short walk (≈20 min; check live times)', minutes: 20 }, why: 'Saturday is market day in the Jordaan: organic farmers, cheese, bread and steaming coffee around the Noorderkerk, with locals doing their weekly shop. The Lindengracht market is two streets away.', planB: 'The market runs in any weather; shelter in Winkel 43 opposite.', costs: [], tip: 'Saturday 09:00–16:00.' },
          { id: 'b-s2', time: '09:15', place: 'winkel43', kind: 'birthday', title: 'Birthday apple pie at Winkel 43', why: 'Amsterdam’s most famous apple pie: tall, cinnamon-heavy, served warm with whipped cream. Bring a small candle; it’s her day.', costs: [c(12.6, 'breakfast', 'published', '2 slices with cream (€5.30 + €1)'), c(8, 'breakfast', 'estimate', '2 coffees')], tip: 'Opens 07:00 on Saturdays. No reservations, so arrive before 10:00.' },
          { id: 'b-s3', time: '11:00', place: 'museumplein', kind: 'culture', title: 'Rijksmuseum passage & Museumplein', leg: { mode: 'walk', how: 'Walk south along the Prinsengracht and the Leidsegracht (one of the loveliest walks in the city)' }, why: 'The best things here are free: the cycle passage through the museum (often with a busker), the gardens, and the winter ice rink on Museumplein.', planB: 'Wet? Upgrade to the Rijksmuseum itself (€26.50 pp, book a time slot on your phone).', costs: [], tip: 'Upgrade worth considering: the Rijksmuseum itself, €26.50 pp with a timed ticket. The ice rink runs until 16 Jan 2027.' },
          { id: 'b-s4', time: '12:15', place: 'albert-cuyp', kind: 'food', title: 'Lunch at the Albert Cuyp market', why: 'Amsterdam’s biggest street market. Herring or kibbeling, Dutch cheese to taste, and a stroopwafel made in front of you at Rudi’s stall.', costs: [c(16, 'lunch', 'estimate', 'herring or kibbeling + market snacks'), c(5, 'treats', 'estimate', '2 stroopwafels at Rudi’s (~€2–3 each)')], tip: 'Saturday 09:30–17:00. Rudi’s stall is opposite no. 182; expect a 10–15 minute queue.', planB: 'Freezing rain? Foam photography museum is 15 minutes away (€16 pp, open until 18:00).' },
          { id: 'b-s5', time: '13:45', place: 'vondelpark', kind: 'walk', title: 'Vondelpark in winter', why: 'Frost on the ponds, herons on the ice, few people. Walk the length of the park towards home.', planB: 'Sleet? Skip the park and take a tram straight home.', costs: [] },
          { id: 'b-s6', time: '14:45', place: 'hotel-dehallen', kind: 'stay', title: 'Rest, warm up, dress up', why: 'A slow afternoon before the evening. Sunset is 16:48.', costs: [] },
          { id: 'b-s7', time: '18:30', place: 'cradam', kind: 'birthday', title: 'Birthday dinner at Café-Restaurant Amsterdam', why: 'Dinner in the high engine hall of an 1890s water-pumping station, lit by 22 floodlights from the old Ajax and Olympic stadiums. The room is big and buzzing, the food is unpretentious Dutch-French, and the bill stays well under the cap.', costs: [c(64, 'birthday', 'published', 'steak frites €18.50 + confit de canard €23.50 + 2 glasses €11.50 + shared crème brûlée €8.50 + tip')], tip: 'Book via the Tebi link on cradam.nl and mention the birthday. Card only. Kitchen 17:00–22:00.' },
        ],
      },
      {
        ...SUN,
        title: 'A slow goodbye',
        subtitle: 'Pancakes next door, the free ferry across the IJ, one last view from the library. Train at 15:00.',
        startFrom: 'hotel-dehallen',
        stops: [
          { id: 'b-u1', time: '09:30', place: 'breakfast-club', kind: 'birthday', title: 'Birthday brunch at The Breakfast Club', why: 'New York-style pancakes and eggs a few steps from home: a lazy, generous last breakfast.', costs: [c(38, 'breakfast', 'published', '2 × pancakes (€14–15) + 2 cappuccinos (€3.90)')], tip: 'Daily 08:00–17:00. Book on TheFork.' },
          { id: 'b-u2', time: '11:00', place: 'centraal', kind: 'stay', title: 'Check out; bags into a locker', leg: { mode: 'tram', how: 'Tram 17 to Centraal with your bags (≈22 min)', minutes: 22 }, why: 'Leave the bags at the station so the last morning is light.', costs: [c(10, 'transport', 'estimate', 'station luggage locker (price not checked)')] },
          { id: 'b-u3', time: '11:30', place: 'eye', kind: 'culture', title: 'Free ferry to the Eye Filmmuseum', leg: { mode: 'ferry', how: 'Free GVB ferry from behind Centraal to Buiksloterweg (a few minutes, runs constantly)', minutes: 8 }, why: 'The ferry ride is the attraction, with the whole harbour front behind you. The Eye’s foyer and waterside steps look back across the IJ.', planB: 'The ferry is covered and the Eye’s foyer is warm. If it’s wet, stay inside and see the exhibition (€16.50 pp).', costs: [], tip: 'Exhibition optional: Ulrich Seidl, until 31 Jan 2027, €16.50 pp.' },
          { id: 'b-u4', time: '12:45', place: 'oba', kind: 'culture', title: 'Top floor of the public library', leg: { mode: 'ferry', how: 'Ferry back, then a 10-minute walk along the Oosterdok', minutes: 18 }, why: 'Seven floors up, a long window over the old harbour and the rooftops: free, warm and quiet. Soup or a sandwich at the top-floor café.', costs: [c(14, 'lunch', 'estimate', 'soup or sandwich + 2 drinks')], tip: 'The roof terrace is closed in winter; the indoor view stays open. Weekends from 10:00.' },
          { id: 'b-u5', time: '14:15', place: 'centraal', kind: 'depart', title: 'Collect bags, train at 15:00', why: 'A 10-minute walk back. Leave with time to spare.', costs: [] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  comfort: {
    tier: 'comfort',
    name: 'Comfort',
    tagline: 'The best value',
    description:
      'A base on the canal ring, the Rijksmuseum on her birthday morning, a heated boat through the Light Festival, and cosy restaurants where the bill still feels fair.',
    hotel: 'hotel-estherea',
    heroPhoto: P.heroComfort,
    includes: ['Rijksmuseum (with the De Kooning show)', 'Light Festival canal cruise', 'Candle-lit dinner at De Struisvogel', 'Moeders for the birthday', 'A’DAM Lookout on Sunday'],
    skips: ['Concert tickets', 'Taxis'],
    days: [
      {
        ...FRI,
        title: 'Canals & first lights',
        subtitle: 'Bakery breakfast, hidden courtyards, the Jordaan, then the canals by boat as the lights come on.',
        stops: [
          { id: 'c-f1', time: '09:00', place: 'centraal', kind: 'arrive', title: 'Arrive at Amsterdam Centraal', why: 'Walk out towards the Damrak, past the first canal houses. Everything today is within walking distance.', costs: [] },
          { id: 'c-f2', time: '09:20', place: 'hotel-estherea', kind: 'stay', title: 'Drop your bags at the Airbnb', why: 'This plan assumes your Airbnb is on the western canal ring, near the Singel and the Nine Streets: everything this weekend is a walk away. Times and distances are measured from here.', costs: [], tip: 'Airbnb check-in is usually mid-afternoon: ask your host now whether you can drop bags in the morning. If not, the lockers at Centraal are the fallback.' },
          { id: 'c-f3', time: '09:45', place: 'laatste-kruimel', kind: 'coffee', title: 'Breakfast at De Laatste Kruimel', why: 'A tiny bakery-café on a lane by the water, known for pies, quiches and sausage rolls. Small, warm and full of good smells.', costs: [c(26, 'breakfast', 'estimate', '2 coffees (~€5) + pastries or quiche')], tip: 'Fri 08:00–18:00. Counter service, few tables.' },
          { id: 'c-f4', time: '10:45', place: 'begijnhof', kind: 'culture', title: 'Begijnhof', why: 'A medieval courtyard behind a plain door off the Spui. Step through and the city goes silent.', costs: [], tip: 'Daily 09:00–17:00, free. Keep voices low; people live here.' },
          { id: 'c-f5', time: '11:30', place: 'nine-streets', kind: 'walk', title: 'The Nine Streets', why: 'Nine little streets crossing the great canals: boutiques, vintage, bookshops and galleries, made for slow browsing.', planB: 'Rain is no problem here: the shops are the shelter.', costs: [] },
          { id: 'c-f6', time: '12:30', place: 'westerkerk', kind: 'culture', title: 'Westerkerk', why: 'Rembrandt lies somewhere under this floor. Open on weekdays only, so Friday is the day.', costs: [], tip: 'Mon–Fri 11:00–15:00, free. Tower closed.' },
          { id: 'c-f7', time: '13:00', place: 'jordaan-canals', kind: 'walk', title: 'The Jordaan’s quiet canals', why: 'Bloemgracht and Egelantiersgracht: houseboats, crooked gables, bicycles on every bridge. The Jordaan at its gentlest.', costs: [], planB: 'Wet? Café ’t Smalle on the Egelantiersgracht is the best place to wait out a shower.' },
          { id: 'c-f8', time: '13:30', place: 'winkel43', kind: 'food', title: 'Lunch at Winkel 43', why: 'Lunch on the Noordermarkt, and your first slice of the city’s most famous apple pie, still warm.', costs: [c(12.6, 'lunch', 'published', '2 slices of apple pie with cream'), c(20, 'lunch', 'estimate', 'sandwiches or soup + 2 drinks')], tip: 'No reservations.' },
          { id: 'c-f9', time: '15:00', place: 'hotel-estherea', kind: 'stay', title: 'Check in, warm up', why: 'Ninety minutes of nothing before the evening. Check-in is usually from 15:00.', costs: [] },
          { id: 'c-f10', time: '16:45', place: 'wynand-fockink', kind: 'coffee', title: 'Jenever at Wynand Fockink', why: 'A distiller’s tasting room since 1679. Tradition says the first sip from the brim-full tulip glass is taken bending over the bar, hands behind your back.', costs: [c(12, 'treats', 'estimate', '2 pours (per-glass prices not published)')], tip: 'Open daily from mid-afternoon until 21:00. Standing room only.' },
          { id: 'c-f11', time: '17:30', place: 'stromma', kind: 'night', title: 'Light Festival canal cruise', why: '75 minutes on a covered, heated boat past the festival’s artworks. This is how the canals were meant to be seen, and it’s warmer than walking.', costs: [c(59.5, 'cruise', 'published', '2 × €29.75 official ticket (Stromma’s own site has offered €22.75 online)')], tip: 'Departs Stromma, Damrak pier 4. Book a departure time.' },
          { id: 'c-f12', time: '19:15', place: 'struisvogel', kind: 'food', title: 'Dinner at De Struisvogel', why: 'A candle-lit French restaurant in the cellar of a canal house, with about thirty seats. The restaurant itself calls it ideal for a romantic dinner, and it is.', costs: [c(77, 'dinner', 'published', '2 × three-course menu (€38.50)'), c(29, 'dinner', 'estimate', '3 glasses of wine + tip')], tip: 'Open daily from 17:30. Book on Guestplan or call 020 423 3817; a few tables are kept for walk-ins.' },
          { id: 'c-f13', time: '21:15', place: 'cafe-hoppe', kind: 'night', title: 'Nightcap at Café Hoppe', why: 'A brown café since 1670: dark wood, regulars standing at the bar, the hum of the Spui outside.', costs: [c(9, 'treats', 'published', '2 drinks (beer €3.80, wine from €5)')] },
        ],
      },
      {
        ...SAT,
        title: 'Her day',
        subtitle: 'The Rijksmuseum at opening, brunch in De Pijp, tulips, and Dutch home cooking at Moeders.',
        startFrom: 'hotel-estherea',
        stops: [
          { id: 'c-s1', time: '08:30', place: 'hotel-estherea', kind: 'birthday', title: 'Birthday breakfast at home', why: 'Breakfast in your own kitchen, no rush. Buy pastries on Friday at De Laatste Kruimel and slip out early for tulips if you can.', costs: [c(20, 'breakfast', 'estimate', 'pastries, fruit and coffee bought on Friday')] },
          { id: 'c-s2', time: '09:45', place: 'rijksmuseum', kind: 'culture', title: 'Rijksmuseum', leg: { mode: 'walk', how: 'Walk via the Spiegelgracht antique quarter (or tram 2 or 24 to Museumplein)' }, why: 'The Night Watch, Vermeer’s Milkmaid, the Cuypers Library, and until 17 January “Willem de Kooning at work”: more than 120 works, including Woman I.', costs: [c(53, 'culture', 'published', '2 × €26.50 (2027 price)')], tip: 'Everyone books a start time. Take 10:00 for a calmer first hour. Open 09:00–17:00.' },
          { id: 'c-s3', time: '12:45', place: 'bakers-roasters', kind: 'food', title: 'Lunch at Bakers & Roasters', why: 'Big Kiwi-Brazilian brunch plates and strong coffee, a short walk into De Pijp.', costs: [c(45, 'lunch', 'published', 'B&R Special €18 + Eggs Benny €17.50 + 2 cappuccinos €9.40')], tip: 'No reservations in De Pijp; join the virtual waitlist.' },
          { id: 'c-s4', time: '14:00', place: 'albert-cuyp', kind: 'coffee', title: 'Albert Cuyp market & a hot stroopwafel', why: 'Amsterdam’s liveliest street market, and a stroopwafel pressed in front of you at Rudi’s.', planB: 'Freezing rain? Foam, the photography museum, is a 15-minute walk away (€16 pp, open until 18:00).', costs: [c(5, 'treats', 'estimate', '2 stroopwafels (~€2–3 each)')], tip: 'Saturday until 17:00.' },
          { id: 'c-s5', time: '15:00', place: 'bloemenmarkt', kind: 'birthday', title: 'Tulips for her', why: 'The floating flower market on the Singel. January tulips come from Dutch greenhouses: a bunch for the apartment.', planB: 'The flower stalls are covered.', costs: [c(12, 'treats', 'estimate', 'a bunch of tulips')], tip: 'Mon–Sat 09:00–17:30.' },
          { id: 'c-s6', time: '15:30', place: 'hotel-estherea', kind: 'stay', title: 'Rest & get ready', why: 'Sunset is 16:48. Watch the canal go blue from the window.', costs: [] },
          { id: 'c-s7', time: '18:30', place: 'moeders', kind: 'birthday', title: 'Birthday dinner at Moeders', why: 'Moeders means “mothers”: the walls are covered with guests’ photos of their mums, and the menu is what a Dutch mother cooks in January, like stamppot, hachée and apple pie. Warm and sentimental, which is right for a birthday.', costs: [c(65, 'birthday', 'published', '2 × stamppot €20 + 2 glasses €11.50 + shared apple pie €9.50 + tip')], tip: 'Online booking only (38 seats): reserve as early as possible and mention the birthday. Dinner from 17:00.' },
          { id: 'c-s8', time: '20:45', place: 't-smalle', kind: 'night', title: 'Nightcap at Café ’t Smalle', why: 'A former 1780 jenever distillery on the prettiest corner of the Jordaan. In winter the tiny interior glows.', costs: [c(12, 'treats', 'published', '2 glasses of wine (€6)')], tip: 'Order at the bar. Open until 01:00.' },
        ],
      },
      {
        ...SUN,
        title: 'A slow goodbye',
        subtitle: 'Brunch by the Amstel, the city from the 20th floor, a last drink across the IJ.',
        startFrom: 'hotel-estherea',
        stops: [
          { id: 'c-u1', time: '09:30', place: 'cafe-de-jaren', kind: 'birthday', title: 'Birthday brunch at Café de Jaren', why: 'A grand café with double-height windows and a terrace over the Amstel. Brunch with the Sunday papers.', costs: [c(36, 'breakfast', 'published', '2 × oven eggs (€10–11) + croissant €4.75 + 2 cappuccinos €4.20')], tip: 'No reservations; breakfast until 13:00; cards only.' },
          { id: 'c-u2', time: '11:15', place: 'adam-lookout', kind: 'culture', title: 'A’DAM Lookout', leg: { mode: 'ferry', how: 'Walk to Centraal, then the free ferry to Buiksloterweg (≈25 min in all)', minutes: 25 }, why: 'The whole city laid out in winter light from the 20th floor. The swing over the edge (+€7.50) is optional bravery.', planB: 'Low cloud? The view disappears. Swap for the Eye’s Ulrich Seidl exhibition next door (€16.50 pp).', costs: [c(33, 'culture', 'published', '2 × €16.50 online')], tip: 'Fri–Sun from 11:00.' },
          { id: 'c-u3', time: '12:30', place: 'eye', kind: 'food', title: 'A last drink at the Eye', why: 'Next door, the Eye’s restaurant looks back across the IJ: a good place to say goodbye to the water.', costs: [c(24, 'lunch', 'estimate', 'light lunch or coffee and cake')] },
          { id: 'c-u4', time: '13:30', place: 'hotel-estherea', kind: 'stay', title: 'Collect your bags', leg: { mode: 'ferry', how: 'Ferry back, then a 15-minute walk', minutes: 22 }, why: 'Pick up your luggage before the walk to the station.', costs: [], tip: 'Airbnb check-out is usually 10:00–11:00. Ask your host for a late check-out or to hold your bags until 13:30; otherwise drop them in a locker at Centraal after brunch.' },
          { id: 'c-u5', time: '14:30', place: 'centraal', kind: 'depart', title: 'Train at 15:00', why: 'A gentle walk with the bags.', costs: [] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  special: {
    tier: 'special',
    name: 'Special',
    tagline: 'Worthwhile upgrades, not luxury',
    description:
      'Two concerts at the Concertgebouw, photography at Huis Marseille, a festival boat with a drink, and fondue by candlelight for the birthday. Every upgrade is chosen to be remembered.',
    hotel: 'hotel-ambassade',
    heroPhoto: P.heroSpecial,
    includes: ['Concertgebouw: Iván Fischer & Yunchan Lim', 'Brasserie Keyzer before the concert', 'Sunday Morning Concert', 'Huis Marseille + Rijksmuseum', 'Light Festival boat with a drink', 'Taxis with luggage'],
    skips: ['Michelin dining', 'Private boats'],
    days: [
      {
        ...FRI,
        title: 'Photographs & a piano concerto',
        subtitle: 'Breakfast in a styled shop, photography in a 1665 canal house, lights from the water, then Liszt at the Concertgebouw.',
        stops: [
          { id: 's-f1', time: '09:00', place: 'centraal', kind: 'arrive', title: 'Arrive at Amsterdam Centraal', why: 'A taxi takes the bags straight to the canal ring; you won’t carry them again.', costs: [] },
          { id: 's-f2', time: '09:20', place: 'hotel-ambassade', kind: 'stay', title: 'Bags dropped at the Airbnb', leg: { mode: 'taxi', how: 'Taxi from the rank at Centraal' }, why: 'This plan assumes your Airbnb is on the Herengracht side of the canal ring, near the Nine Streets. Times and distances are measured from here.', costs: [], tip: 'Airbnb check-in is usually mid-afternoon: ask your host now whether you can drop bags in the morning. If not, the lockers at Centraal are the fallback.' },
          { id: 's-f3', time: '09:45', place: 'pluk', kind: 'coffee', title: 'Breakfast at Pluk', why: 'Breakfast inside a beautifully styled homeware shop in the Nine Streets, perhaps the most photographed café interior in town.', costs: [c(30, 'breakfast', 'estimate', '2 coffees (€3.80–4.80) + bowls or cake')] },
          { id: 's-f4', time: '11:00', place: 'huis-marseille', kind: 'culture', title: 'Huis Marseille, Museum for Photography', why: 'Amsterdam’s photography museum in a 1665 canal house with a hidden garden. Showing in January: Adolphe de Meyer’s dreamlike portraits, Andrzej Steinbach’s “Hier” and Maya Inès Touam’s “Belongings”.', costs: [c(25, 'culture', 'published', '2 × €12.50')], tip: 'Daily 10:00–18:00.' },
          { id: 's-f5', time: '12:30', place: 'westerkerk', kind: 'culture', title: 'Westerkerk', why: 'Rembrandt lies somewhere under this floor. Open on weekdays only, so Friday is the day.', costs: [], tip: 'Mon–Fri 11:00–15:00, free.' },
          { id: 's-f6', time: '13:00', place: 'papeneiland', kind: 'food', title: 'Lunch at Café Papeneiland', why: '“On the corner since 1642”: a tiny Delft-tiled brown café where the homemade apple pie is legendary.', costs: [c(28, 'lunch', 'estimate', 'sandwiches + 2 slices of pie (€4.75) + coffee')] },
          { id: 's-f7', time: '14:00', place: 'jordaan-canals', kind: 'walk', title: 'The Jordaan’s quiet canals', why: 'Egelantiersgracht and Bloemgracht, walked slowly on the way home.', planB: 'Wet? Go straight back to the Ambassade’s library and save the walk for Saturday.', costs: [] },
          { id: 's-f8', time: '14:45', place: 'hotel-ambassade', kind: 'stay', title: 'Check in & rest', why: 'An hour off your feet before the lights come on.', costs: [] },
          { id: 's-f9', time: '16:30', place: 'stromma', kind: 'night', title: 'Light Festival boat, drink included', why: 'Board as the lights switch on (sunset is 16:46). 75 minutes past the artworks with a drink and a stroopwafel, warm under glass.', costs: [c(55.5, 'cruise', 'published', '2 × €27.75 (Stromma, incl. drink + stroopwafel)')], tip: 'Damrak pier 4. For a cosier small boat: Pure Boats runs heated small-group light cruises with an open bar from €64 pp.' },
          { id: 's-f10', time: '18:15', place: 'keyzer', kind: 'food', title: 'Dinner at Brasserie Keyzer', leg: { mode: 'tram', how: 'Tram 2 or 24 from the Dam to Museumplein, then a 5-minute walk (≈25 min)', minutes: 25 }, why: 'A classic grand brasserie right next to the Concertgebouw and a natural pre-concert table: white tablecloths and brasserie classics, sole included. Dessert, then walk next door to your seats.', costs: [c(53, 'dinner', 'published', '2 starters (€18–20) + 1 dessert (€15)'), c(97, 'dinner', 'estimate', '2 mains (from €26) + 3 glasses of wine + tip')], tip: 'Book by phone (020 675 18 66) and say you have the 20:15 concert. Food served 12:00–22:00.' },
          { id: 's-f11', time: '20:15', place: 'concertgebouw', kind: 'culture', title: 'Concertgebouw: Iván Fischer & Yunchan Lim', why: 'The Concertgebouw Orchestra in one of the world’s great halls: Liszt’s Piano Concerto No. 2 with Yunchan Lim, then Schubert’s “Great” Ninth Symphony.', costs: [c(58, 'culture', 'published', 'from €29 pp; better seats cost more')], tip: 'Friday 8 January, 20:15, Main Hall. Book now.' },
          { id: 's-f12', time: '22:30', place: 'hotel-ambassade', kind: 'stay', title: 'Taxi home', leg: { mode: 'taxi', how: 'Taxi from Van Baerlestraat' }, why: 'Ten warm minutes back to the Herengracht.', costs: [] },
        ],
      },
      {
        ...SAT,
        title: 'Her day',
        subtitle: 'Breakfast in a canal house, the Rijksmuseum, tulips, then fondue by candlelight and the lights along the Amstel.',
        startFrom: 'hotel-ambassade',
        stops: [
          { id: 's-s1', time: '08:45', place: 'hotel-ambassade', kind: 'birthday', title: 'Birthday breakfast in', why: 'Breakfast at home: flowers on the table, warm pastries, a glass of cava. Set it up the night before so she wakes up to it.', costs: [c(30, 'breakfast', 'estimate', 'pastries, fruit, coffee and a small bottle of cava')] },
          { id: 's-s2', time: '09:45', place: 'rijksmuseum', kind: 'culture', title: 'Rijksmuseum', leg: { mode: 'walk', how: 'Walk through the Spiegelkwartier’s antique dealers' }, why: 'The Night Watch, Vermeer, the Cuypers Library, and until 17 January “Willem de Kooning at work”, with more than 120 works including Woman I.', costs: [c(53, 'culture', 'published', '2 × €26.50 (2027 price)')], tip: 'Book a 10:00 start time.' },
          { id: 's-s3', time: '12:45', place: 'bakers-roasters', kind: 'food', title: 'Lunch at Bakers & Roasters', why: 'Generous brunch plates and very good coffee in De Pijp.', costs: [c(45, 'lunch', 'published', 'B&R Special €18 + Eggs Benny €17.50 + 2 cappuccinos')], tip: 'No reservations; virtual waitlist.' },
          { id: 's-s4', time: '14:00', place: 'albert-cuyp', kind: 'coffee', title: 'Albert Cuyp market', why: 'A stroopwafel pressed in front of you at Rudi’s, eaten warm while you walk.', planB: 'Freezing rain? Foam, the photography museum, is a 15-minute walk away (€16 pp, open until 18:00).', costs: [c(5, 'treats', 'estimate', '2 stroopwafels')] },
          { id: 's-s5', time: '15:00', place: 'bloemenmarkt', kind: 'birthday', title: 'Tulips for her', why: 'Greenhouse tulips from the floating market: an armful for the apartment.', planB: 'The flower stalls are covered.', costs: [c(15, 'treats', 'estimate', 'a large bunch of tulips')], tip: 'Mon–Sat until 17:30.' },
          { id: 's-s6', time: '15:30', place: 'hotel-ambassade', kind: 'stay', title: 'Rest & get ready', why: 'Watch the Herengracht turn blue at 16:48.', costs: [] },
          { id: 's-s7', time: '18:45', place: 'cafe-bern', kind: 'birthday', title: 'Birthday dinner at Café Bern', leg: { mode: 'walk', how: 'Walk through the lit canals to the Nieuwmarkt (or a taxi)' }, why: 'A tiny candle-lit brown café on the Nieuwmarkt that has served the same Swiss cheese fondue for more than 40 years. Small tables, steamed-up windows, and a bubbling pot between you.', costs: [c(67, 'birthday', 'published', '2 × fondue €24 + 2 glasses house wine €4 + mousse au chocolat €7.50 + tip')], tip: 'Phone bookings only: 020 622 0034, from 15:00. Order wine by the glass; a half-litre carafe pushes the bill to about €74.' },
          { id: 's-s8', time: '20:45', place: 'light-walk', kind: 'night', title: 'The Light Festival along the Amstel', why: 'Walk off the fondue under the light artworks. The route passes Waterlooplein, the Amstel and the Magere Brug.', planB: 'Pouring? Swap the walk for the covered official cruise (€29.75 pp; check the evening departures).', costs: [], tip: LIGHT_TIP },
          { id: 's-s9', time: '22:00', place: 'sluyswacht', kind: 'night', title: 'Nightcap at De Sluyswacht', why: 'A crooked 17th-century lock-keeper’s house leaning over the Oude Schans. One last glass, then a taxi home.', costs: [c(12, 'treats', 'published', '2 glasses house wine (€6)'), c(14, 'transport', 'estimate', 'taxi home (~2 km)')], tip: 'Open until 02:00 on Saturdays.' },
        ],
      },
      {
        ...SUN,
        title: 'Mozart before the train',
        subtitle: 'Art Deco brunch, an hour of string quartets with a drink, the Vondelpark, a taxi to the station.',
        startFrom: 'hotel-ambassade',
        stops: [
          { id: 's-u1', time: '09:15', place: 'americain', kind: 'birthday', title: 'Birthday brunch at Café Américain', why: 'An Art Deco landmark on the Leidseplein: stained glass, chandeliers and a sense of occasion for the last morning.', costs: [c(50, 'breakfast', 'estimate', 'breakfast dishes + coffees (€4.75) + apple pie (€6.95)')], tip: 'Book via OpenTable.' },
          { id: 's-u2', time: '10:45', place: 'concertgebouw-sun', kind: 'culture', title: 'Sunday Morning Concert: Fibonacci Quartet', why: 'An hour of Mozart (K. 575) and Tchaikovsky’s Third Quartet in the intimate Recital Hall, with a drink included. A civilised way to end a weekend.', costs: [c(65, 'culture', 'published', '€25–35 pp + €5 booking fee; drinks included')], tip: 'Sunday 10 January, 11:00–12:00.' },
          { id: 's-u3', time: '12:15', place: 'vondelpark', kind: 'walk', title: 'Vondelpark, slowly', why: 'A winter walk under bare trees before the journey home.', planB: 'Sleet? Stay for another coffee near the Concertgebouw, then take tram 2 straight back.', costs: [] },
          { id: 's-u4', time: '13:15', place: 'hotel-ambassade', kind: 'stay', title: 'Collect your bags', leg: { mode: 'tram', how: 'Tram 2 to Koningsplein, then 5 minutes on foot (≈15 min)', minutes: 15 }, why: 'Pick up your luggage for the taxi to the station.', costs: [], tip: 'Airbnb check-out is usually 10:00–11:00. Ask your host for a late check-out or to hold your bags; otherwise take them to the Centraal lockers before brunch.' },
          { id: 's-u5', time: '14:15', place: 'centraal', kind: 'depart', title: 'Taxi to Centraal, train at 15:00', leg: { mode: 'taxi', how: 'Taxi with the bags' }, why: 'The weekend ends the way it began: no carrying.', costs: [] },
        ],
      },
    ],
  },
}

import type { Confidence, Tier } from './types'

export interface BillItem {
  label: string
  amount: number
  confidence: Confidence
}

export interface DinnerOption {
  place: string
  /** Which tier uses it on Saturday night. */
  pickFor?: Tier
  vibe: string
  why: string
  bill: BillItem[]
  booking: string
  hours: string
  watchOut?: string
  source: string
}

/** Birthday dinner candidates. Every total is for two, drinks and a small tip included, ≤ €70. */
export const dinners: DinnerOption[] = [
  {
    place: 'cafe-bern',
    pickFor: 'special',
    vibe: 'Candle-lit · Swiss fondue · tiny',
    why: 'The most romantic table on this list: a little brown café on the Nieuwmarkt, the same cheese fondue for more than 40 years, steamed-up windows, one pot between you. And the Light Festival route starts around the corner.',
    bill: [
      { label: '2 × cheese fondue', amount: 48, confidence: 'published' },
      { label: '2 glasses house wine', amount: 8, confidence: 'published' },
      { label: 'Mousse au chocolat to share', amount: 7.5, confidence: 'published' },
      { label: 'Tip (rounding up)', amount: 3.5, confidence: 'estimate' },
    ],
    booking: 'Phone only: 020 622 0034 (staff reachable from 15:00)',
    hours: 'Daily 16:00–01:00 · kitchen 18:00–23:00',
    watchOut: 'Order wine by the glass: a ½-litre carafe (€14.85) takes the bill to about €74.',
    source: 'https://www.cafebern.com/menu-nl/',
  },
  {
    place: 'moeders',
    pickFor: 'comfort',
    vibe: 'Sentimental · Dutch home cooking',
    why: '“Mothers”: every wall is covered with guests’ photos of their mums. In January the menu is stamppot, hachée and apple pie, food that tastes of home. It feels personal without trying.',
    bill: [
      { label: '2 × stamppot', amount: 40, confidence: 'published' },
      { label: '2 glasses house wine', amount: 11.5, confidence: 'published' },
      { label: 'Apple pie to share', amount: 9.5, confidence: 'published' },
      { label: 'Tip (rounding up)', amount: 4, confidence: 'estimate' },
    ],
    booking: 'Online only at moeders.com (38 seats, so book early)',
    hours: 'Daily from 17:00 · dinner until 22:00',
    watchOut: 'The Hollandse rijsttafel (€24 pp) only fits the cap if you skip dessert.',
    source: 'https://moeders.com/uploads/Moeders_Menukaart_2026_Binnen.pdf',
  },
  {
    place: 'cradam',
    pickFor: 'budget',
    vibe: 'Grand · industrial · lively',
    why: 'A cathedral-high engine hall in an 1890s water-pumping station, lit by 22 old stadium floodlights. It feels like an occasion, but the prices are bistro prices.',
    bill: [
      { label: 'Steak frites + confit de canard', amount: 42, confidence: 'published' },
      { label: '2 glasses wine', amount: 11.5, confidence: 'published' },
      { label: 'Crème brûlée to share', amount: 8.5, confidence: 'published' },
      { label: 'Tip (rounding up)', amount: 2, confidence: 'estimate' },
    ],
    booking: 'Online via Tebi (link on cradam.nl) · card only',
    hours: 'Fri–Sat 10:00–01:00 · kitchen 17:00–22:00',
    source: 'https://cradam.nl/wp-content/uploads/22-9-26-nl-gewoon.pdf',
  },
  {
    place: 'reiger',
    vibe: 'Old Jordaan eetcafé · neighbourhood classic',
    why: 'One of the oldest eetcafés in the Jordaan, known for old-fashioned hospitality. The real neighbourhood thing, a short walk from the canals.',
    bill: [
      { label: 'Schnitzel + bouchée', amount: 40, confidence: 'published' },
      { label: '2 glasses wine', amount: 12, confidence: 'estimate' },
      { label: 'Chocolate mousse to share', amount: 7.5, confidence: 'published' },
      { label: 'Tip (rounding up)', amount: 3.5, confidence: 'estimate' },
    ],
    booking: 'Online via the Tebi widget on dereigeramsterdam.nl; part of the room is kept for walk-ins',
    hours: 'Daily 16:00–01:00 · kitchen from 17:00',
    watchOut: 'Wine prices aren’t on the online menu.',
    source: 'https://dereigeramsterdam.nl',
  },
  {
    place: 'wildschut',
    vibe: 'Amsterdam School grand café',
    why: 'A grand café on Roelof Hartplein, a square of Amsterdam School brick architecture. Big windows, a little more formal. Lovely if you’re near Museumplein.',
    bill: [
      { label: 'Wienerschnitzel + ravioli', amount: 43.5, confidence: 'published' },
      { label: '2 glasses house wine', amount: 12, confidence: 'published' },
      { label: 'Apple pie with cinnamon ice cream', amount: 8, confidence: 'published' },
      { label: 'Tip (rounding up)', amount: 3.5, confidence: 'estimate' },
    ],
    booking: 'TheFork or 020 676 8220',
    hours: 'Sat from 10:00 · dinner 17:00–21:30',
    watchOut: 'Order à la carte: the €38 three-course menu for two goes over the cap.',
    source: 'https://www.cafewildschut.nl/menus/Wildschut-ETEN-2026.pdf',
  },
  {
    place: 'bistro-amsterdam',
    vibe: 'Cosy · Dutch · cheapest safe choice',
    why: 'The canal-side bistro once called Bij Ons, by the Westerkerk: stamppot, poffertjes and apple pie in a small, homely room. The safest way to stay well under €70.',
    bill: [
      { label: '2 × stamppot', amount: 34, confidence: 'published' },
      { label: '2 glasses house wine', amount: 10, confidence: 'published' },
      { label: 'Apple pie with cream', amount: 8, confidence: 'published' },
      { label: 'Tip (rounding up)', amount: 3, confidence: 'estimate' },
    ],
    booking: 'Online at bistroamsterdam.nl, by phone or email',
    hours: 'Wed–Sun 14:00–23:00 · kitchen until 22:00',
    source: 'https://www.bistroamsterdam.nl/docs/nl/dinerkaart-2026.pdf',
  },
]

/** Places we checked and left out, so you know why. */
export const notChosen = [
  { name: 'De Struisvogel', reason: 'A gorgeous candle-lit canal-house cellar, but the 2-course menu is €32.50 pp before drinks, so about €80+.' },
  { name: 'Toscanini', reason: 'Lovely Jordaan Italian, but about €79 for two with wine.' },
  { name: 'Haesje Claes', reason: 'Its website is a parked domain and listings mark it closed.' },
]

export interface BrunchOption {
  place: string
  name: string
  note: string
  forTwo: number
  confidence: Confidence
  booking: string
}

export const brunches: BrunchOption[] = [
  { place: 'dignita', name: 'Dignita Hoftuin', note: 'A garden setting on the Nieuwe Herengracht; a social enterprise supporting survivors of human trafficking. Eggs with hollandaise, pandan waffles.', forTwo: 44, confidence: 'estimate', booking: 'Bookable online' },
  { place: 'bakers-roasters', name: 'Bakers & Roasters', note: 'Big Kiwi-Brazilian plates in De Pijp; the city’s brunch institution.', forTwo: 45, confidence: 'published', booking: 'No reservations · waitlist' },
  { place: 'cafe-de-jaren', name: 'Café de Jaren', note: 'Grand café with a terrace over the Amstel; breakfast until 13:00.', forTwo: 36, confidence: 'published', booking: 'Walk-in only' },
  { place: 'americain', name: 'Café Américain', note: 'Art Deco glamour on the Leidseplein; feels like an occasion.', forTwo: 50, confidence: 'estimate', booking: 'OpenTable' },
  { place: 'winkel43', name: 'Winkel 43', note: 'Breakfast special €10.50 until noon, then the apple pie.', forTwo: 30, confidence: 'estimate', booking: 'No reservations' },
  { place: 'breakfast-club', name: 'The Breakfast Club', note: 'Pancakes and eggs, New York style. Easy and generous.', forTwo: 38, confidence: 'published', booking: 'TheFork' },
]

export const touches = [
  { title: 'Book now, mention the birthday', body: 'Moeders books online only; Café Bern by phone from 15:00. Add “verjaardag” (birthday) to the booking note.' },
  { title: 'A candle in the apple pie', body: 'Pack a small birthday candle and matches. Winkel 43 opens at 07:00 on Saturdays.' },
  { title: 'Tulips before dinner', body: 'The Bloemenmarkt is open until 17:30. January tulips are grown in Dutch greenhouses, so they’re in season.' },
  { title: 'One photo at every stop', body: 'You both love photography: bring an instant camera and give her the prints as a little album on the train home.' },
  { title: 'Learn one sentence', body: '“Gefeliciteerd met je verjaardag!” (khuh-fay-lee-see-TEERT met yuh vur-YAAR-dakh): happy birthday.' },
  { title: 'A tin in her coat pocket', body: 'Van Stapele sells its cookies in a tin of six (€20). Slip it in her pocket for the train.' },
]

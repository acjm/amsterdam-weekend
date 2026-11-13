import type { DayId, Tier } from './types'

export const TRIP = {
  arrive: new Date('2027-01-08T09:00:00+01:00'),
  depart: new Date('2027-01-10T15:00:00+01:00'),
  checked: '11 November 2026',
}

export const LIGHT = {
  fri: { sunrise: '08:49', sunset: '16:46' },
  sat: { sunrise: '08:49', sunset: '16:48' },
  sun: { sunrise: '08:48', sunset: '16:49' },
} satisfies Record<DayId, { sunrise: string; sunset: string }>

export const WEATHER = {
  high: 6.2,
  low: 1.2,
  rainDays: 12.2,
  sunHoursMonth: 69,
  frostDays: 11,
  source: 'KNMI 1991–2020 January normals (Schiphol)',
}

export const DAY_COLORS: Record<DayId, string> = {
  fri: 'var(--day-fri)',
  sat: 'var(--day-sat)',
  sun: 'var(--day-sun)',
}

export const DAY_LABEL: Record<DayId, string> = { fri: 'Friday', sat: 'Saturday', sun: 'Sunday' }

export interface ChecklistItem {
  id: string
  when: string
  task: string
  link?: string
  tiers: Tier[]
}

export const checklist: ChecklistItem[] = [
  { id: 'host', when: 'Now', task: 'Ask your Airbnb host about dropping bags on Friday morning and a late check-out (or bag hold) on Sunday.', tiers: ['budget', 'comfort', 'special'] },
  { id: 'cg-fri', when: 'Now', task: 'Concertgebouw, Fri 8 Jan 20:15: Iván Fischer & Yunchan Lim (from €29 pp).', link: 'https://www.concertgebouw.nl/en/concerts-and-tickets?date=2027-01-08', tiers: ['special'] },
  { id: 'cg-sun', when: 'Now', task: 'Sunday Morning Concert, 10 Jan 11:00: Fibonacci Quartet (€25–35 pp).', link: 'https://www.concertgebouw.nl/en/concerts/37899491-fibonacci-quartet-mozart-and-tchaikovsky', tiers: ['special'] },
  { id: 'afh', when: 'From Tue 17 Nov, 10:00', task: 'If you pick War & history: Anne Frank House tickets. Online only, released six weeks ahead, gone within hours.', link: 'https://www.annefrank.org/en/museum/tickets/', tiers: ['comfort', 'special'] },
  { id: 'bday', when: 'As soon as bookings open', task: 'Reserve the birthday dinner and mention the birthday.', tiers: ['budget', 'comfort', 'special'] },
  { id: 'fri-dinner', when: 'December', task: 'Book Café Wildschut for Friday 18:15 (TheFork).', link: 'https://module.lafourchette.com/nl_NL/module/219433-c0abf', tiers: ['special'] },
  { id: 'rijks', when: '2–3 weeks before', task: 'Rijksmuseum: book a 10:00 start time for Saturday (€26.50 pp).', link: 'https://www.rijksmuseum.nl/en/tickets', tiers: ['comfort', 'special'] },
  { id: 'cruise', when: '2–3 weeks before', task: 'Light Festival cruise: choose a departure on Friday evening.', link: 'https://amsterdamlightfestival.com/en/cruise', tiers: ['comfort', 'special'] },
  { id: 'breakfast', when: 'Friday', task: 'Buy pastries and coffee for Saturday’s birthday breakfast at home.', tiers: ['comfort', 'special'] },
  { id: 'lookout', when: 'The week before', task: 'A’DAM Lookout tickets online (€16.50 instead of €18.50 at the door).', link: 'https://www.adamlookout.com/en/tickets', tiers: ['comfort'] },
  { id: 'light-app', when: 'Optional', task: 'The official Light Walk in the festival app (€7.99) is the only accurate route map.', link: 'https://amsterdamlightfestival.com/en/walk', tiers: ['budget', 'special'] },
  { id: 'candle', when: 'Packing', task: 'A birthday candle and matches, an instant camera, gloves, a waterproof with a hood.', tiers: ['budget', 'comfort', 'special'] },
  { id: 'gvb', when: 'The day before', task: 'Check the GVB or 9292 app: temporary tram diversions run through 2026–27.', tiers: ['budget', 'comfort', 'special'] },
]

export const phrases = [
  { nl: 'Gefeliciteerd!', en: 'Congratulations / happy birthday', say: 'khuh-fay-lee-see-TEERT' },
  { nl: 'Proost!', en: 'Cheers', say: 'prohst' },
  { nl: 'Gezellig', en: 'Cosy, convivial, warm', say: 'khuh-ZEL-ukh' },
  { nl: 'Mag ik de rekening?', en: 'May I have the bill?', say: 'makh ik duh RAY-kuh-ning' },
  { nl: 'Dank je wel', en: 'Thank you', say: 'dahnk yuh vel' },
]

export interface Source {
  label: string
  url: string
}

export const sources: Source[] = [
  { label: 'Amsterdam Light Festival: dates & hours (edition 15)', url: 'https://amsterdamlightfestival.com/en/dates-hours' },
  { label: 'Light Festival: cruise tickets', url: 'https://tickets.amsterdamlightfestival.com/productDetail/40268?lang=en' },
  { label: 'Stromma: Light Festival cruise', url: 'https://www.stromma.com/en-nl/amsterdam/amsterdam-light-festival/amsterdam-light-festival-cruise' },
  { label: 'Rijksmuseum: hours & prices (€26.50 from 2027)', url: 'https://www.rijksmuseum.nl/en/general-information/opening-hours-and-prices' },
  { label: 'Rijksmuseum: Willem de Kooning at work', url: 'https://www.rijksmuseum.nl/en/whats-on/exhibitions/willem-de-kooning-at-work' },
  { label: 'Huis Marseille: visitor information', url: 'https://huismarseille.nl/en/visitor-information/' },
  { label: 'Concertgebouw: concerts 8 January 2027', url: 'https://www.concertgebouw.nl/en/concerts-and-tickets?date=2027-01-08' },
  { label: 'Concertgebouw: Fibonacci Quartet, 10 January', url: 'https://www.concertgebouw.nl/en/concerts/37899491-fibonacci-quartet-mozart-and-tchaikovsky' },
  { label: 'A’DAM Lookout: tickets', url: 'https://www.adamlookout.com/en/tickets' },
  { label: 'Eye Filmmuseum: visit', url: 'https://www.eyefilm.nl/en/visit' },
  { label: 'Westerkerk: opening hours', url: 'https://westerkerk.nl/?p=7400' },
  { label: 'Begijnhof', url: 'https://amsterdamoudestad.nl/en/places-of-interest/begijnhof' },
  { label: 'Markets (Noordermarkt, Lindengracht)', url: 'https://amsterdamoudestad.nl/en/places-of-interest/markets' },
  { label: 'Albert Cuyp market', url: 'https://albertcuyp-markt.amsterdam/' },
  { label: 'Café Bern: menu 2026', url: 'https://www.cafebern.com/menu-nl/' },
  { label: 'Moeders: menu 2026', url: 'https://moeders.com/uploads/Moeders_Menukaart_2026_Binnen.pdf' },
  { label: 'Café-Restaurant Amsterdam: dinner menu', url: 'https://cradam.nl/wp-content/uploads/22-9-26-nl-gewoon.pdf' },
  { label: 'Café Wildschut: food menu 2026', url: 'https://www.cafewildschut.nl/menus/Wildschut-ETEN-2026.pdf' },
  { label: 'Café de Reiger: menu (Sept 2026)', url: 'https://dereigeramsterdam.nl/wp-content/uploads/2026/09/menubreed14-09.pdf' },
  { label: 'Bistro Amsterdam: dinner 2026', url: 'https://www.bistroamsterdam.nl/docs/nl/dinerkaart-2026.pdf' },
  { label: 'Café de Jaren: day menu', url: 'https://cafedejaren.nl/wp-content/uploads/dagkaart_261006_nl_web.pdf' },
  { label: 'Winkel 43', url: 'https://www.winkel43.nl/' },
  { label: 'Van Stapele (Rokin 17)', url: 'https://vanstapele.com/en' },
  { label: 'OVpay fares 2026 (Vervoerregio)', url: 'https://vervoerregio.bestuurlijkeinformatie.nl/Document/View/abddeeb0-be54-4eae-9622-4ac0935df151' },
  { label: 'Taxi maximum fares 2026 (Rijksoverheid)', url: 'https://www.rijksoverheid.nl/onderwerpen/taxi/vraag-en-antwoord/wat-zijn-de-kosten-voor-een-taxi' },
  { label: 'Sunrise & sunset, Amsterdam', url: 'https://www.sunrisesunsettime.org/europe/netherlands/amsterdam.htm' },
]

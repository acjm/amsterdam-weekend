import type { Interest } from './types'

export interface TenItem {
  title: string
  why: string
  /** Places that count as "doing it". */
  places: string[]
  photoPlace: string
  time: string
  cost: string
  warning?: string
  /** If not in a plan, which interest adds it. */
  addedBy?: Interest
  /** What to do if it's in neither the plan nor an interest. */
  otherwise?: string
}

/**
 * The Amsterdam Ten: consensus of Time Out (May 2026), iamsterdam's Top 20 (Nov 2026) and Rick Steves,
 * re-ranked for a winter weekend and a couple who love art, photography, music and war history.
 */
export const ten: TenItem[] = [
  { title: 'Rijksmuseum', why: 'The Night Watch (a militia painting, hidden in a cave during the war), Vermeer, ship models and a WWII gallery under one roof.', places: ['rijksmuseum'], photoPlace: 'rijksmuseum', time: '3 h', cost: '€53 for two', warning: 'Timed start time required', otherwise: 'Budget walks through its free passage; the inside is €26.50 pp.' },
  { title: 'Anne Frank House', why: 'The hiding place itself: the occupation at the scale of one family. Short, moving, unforgettable.', places: ['anne-frank'], photoPlace: 'anne-frank', time: '1.5 h', cost: '€50 for two with the intro talk', warning: 'Online only; on sale six weeks ahead', addedBy: 'history', otherwise: '€17 pp; tickets release on Tuesdays six weeks ahead.' },
  { title: 'A concert at the Concertgebouw', why: 'One of the world’s great acoustic halls. On Friday the orchestra plays Liszt with Yunchan Lim; on Sunday, a quartet at 11:00.', places: ['concertgebouw', 'concertgebouw-sun', 'concertgebouw-recital'], photoPlace: 'concertgebouw', time: '1–2.5 h', cost: 'from €37 for two', warning: 'Nothing on Saturday', addedBy: 'music', otherwise: 'Fri 20:15 orchestra from €29 pp, or Sun 11:00 quartet from €25 pp: either fits most plans.' },
  { title: 'The canals at night, during the Light Festival', why: 'Your winter canal cruise and the city’s light art in one, on foot or from a heated boat.', places: ['light-walk', 'stromma'], photoPlace: 'stromma', time: '75–90 min', cost: 'free on foot · €60 by boat', warning: 'Lights 16:30–23:00, until 17 Jan' },
  { title: 'Van Gogh Museum', why: 'The world’s largest Van Gogh collection, and on 10 January the last day of the Whistler exhibition.', places: ['van-gogh'], photoPlace: 'van-gogh', time: '2 h', cost: '€52 for two', warning: 'Online only, timed; Fri open until 21:00', addedBy: 'art', otherwise: '€26 pp from 2027; book on the official site only.' },
  { title: 'Dutch Resistance Museum', why: 'The best single WWII museum in the city: occupation, persecution and resistance through 130+ personal stories.', places: ['verzetsmuseum'], photoPlace: 'verzetsmuseum', time: '2 h', cost: '€35 for two', addedBy: 'history', otherwise: 'Daily 10:00–17:00, €17.50 pp, free English audio guide.' },
  { title: 'The Jordaan & the Nine Streets', why: 'The prettiest canals for daylight photographs, independent shops, and a brown café on every corner.', places: ['jordaan-canals', 'nine-streets'], photoPlace: 'jordaan-canals', time: '2–3 h', cost: 'free' },
  { title: 'Apple pie in a brown café', why: 'Winkel 43 on market day, or Papeneiland, “on the corner since 1642”. The most Amsterdam thing you can eat.', places: ['winkel43', 'papeneiland', 'cafe-hoppe', 't-smalle'], photoPlace: 'papeneiland', time: '45 min', cost: '≈ €15 for two' },
  { title: 'Albert Cuyp market', why: 'Herring, cheese and a stroopwafel pressed in front of you: the city’s food market.', places: ['albert-cuyp'], photoPlace: 'albert-cuyp', time: '1 h', cost: '≈ €10–20 for two', warning: 'Closed on Sunday' },
  { title: 'Photography at Huis Marseille', why: 'For the two of you: the city’s photography museum, in a 1665 canal house with a hidden garden.', places: ['huis-marseille'], photoPlace: 'huis-marseille', time: '1 h', cost: '€25 for two', addedBy: 'art', otherwise: 'Daily 10:00–18:00, €12.50 pp.' },
]

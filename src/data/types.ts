export type Tier = 'budget' | 'comfort' | 'special'
export type DayId = 'fri' | 'sat' | 'sun'
export type Mode = 'walk' | 'tram' | 'metro' | 'ferry' | 'taxi'
export type Interest = 'history' | 'art' | 'music' | 'comedy'

/** How sure we are about a number. */
export type Confidence =
  /** Read from the venue's own current menu, price list or ticket page. */
  | 'published'
  /** Our planning estimate (typical prices, January rates, menu not online). */
  | 'estimate'

export interface Photo {
  /** Commons file title, e.g. "File:Magere Brug at night.jpg" */
  file: string
  /** Accurate description of what the photo shows (used as alt text and caption). */
  alt: string
  /** Optional crop focus, CSS object-position. */
  focus?: string
}

export interface Place {
  id: string
  name: string
  area: string
  address: string
  lat: number
  lng: number
  website?: string
  /** Booking page if different from the website. */
  booking?: string
  /** Approximate location (e.g. an assumed Airbnb area): link to coordinates, not a name. */
  useCoords?: boolean
  photo: Photo
  /** Second photo used if the first fails to load. */
  fallback?: Photo
}

export interface Cost {
  /** Total for two people, in euros. 0 = free. */
  amount: number
  confidence: Confidence
  /** What the number is made of, e.g. "2 × €25 tickets". */
  note?: string
  /** Budget category this cost counts towards. */
  category: BudgetCategory
}

export type BudgetCategory =
  | 'stay'
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'birthday'
  | 'treats'
  | 'culture'
  | 'cruise'
  | 'transport'

export interface Leg {
  mode: Mode
  /** Free text such as "Tram 2 or 12 from Centraal to Rijksmuseum". */
  how?: string
  /** For non-walking legs: minutes door to door, incl. wait (estimate). */
  minutes?: number
}

export type StopKind = 'arrive' | 'stay' | 'food' | 'coffee' | 'culture' | 'walk' | 'night' | 'birthday' | 'depart' | 'event'

export interface Stop {
  id: string
  time: string
  place: string
  /** Overrides the place name for the stop title, e.g. "Check in & warm up". */
  title?: string
  kind: StopKind
  why: string
  costs: Cost[]
  /** How to get here from the previous stop (omitted for the first stop of a day). */
  leg?: Leg
  /** Practical note: opening hours, booking advice. */
  tip?: string
  /** What to do instead if it's sleeting / bitterly cold. */
  planB?: string
  /** Not counted in the totals. */
  optional?: boolean
  /** Added by the cultural-events switch. */
  addon?: boolean
}

/** A cultural event added to a day when the switch is on. */
export interface AddOn extends Stop {
  day: DayId
  interest: Interest
  /** For a re-timed (quiet) stop: the event it belongs to. */
  parent?: string
  /** Stops this event replaces (e.g. a nightcap swapped for a comedy show). */
  replaces?: string[]
  /** Event-specific facts shown on the card. */
  event?: { what: string; when: string; language?: string; booking: string }
  /** A re-timed version of an existing stop: merged without the culture badge. */
  quiet?: boolean
}

export interface Day {
  id: DayId
  date: string
  weekday: string
  title: string
  subtitle: string
  /** Where the day begins (your Airbnb), so the first stop also gets a leg. */
  startFrom?: string
  stops: Stop[]
}

export interface TierPlan {
  tier: Tier
  name: string
  tagline: string
  description: string
  hotel: string
  heroPhoto: Photo
  /** Short list of what this tier spends on and what it skips. */
  includes: string[]
  skips: string[]
  days: Day[]
}

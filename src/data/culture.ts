import type { AddOn, BudgetCategory, Confidence, Cost, Tier } from './types.ts'

const c = (amount: number, category: BudgetCategory, confidence: Confidence, note?: string): Cost => ({ amount, category, confidence, note })

/*
 * Cultural add-ons per plan, shown when the "Cultural events" switch is on.
 * Every event was found listed on the venue's own programme for these dates (checked 11 Nov 2026).
 * Many venues (Bimhuis, Muziekgebouw, ITA, Carré, Eye's films) publish January only in December.
 */
export const addOns: Record<Tier, AddOn[]> = {
  budget: [
    {
      id: 'b-h1', interest: 'history', day: 'fri', time: '14:30', place: 'verzetsmuseum', kind: 'event', replaces: ['b-f8', 'b-f9'],
      leg: { mode: 'tram', how: 'Tram 14 from the Dam towards the Plantage (≈15 min)', minutes: 15 },
      title: 'The Dutch Resistance Museum',
      why: 'The best single WWII museum in the city: how ordinary Amsterdammers chose to collaborate, adapt or resist, told through forged papers, hiding places and sabotage. Afterwards it’s a short walk to the Light Festival.',
      costs: [c(35, 'culture', 'published', '2 × €17.50, free English audio guide')],
      tip: 'Daily 10:00–17:00; tickets for a set day, no time slot. On the walk to Waterlooplein you pass the Holocaust Names Memorial (Weesperstraat, free, open until 20:00). Replaces the Begijnhof and the cookie stop.',
      event: { what: 'The Netherlands in WWII · plus “Hella de Jonge – Closer to Their Souls” (until 7 Feb 2027)', when: 'Friday 8 Jan · allow 1.5–2 hours', language: 'Free English audio guide', booking: 'https://tickets.verzetsmuseum.org/en/tickets' },
    },
    {
      id: 'b-h2', interest: 'history', day: 'sun', time: '11:30', place: 'scheepvaart', kind: 'event', replaces: ['b-u3'],
      title: 'The Maritime Museum and the VOC ship',
      why: 'Three centuries of Dutch sea power, including the Anglo-Dutch naval wars, and a full-size replica of the East Indiaman “Amsterdam” you can walk aboard. Upbeat, hands-on, 15 minutes from the station.',
      costs: [c(40, 'culture', 'published', '2 × €20')],
      tip: 'Daily 10:00–17:00; tickets for a set date. Replaces the ferry to the Eye.',
      event: { what: 'The museum + the replica VOC ship “Amsterdam”', when: 'Sunday 10 Jan · allow about 1.5 hours', language: 'English texts', booking: 'https://hetscheepvaartmuseum.com/visit/opening-hours-and-admission' },
    },
    {
      id: 'b-x1', interest: 'art', day: 'sat', time: '10:30', place: 'huis-marseille', kind: 'event', replaces: ['b-s3'],
      title: 'Photography at Huis Marseille',
      why: 'You both love photography: this is the city’s photography museum, in a 1665 canal house with a hidden garden, on the walk south from the market. It replaces the free Museumplein stop.',
      costs: [c(25, 'culture', 'published', '2 × €12.50')],
      event: { what: 'Three exhibitions: Adolphe de Meyer’s dreamlike portraits, Andrzej Steinbach’s “Hier”, Maya Inès Touam’s “Belongings”', when: 'Saturday 9 Jan · open 10:00–18:00 · allow about an hour', language: 'Captions in English', booking: 'https://huismarseille.nl/en/visitor-information/' },
    },
    {
      id: 'b-x2', interest: 'music', day: 'fri', time: '20:15', place: 'concertgebouw-recital', kind: 'event',
      title: 'Chopin in the Concertgebouw’s Recital Hall',
      why: 'A piano recital in the Concertgebouw’s intimate small hall for less than the price of a cinema date. You end your first night in one of the world’s great concert buildings.',
      costs: [c(37, 'culture', 'published', '2 × €18.50 (cheapest seats)')],
      tip: 'Leave Foodhallen by 19:45: about 25 minutes on foot, or a short tram ride.',
      event: { what: 'Nicolas van Poucke plays Beethoven and Chopin', when: 'Friday 8 Jan · 20:15–22:20 · Recital Hall', language: 'Instrumental', booking: 'https://www.concertgebouw.nl/en/concerts/38255289-nicolas-van-poucke-plays-beethoven-and-chopin' },
    },
    {
      id: 'b-x3', interest: 'art', day: 'sun', time: '13:00', place: 'oude-kerk', kind: 'event', replaces: ['b-u4'],
      leg: { mode: 'ferry', how: 'Ferry back to Centraal, then a 10-minute walk', minutes: 20 },
      title: 'Oude Kerk, the city’s oldest building',
      why: 'Begun around 1300: a vast wooden vault, painted ceilings, Rembrandt’s wife Saskia buried in the floor, and contemporary art in a medieval church. A quiet last hour, ten minutes from your train.',
      costs: [c(29, 'culture', 'published', '2 × €14.50')],
      tip: 'Opens at 13:00 on Sundays. Grab a broodje on the way: this version replaces the library lunch.',
      event: { what: 'The church and its contemporary art programme', when: 'Sunday 10 Jan · open 13:00–17:30', language: 'English texts', booking: 'https://www.oudekerk.nl/en/opening-hours-admission-prices/40784' },
    },
    {
      id: 'b-x4', interest: 'comedy', day: 'sat', time: '22:15', place: 'boom-chicago', kind: 'event',
      leg: { mode: 'tram', how: 'Tram towards the centre, stop Rozengracht (≈20 min; check live times)', minutes: 20 },
      title: 'Stand-up in English at Boom Chicago',
      why: 'After the birthday dinner, a late laugh: four stand-ups in the small upstairs theatre of Amsterdam’s home of English-language comedy.',
      costs: [c(50, 'culture', 'estimate', '~€24.60 pp via resellers; Boom doesn’t publish prices')],
      tip: 'Capacity already looked thin in November, so book early. Upstairs theatre, stairs only.',
      event: { what: 'The Comedy Embassy: four stand-up comedians', when: 'Saturday 9 Jan · 22:15–00:00', language: 'In English', booking: 'https://www.boomchicago.nl/shows' },
    },
  ],

  comfort: [
    {
      id: 'c-h1', interest: 'history', day: 'fri', time: '11:30', place: 'anne-frank', kind: 'event', replaces: ['c-f5', 'c-f6'],
      title: 'The Anne Frank House',
      why: 'The hiding place itself. The 30-minute introductory programme in English places Anne’s story in the wider war; then you walk through the rooms at your own pace. Moving and intimate, and done before lunch, so the weekend stays light.',
      costs: [c(50, 'culture', 'published', '2 × (€17 ticket + €8 introductory programme), 2027 prices')],
      tip: 'Online only, never at the door. Tickets go on sale on Tuesdays at 10:00, six weeks ahead: for 8–10 Jan that’s 17 or 24 November, so check from the 17th. They sell out fast. The Westerkerk next door (Rembrandt’s grave) is open until 15:00.',
      event: { what: 'Introductory programme (30 min) + the house and the Secret Annex', when: 'Friday 8 Jan · 11:30 · about 1.5 hours', language: 'Programme and audio tour in English', booking: 'https://www.annefrank.org/en/museum/tickets/' },
    },
    {
      id: 'c-h2', interest: 'history', day: 'sun', time: '11:00', place: 'verzetsmuseum', kind: 'event', replaces: ['c-u2', 'c-u3'],
      leg: { mode: 'walk', how: 'Walk along the Amstel and through the Plantage' },
      title: 'The Dutch Resistance Museum',
      why: 'Collaborate, adapt or resist: the choices of ordinary Amsterdammers under occupation, told through real objects. The Plantage around it is one of the city’s quietest, greenest corners.',
      costs: [c(35, 'culture', 'published', '2 × €17.50, free English audio guide')],
      tip: 'Daily 10:00–17:00, tickets for a set day. Across the road: the National Holocaust Museum and Hollandsche Schouwburg (€20 pp, the Schouwburg memorial is free). Replaces A’DAM Lookout and the Eye.',
      event: { what: 'The Netherlands in WWII · plus “Hella de Jonge – Closer to Their Souls”', when: 'Sunday 10 Jan · allow 1.5–2 hours', language: 'Free English audio guide', booking: 'https://tickets.verzetsmuseum.org/en/tickets' },
    },
    {
      id: 'c-h3', interest: 'history', parent: 'c-h2', day: 'sun', time: '13:30', place: 'hotel-estherea', kind: 'stay', quiet: true, replaces: ['c-u4'],
      leg: { mode: 'tram', how: 'Tram 14 from the Plantage to the Dam, then a short walk (≈15 min)', minutes: 15 },
      title: 'Collect your bags', why: 'Pick up your luggage before the walk to the station.', costs: [],
    },
    {
      id: 'c-x1', interest: 'comedy', day: 'fri', time: '22:15', place: 'boom-chicago', kind: 'event', replaces: ['c-f13'],
      title: 'Stand-up in English at Boom Chicago',
      why: 'Amsterdam’s home of English-language comedy. Four stand-ups in the small upstairs theatre: a late, silly, warm end to the first day, instead of the nightcap.',
      costs: [c(50, 'culture', 'estimate', '~€24.60 pp via resellers; Boom doesn’t publish prices')],
      tip: 'Capacity already looked thin in November, so book early. Upstairs theatre, stairs only.',
      event: { what: 'The Comedy Embassy: four stand-up comedians', when: 'Friday 8 Jan · 22:15–00:00', language: 'In English', booking: 'https://www.boomchicago.nl/shows' },
    },
    {
      id: 'c-x2', interest: 'music', day: 'sat', time: '21:00', place: 'posthoornkerk', kind: 'event', replaces: ['c-s8'],
      title: 'Candlelight concert after the birthday dinner',
      why: 'A string quartet surrounded by hundreds of candles in a 19th-century church, a short walk from Moeders. The most romantic hour of the weekend, and no words needed.',
      costs: [c(60, 'culture', 'estimate', '2 × €27.50 (zone D) + booking fee')],
      tip: 'Zones C–A (€36.50–57 pp) sit closer to the quartet. An Einaudi programme plays at 18:45 if you’d rather have a later dinner.',
      event: { what: 'Candlelight: Tribute to Adele, string quartet', when: 'Saturday 9 Jan · 21:00 · about 60 minutes', language: 'Instrumental', booking: 'https://feverup.com/m/739151/en' },
    },
    {
      id: 'c-x3', interest: 'art', day: 'sun', time: '11:00', place: 'van-gogh', kind: 'event', replaces: ['c-u2', 'c-u3'],
      leg: { mode: 'tram', how: 'Tram 2 or 24 to Museumplein (≈15 min)', minutes: 15 },
      title: 'Whistler’s last day at the Van Gogh Museum',
      why: '“Whistler. Dandy and Disruptor” closes this very day: his misty river Nocturnes are the painting world’s answer to a January evening on the canals. The Van Gogh collection comes with it.',
      costs: [c(52, 'culture', 'published', '2 × €26 (2027 price)')],
      tip: 'Final day, timed tickets: book the 11:00 slot now. This replaces A’DAM Lookout and the drink at the Eye.',
      event: { what: 'Whistler. Dandy and Disruptor + the Van Gogh collection', when: 'Sunday 10 Jan · last day of the exhibition', language: 'English captions', booking: 'https://tickets.vangoghmuseum.nl/en/whistler/summary' },
    },
    {
      id: 'c-x4', interest: 'art', parent: 'c-x3', day: 'sun', time: '13:30', place: 'hotel-estherea', kind: 'stay', quiet: true, replaces: ['c-u4'],
      leg: { mode: 'tram', how: 'Tram 2 back to the centre (≈15 min)', minutes: 15 },
      title: 'Collect your bags', why: 'Pick up your luggage before the walk to the station.', costs: [],
    },
  ],

  special: [
    {
      id: 's-h1', interest: 'history', day: 'fri', time: '11:00', place: 'anne-frank', kind: 'event', replaces: ['s-f4'],
      title: 'The Anne Frank House',
      why: 'The hiding place itself, with the 30-minute introductory programme in English on the wider war. Done before lunch, and the Westerkerk, where Rembrandt lies, is right next door.',
      costs: [c(50, 'culture', 'published', '2 × (€17 ticket + €8 introductory programme), 2027 prices')],
      tip: 'Online only, released on Tuesdays at 10:00 six weeks ahead: check from 17 November. They sell out fast. Replaces Huis Marseille (keep it for another day: it’s open until 18:00).',
      event: { what: 'Introductory programme (30 min) + the house and the Secret Annex', when: 'Friday 8 Jan · 11:00 · about 1.5 hours', language: 'Programme and audio tour in English', booking: 'https://www.annefrank.org/en/museum/tickets/' },
    },
    {
      id: 's-x1', interest: 'music', day: 'fri', time: '22:45', place: 'cafe-alto', kind: 'event', replaces: ['s-f12'],
      title: 'Late jazz at Café Alto',
      why: 'After the orchestra, a tiny dark jazz café off the Leidseplein with live music every night. One drink at the bar, then a 12-minute walk home along the canals.',
      costs: [c(20, 'culture', 'estimate', 'drinks; some nights a €5–10 cover')],
      event: { what: 'Live jazz, every night of the year', when: 'Music from about 21:30 until late', language: 'Instrumental', booking: 'https://amsterdamnow.com/en/culture/jazz-cafe-alto' },
    },
    {
      id: 's-x2', interest: 'art', day: 'sat', time: '14:00', place: 'stedelijk', kind: 'event', replaces: ['s-s4', 's-s5', 's-s6'],
      title: 'Yayoi Kusama at the Stedelijk',
      why: 'The great Kusama retrospective, in its final week. Stepping into an infinity room together, mirrors and lights in every direction, is something you will both remember.',
      costs: [c(65, 'culture', 'published', '2 × €32.50 timed ticket')],
      tip: 'Autumn weekends sold out weeks ahead: book a 14:00 slot as soon as you can. This replaces the Albert Cuyp market.',
      event: { what: 'Yayoi Kusama retrospective (until 17 January)', when: 'Saturday 9 Jan · book a 14:00 slot · open 10:00–18:00', language: 'Visual, no language needed', booking: 'https://www.stedelijk.nl/en/tickets-kusama-en' },
    },
    {
      id: 's-x3', interest: 'art', parent: 's-x2', day: 'sat', time: '15:45', place: 'bloemenmarkt', kind: 'birthday', quiet: true,
      title: 'Tulips for her', why: 'Greenhouse tulips from the floating market: an armful for the apartment.', planB: 'The flower stalls are covered.',
      costs: [c(15, 'treats', 'estimate', 'a large bunch of tulips')], tip: 'Mon–Sat until 17:30.',
    },
    {
      id: 's-x4', interest: 'art', parent: 's-x2', day: 'sat', time: '16:15', place: 'hotel-ambassade', kind: 'stay', quiet: true,
      title: 'Rest & get ready', why: 'Watch the canal turn blue at 16:48.', costs: [],
    },
    {
      id: 's-x5', interest: 'art', day: 'sun', time: '12:15', place: 'van-gogh', kind: 'event', replaces: ['s-u3'],
      title: 'Whistler’s last day at the Van Gogh Museum',
      why: 'Next door to the Concertgebouw, on the exhibition’s final day: Whistler’s misty Nocturnes, then a few minutes with Van Gogh before the train.',
      costs: [c(52, 'culture', 'published', '2 × €26 (2027 price)')],
      tip: 'Timed tickets: book the 12:15 slot. This replaces the Vondelpark walk.',
      event: { what: 'Whistler. Dandy and Disruptor + the Van Gogh collection', when: 'Sunday 10 Jan · last day of the exhibition', language: 'English captions', booking: 'https://tickets.vangoghmuseum.nl/en/whistler/summary' },
    },
    {
      id: 's-x6', interest: 'comedy', day: 'sat', time: '22:15', place: 'boom-chicago', kind: 'event', replaces: ['s-s9'],
      leg: { mode: 'taxi', how: 'Taxi from the Amstel to the Rozengracht' },
      title: 'Stand-up in English at Boom Chicago',
      why: 'Instead of the nightcap: four stand-ups in Boom Chicago’s small upstairs theatre, then a 15-minute walk home through the Nine Streets.',
      costs: [c(50, 'culture', 'estimate', '~€24.60 pp via resellers; Boom doesn’t publish prices')],
      tip: 'Book early: capacity already looked thin in November. Upstairs theatre, stairs only.',
      event: { what: 'The Comedy Embassy: four stand-up comedians', when: 'Saturday 9 Jan · 22:15–00:00', language: 'In English', booking: 'https://www.boomchicago.nl/shows' },
    },
  ],
}

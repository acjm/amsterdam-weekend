import { P } from './photoLibrary.ts'
import type { Place } from './types.ts'

/** Coordinates geocoded from each address with OpenStreetMap Nominatim (Nov 2026). */
const list: Place[] = [
  { id: 'centraal', name: 'Amsterdam Centraal', area: 'Centrum', address: 'Stationsplein, 1012 AB', lat: 52.3789, lng: 4.89787, website: 'https://www.ns.nl/en', photo: P.centraal },
  { id: 'hotel-dehallen', name: 'Your Airbnb', area: 'Assumed base · Oud-West', address: 'around Bellamyplein, Oud-West', lat: 52.367542, lng: 4.868339, useCoords: true, photo: P.baseOudWest },
  { id: 'hotel-estherea', name: 'Your Airbnb', area: 'Assumed base · western canal ring', address: 'around the Singel and the Nine Streets', lat: 52.370554, lng: 4.888567, useCoords: true, photo: P.baseSingel },
  { id: 'hotel-ambassade', name: 'Your Airbnb', area: 'Assumed base · Herengracht', address: 'around the Herengracht and the Nine Streets', lat: 52.369374, lng: 4.887183, useCoords: true, photo: P.baseHerengracht },

  { id: 'lot61', name: 'Lot Sixty One Coffee', area: 'Oud-West', address: 'Kinkerstraat 112, 1053 ED', lat: 52.366815, lng: 4.870312, website: 'https://www.iamsterdam.com/uit/agenda/eten-en-drinken/cafes-en-bars/lot-sixty-one', photo: P.kinkerstraat },
  { id: 'jordaan-canals', name: 'Bloemgracht & Egelantiersgracht', area: 'Jordaan', address: 'Egelantiersgracht, 1015 Amsterdam', lat: 52.376455, lng: 4.882859, photo: P.egelantiersgracht, fallback: P.bloemgracht },
  { id: 'cafe-de-prins', name: 'Café de Prins', area: 'Jordaan · Prinsengracht', address: 'Prinsengracht 124, 1015 EA', lat: 52.376146, lng: 4.884008, website: 'https://deprins.nl', photo: P.prinsengracht124 },
  { id: 'westerkerk', name: 'Westerkerk', area: 'Canal ring · Prinsengracht', address: 'Prinsengracht 279, 1016 GW', lat: 52.374526, lng: 4.883498, website: 'https://westerkerk.nl', photo: P.westerkerk },
  { id: 'nine-streets', name: 'The Nine Streets', area: 'De 9 Straatjes', address: 'Wolvenstraat, 1016 Amsterdam', lat: 52.370222, lng: 4.885867, website: 'https://www.de9straatjes.nl', photo: P.prinsengrachtDusk },
  { id: 'begijnhof', name: 'Begijnhof', area: 'Centrum · Spui', address: 'Begijnhof (entrance from the Spui), 1012 WT', lat: 52.369296, lng: 4.889605, website: 'https://amsterdamoudestad.nl/en/places-of-interest/begijnhof', photo: P.begijnhof },
  { id: 'van-stapele', name: 'Van Stapele Koekmakerij', area: 'Centrum · Rokin', address: 'Rokin 17, 1012 KK', lat: 52.371979, lng: 4.893365, website: 'https://vanstapele.com/en', photo: P.rokin },
  { id: 'light-walk', name: 'Amsterdam Light Festival walk', area: 'Start: Waterlooplein / Amstel', address: 'Waterlooplein, 1011 NZ', lat: 52.368445, lng: 4.901786, website: 'https://amsterdamlightfestival.com/en/walk', photo: P.lfHeart, fallback: P.lfCarre },
  { id: 'foodhallen', name: 'Foodhallen', area: 'Oud-West · De Hallen', address: 'Hannie Dankbaarpassage 16, 1053 RT', lat: 52.366827, lng: 4.868333, website: 'https://www.foodhallen.nl/amsterdam/', photo: P.foodhallen, fallback: P.deHallen },

  { id: 'noordermarkt', name: 'Noordermarkt farmers’ market', area: 'Jordaan', address: 'Noordermarkt, 1015 NA', lat: 52.379741, lng: 4.886221, website: 'https://amsterdamoudestad.nl/en/places-of-interest/markets', photo: P.noorderkerk },
  { id: 'winkel43', name: 'Winkel 43', area: 'Jordaan · Noordermarkt', address: 'Noordermarkt 43, 1015 NA', lat: 52.379084, lng: 4.886234, website: 'https://www.winkel43.nl/', photo: P.winkel43, fallback: P.pieWithCream },
  { id: 'museumplein', name: 'Rijksmuseum passage & Museumplein', area: 'Museumkwartier', address: 'Museumstraat 1, 1071 XX', lat: 52.35905, lng: 4.88395, website: 'https://www.rijksmuseum.nl/en', photo: P.rijksIce },
  { id: 'rijksmuseum', name: 'Rijksmuseum', area: 'Museumkwartier', address: 'Museumstraat 1, 1071 XX', lat: 52.359663, lng: 4.884279, website: 'https://www.rijksmuseum.nl/en', booking: 'https://www.rijksmuseum.nl/en/tickets', photo: P.rijksHall, fallback: P.rijksLibrary },
  { id: 'vondelpark', name: 'Vondelpark', area: 'Oud-Zuid', address: 'Vondelpark, 1071 AA', lat: 52.361078, lng: 4.875003, photo: P.vondelFrozen, fallback: P.vondelWillow },
  { id: 'albert-cuyp', name: 'Albert Cuyp market', area: 'De Pijp', address: 'Albert Cuypstraat (Rudi’s stall opposite no. 182), 1073 BL', lat: 52.355851, lng: 4.895021, website: 'https://albertcuyp-markt.amsterdam/', photo: P.stroopwafel, fallback: P.albertCuyp },
  { id: 'cradam', name: 'Café-Restaurant Amsterdam', area: 'Westerpark', address: 'Watertorenplein 6, 1051 PA', lat: 52.38422, lng: 4.868214, website: 'https://cradam.nl/en', booking: 'https://live.tebi.co/ecom/reservations/746773_ec4c4c59e4ba5c12cbb71438714fbb281b631a2d6a832aaec20076e9b938b4dc', photo: P.cradam },

  { id: 'breakfast-club', name: 'The Breakfast Club West', area: 'Oud-West', address: 'Bellamystraat 2-h, 1053 BL', lat: 52.367554, lng: 4.867425, website: 'https://www.thebreakfastclub.nl', photo: P.bellamystraat },
  { id: 'eye', name: 'Eye Filmmuseum', area: 'Noord · across the IJ', address: 'IJpromenade 1, 1031 KT', lat: 52.384335, lng: 4.900812, website: 'https://www.eyefilm.nl/en/visit', photo: P.eye },
  { id: 'oba', name: 'OBA Oosterdok, top floor', area: 'Oosterdok', address: 'Oosterdokskade 143, 1011 DL', lat: 52.376246, lng: 4.908198, website: 'https://www.oba.nl', photo: P.oba },

  { id: 'laatste-kruimel', name: 'De Laatste Kruimel', area: 'Centrum', address: 'Langebrugsteeg 4, 1012 GB', lat: 52.369263, lng: 4.892984, photo: P.langebrugsteeg },
  { id: 'wynand-fockink', name: 'Wynand Fockink tasting room', area: 'Centrum · behind the Dam', address: 'Pijlsteeg 31, 1012 HH', lat: 52.37232, lng: 4.8953, website: 'https://wynand-fockink.nl', photo: P.wynand },
  { id: 'stromma', name: 'Light Festival cruise (Stromma)', area: 'Damrak, pier 4', address: 'Damrak, 1012 LJ', lat: 52.376305, lng: 4.896901, website: 'https://www.stromma.com/en-nl/amsterdam/amsterdam-light-festival/amsterdam-light-festival-cruise', booking: 'https://amsterdamlightfestival.com/en/cruise', photo: P.lfRainbow, fallback: P.lfButterflies },
  { id: 'van-kerkwijk', name: 'Café-Restaurant Van Kerkwijk', area: 'Centrum · Nes', address: 'Nes 41, 1012 KC', lat: 52.37154, lng: 4.893708, website: 'https://www.vankerkwijk.com/en/', photo: P.nes41 },
  { id: 'cafe-hoppe', name: 'Café Hoppe', area: 'Spui', address: 'Spui 18–20, 1012 XA', lat: 52.368775, lng: 4.888615, website: 'https://cafehoppe.com', photo: P.hoppe },
  { id: 'bakers-roasters', name: 'Bakers & Roasters', area: 'De Pijp', address: 'Eerste Jacob van Campenstraat 54, 1072 BH', lat: 52.357317, lng: 4.889868, website: 'https://www.bakersandroasters.com', photo: P.jacobVanCampen },
  { id: 'bloemenmarkt', name: 'Bloemenmarkt', area: 'Singel', address: 'Singel (Koningsplein–Muntplein), 1017 AZ', lat: 52.366908, lng: 4.890757, photo: P.bloemenmarkt },
  { id: 'moeders', name: 'Moeders', area: 'Jordaan · Rozengracht', address: 'Rozengracht 251, 1016 SX', lat: 52.371843, lng: 4.874978, website: 'https://moeders.com', booking: 'https://moeders.com/nl/reserveren', photo: P.rozengracht },
  { id: 't-smalle', name: 'Café ’t Smalle', area: 'Jordaan · Egelantiersgracht', address: 'Egelantiersgracht 12, 1015 RL', lat: 52.376731, lng: 4.884133, website: 'https://t-smalle.nl', photo: P.tSmalleHouse },
  { id: 'cafe-de-jaren', name: 'Café de Jaren', area: 'Centrum · on the Amstel', address: 'Nieuwe Doelenstraat 20, 1012 CP', lat: 52.36806, lng: 4.895347, website: 'https://www.cafedejaren.nl', photo: P.jarenInterior, fallback: P.jarenExterior },
  { id: 'adam-lookout', name: 'A’DAM Lookout', area: 'Noord · across the IJ', address: 'Overhoeksplein 5, 1031 KS', lat: 52.383772, lng: 4.902138, website: 'https://www.adamlookout.com/en/tickets', photo: P.adam },

  { id: 'pluk', name: 'Pluk', area: 'De 9 Straatjes', address: 'Reestraat 19, 1016 DM', lat: 52.372325, lng: 4.883743, website: 'https://www.pluk-amsterdam.com', photo: P.pluk },
  { id: 'huis-marseille', name: 'Huis Marseille, Museum for Photography', area: 'De 9 Straatjes · Keizersgracht', address: 'Keizersgracht 401, 1016 EK', lat: 52.367641, lng: 4.884837, website: 'https://huismarseille.nl/en/visitor-information/', photo: P.marseilleInterior, fallback: P.marseilleExterior },
  { id: 'papeneiland', name: 'Café Papeneiland', area: 'Jordaan · Brouwersgracht', address: 'Prinsengracht 2, 1015 DV', lat: 52.37861, lng: 4.88686, website: 'https://www.papeneiland.nl', photo: P.pieWithCream },
  { id: 'wildschut', name: 'Café Wildschut', area: 'Oud-Zuid · Roelof Hartplein', address: 'Roelof Hartplein 1–3, 1071 TR', lat: 52.353443, lng: 4.882401, website: 'https://www.cafewildschut.nl', booking: 'https://module.lafourchette.com/nl_NL/module/219433-c0abf', photo: P.roelofHartplein },
  { id: 'concertgebouw', name: 'Concertgebouw', area: 'Museumkwartier', address: 'Concertgebouwplein 10, 1071 LN', lat: 52.356425, lng: 4.879492, website: 'https://www.concertgebouw.nl/en/concerts-and-tickets?date=2027-01-08', photo: P.concertgebouwFeatured, fallback: P.concertgebouwNight },
  { id: 'concertgebouw-sun', name: 'Concertgebouw, Recital Hall', area: 'Museumkwartier', address: 'Concertgebouwplein 10, 1071 LN', lat: 52.356425, lng: 4.879492, website: 'https://www.concertgebouw.nl/en/concerts/37899491-fibonacci-quartet-mozart-and-tchaikovsky', photo: P.concertgebouwDay, fallback: P.concertgebouwNight },
  { id: 'cafe-bern', name: 'Café Bern', area: 'Nieuwmarkt', address: 'Nieuwmarkt 9, 1011 JR', lat: 52.372519, lng: 4.900973, website: 'https://www.cafebern.com', photo: P.nieuwmarkt9, fallback: P.waag },
  { id: 'sluyswacht', name: 'Café de Sluyswacht', area: 'Oude Schans', address: 'Jodenbreestraat 1, 1011 NG', lat: 52.369856, lng: 4.901685, website: 'https://sluyswacht.nl', photo: P.sluyswacht },
  { id: 'americain', name: 'Café Américain', area: 'Leidseplein', address: 'Leidseplein 28, 1017 PT', lat: 52.363812, lng: 4.881358, website: 'https://www.claytonhotels.com/amsterdam/cafe-americain', photo: P.americainInterior, fallback: P.americainExterior },

  // Cultural add-ons
  { id: 'boom-chicago', name: 'Boom Chicago', area: 'Jordaan · Rozengracht', address: 'Rozengracht 117, 1016 LV', lat: 52.372808, lng: 4.879009, website: 'https://www.boomchicago.nl/shows', photo: P.boom, fallback: P.boomFront },
  { id: 'posthoornkerk', name: 'Posthoornkerk', area: 'Haarlemmerbuurt', address: 'Haarlemmerstraat 124–126, 1013 EX', lat: 52.381277, lng: 4.890609, website: 'https://feverup.com/en/amsterdam/candlelight', photo: P.posthoornkerk },
  { id: 'van-gogh', name: 'Van Gogh Museum', area: 'Museumplein', address: 'Museumplein 6, 1071 DJ', lat: 52.357925, lng: 4.881323, website: 'https://www.vangoghmuseum.nl/en', booking: 'https://tickets.vangoghmuseum.nl/en/whistler/summary', photo: P.vanGogh, fallback: P.vanGoghDay },
  { id: 'oude-kerk', name: 'Oude Kerk', area: 'Centrum · Oude Zijde', address: 'Oudekerksplein 23, 1012 GX', lat: 52.374362, lng: 4.898073, website: 'https://www.oudekerk.nl/en/opening-hours-admission-prices/40784', photo: P.oudeKerk },
  { id: 'stedelijk', name: 'Stedelijk Museum', area: 'Museumplein', address: 'Museumplein 10, 1071 DJ', lat: 52.3579, lng: 4.87986, website: 'https://www.stedelijk.nl/en/tickets-kusama-en', photo: P.stedelijk, fallback: P.stedelijkDay },
  { id: 'concertgebouw-recital', name: 'Concertgebouw, Recital Hall', area: 'Museumkwartier', address: 'Concertgebouwplein 10, 1071 LN', lat: 52.356425, lng: 4.879492, website: 'https://www.concertgebouw.nl/en/concerts/38255289-nicolas-van-poucke-plays-beethoven-and-chopin', photo: P.recitalHall, fallback: P.concertgebouwNight },
  { id: 'cafe-alto', name: 'Jazz Café Alto', area: 'Leidseplein', address: 'Korte Leidsedwarsstraat 115, 1017 PX', lat: 52.363511, lng: 4.884518, website: 'https://amsterdamnow.com/en/culture/jazz-cafe-alto', photo: P.altoStreet },

  // War & history
  { id: 'verzetsmuseum', name: 'Verzetsmuseum', area: 'Plantage', address: 'Plantage Kerklaan 61, 1018 CX', lat: 52.367808, lng: 4.912728, website: 'https://www.verzetsmuseum.org/en', booking: 'https://tickets.verzetsmuseum.org/en/tickets', photo: P.verzets, fallback: P.verzetsInterior },
  { id: 'anne-frank', name: 'Anne Frank House', area: 'Canal ring · Prinsengracht', address: 'Westermarkt 20, 1016 DK', lat: 52.374936, lng: 4.884317, website: 'https://www.annefrank.org/en/museum/tickets/', photo: P.anneFrank, fallback: P.anneFrankHouse },
  { id: 'scheepvaart', name: 'Het Scheepvaartmuseum', area: 'Oostelijke Eilanden', address: 'Kattenburgerplein 1, 1018 KK', lat: 52.372005, lng: 4.914953, website: 'https://hetscheepvaartmuseum.com/visit/opening-hours-and-admission', photo: P.vocShip, fallback: P.scheepvaart },

  // Evening dinners by plan
  { id: 'struisvogel', name: 'De Struisvogel', area: 'Canal ring · Keizersgracht', address: 'Keizersgracht 312, 1016 EX', lat: 52.370435, lng: 4.884282, website: 'https://www.restaurantdestruisvogel.nl/', booking: 'https://guestplan.io/?i=750eee69c3e45e461b2d3d3bdef24d235e7b0012', photo: P.struisvogel },
  { id: 'keyzer', name: 'Brasserie Keyzer', area: 'Museumkwartier · next to the Concertgebouw', address: 'Van Baerlestraat 96, 1071 BB', lat: 52.356813, lng: 4.879209, website: 'https://brasseriekeyzer.nl/menu/', photo: P.concertgebouwKeyzer },
  { id: 'sampurna', name: 'Sampurna', area: 'Singel · by the flower market', address: 'Singel 498, 1017 AX', lat: 52.366857, lng: 4.890246, website: 'https://www.sampurna.com/sampurna-singel/menu/', photo: P.sampurnaMarket },
  { id: 'toscanini', name: 'Toscanini', area: 'Jordaan · Lindengracht', address: 'Lindengracht 75, 1015 KD', lat: 52.380166, lng: 4.885282, website: 'https://restauranttoscanini.nl/', photo: P.lindengracht },
  { id: 'rem', name: 'REM', area: 'Houthaven · on the IJ', address: 'Haparandadam 45-2, 1013 AK', lat: 52.398345, lng: 4.883752, website: 'https://rem.amsterdam/', photo: P.rem },

  // Birthday candidates not in any day plan
  { id: 'reiger', name: 'Café de Reiger', area: 'Jordaan · Nieuwe Leliestraat', address: 'Nieuwe Leliestraat 34, 1015 ST', lat: 52.375744, lng: 4.882617, website: 'https://dereigeramsterdam.nl', photo: P.reiger },
  { id: 'bistro-amsterdam', name: 'Bistro Amsterdam (formerly Bij Ons)', area: 'Canal ring · Prinsengracht', address: 'Prinsengracht 287H, 1016 GW', lat: 52.373797, lng: 4.883398, website: 'https://www.bistroamsterdam.nl', booking: 'https://www.bistroamsterdam.nl/nl/reserveren', photo: P.westerkerk },
  { id: 'dignita', name: 'Dignita Hoftuin', area: 'Plantage · Nieuwe Herengracht', address: 'Nieuwe Herengracht 18a, 1018 DP', lat: 52.365633, lng: 4.904509, website: 'https://dignita-restaurant.com/', photo: P.nieuweHerengracht },
]

export const places: Record<string, Place> = Object.fromEntries(list.map((p) => [p.id, p]))

export function place(id: string): Place {
  const p = places[id]
  if (!p) throw new Error(`Unknown place ${id}`)
  return p
}

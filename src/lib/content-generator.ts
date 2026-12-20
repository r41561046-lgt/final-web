/**
 * Deterministic, original content generator for Radhe Krishna Cab.
 * Every route gets unique wording — no copied content from any reference site.
 * Prices, distances and city names are never invented — only passed-in values are used.
 */

export interface RouteContentInput {
  originCity: string
  destinationCity: string
  distanceKm: number | null
  vehicles: Array<{ name: string }>
  slug: string
}

export interface GeneratedContent {
  seoTitle: string
  seoDescription: string
  seoKeywords: string
  routeDescription: string
  travelGuide: string
  whyChooseUs: Array<{ title: string; desc: string }>
  faqItems: Array<{ q: string; a: string }>
  highlights: string[]
}

function hashStr(s: string): number {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) | 0
  return Math.abs(h)
}
function pick<T>(arr: T[], n: number): T { return arr[n % arr.length] }

export function generateRouteContent(input: RouteContentInput): GeneratedContent {
  const { originCity: o, destinationCity: d, distanceKm, vehicles } = input
  const seed = hashStr(`${o}::${d}`)

  const vehicleNames = vehicles.length > 0 ? vehicles.map(v => v.name) : ['Sedan', 'SUV']
  const vList = vehicleNames.join(', ')
  const km = distanceKm ? `${distanceKm} km` : 'the route'
  const ph = '+91 97230 97832'

  // ── SEO Title — 6 variants, each route gets one deterministically ─────────
  const seoTitle = pick([
    `${o} to ${d} Taxi Booking | One Way Cab | Radhe Krishna Cab`,
    `${o} to ${d} One Way Taxi | Book Now | Radhe Krishna Cab`,
    `${o} to ${d} Cab Service | ${km} | Radhe Krishna Cab`,
    `Book ${o} to ${d} Taxi | Fixed Fare | Radhe Krishna Cab`,
    `${o} to ${d} One Way Cab Booking | Radhe Krishna Cab`,
    `${o} to ${d} Taxi | Best Price Guaranteed | Radhe Krishna Cab`,
  ], seed)

  // ── SEO Description — 6 variants ─────────────────────────────────────────
  const seoDescription = pick([
    `Book a safe, comfortable one-way taxi from ${o} to ${d}. Approx. ${km}. Choose from ${vList}. No hidden charges, 24/7 support. Radhe Krishna Cab.`,
    `Travelling from ${o} to ${d}? Get a fixed-fare cab for ${km}. AC vehicles: ${vList}. Instant booking. Call ${ph}.`,
    `${o} to ${d} outstation cab — ${km}. Sedan, SUV & Premium options. Transparent pricing, verified drivers. Book now with Radhe Krishna Cab.`,
    `Need a cab from ${o} to ${d}? Distance: ${km}. Vehicles: ${vList}. One-way fare only — no return charges. Radhe Krishna Cab Gujarat.`,
    `Radhe Krishna Cab offers reliable ${o} to ${d} taxi at fixed fares. ${km} covered in comfort. Vehicles: ${vList}. Book online or call ${ph}.`,
    `Affordable ${o} to ${d} taxi for ${km}. Choose ${vList}. No surge pricing. Professional drivers. 24/7 bookings — Radhe Krishna Cab.`,
  ], seed + 1)

  // ── SEO Keywords ──────────────────────────────────────────────────────────
  // Comprehensive alternate name / misspelling map
  const CITY_ALT: Record<string, string[]> = {
    'Ahmedabad':   ['Ahemdabad', 'Ahmadabad', 'Amdavad', 'Ahmdabad'],
    'Vadodara':    ['Baroda', 'Vadodra', 'Badodara'],
    'Surat':       ['Surt', 'Suratt', 'Soorat'],
    'Bhavnagar':   ['Bhavanagar', 'Bhavnager', 'Bhawnagar'],
    'Rajkot':      ['Rajkott', 'Rajkote'],
    'Mumbai':      ['Bombay', 'Mumabi'],
    'Pune':        ['Poona'],
    'Bengaluru':   ['Bangalore', 'Banglore', 'Bengalore'],
    'Chennai':     ['Madras'],
    'Kolkata':     ['Calcutta'],
    'Dwarka':      ['Dwaraka', 'Dwarika'],
    'Junagadh':    ['Junagarh', 'Junagad'],
    'Bharuch':     ['Broach', 'Bharuach'],
    'Gandhinagar': ['Gandhi Nagar'],
    'Jamnagar':    ['Jamnagr'],
    'Morbi':       ['Morbhi'],
    'Mehsana':     ['Mahesana', 'Mehshana'],
    'Anand':       ['Aanand'],
    'Nadiad':      ['Nadiyadh'],
    'Surendranagar': ['Surendra Nagar', 'Wadhwan'],
    'Patan':       ['Patann'],
    'Navsari':     ['Navsary'],
    'Valsad':      ['Bulsar'],
    'Palanpur':    ['Palanpurr'],
    'Godhra':      ['Godhraa'],
    'Vapi':        ['Vapii'],
    'Ankleshwar':  ['Ankleshwar', 'Anklesvar'],
    'Botad':       ['Botadh'],
    'Amreli':      ['Amrely'],
    'Porbandar':   ['Porbander'],
    'Veraval':     ['Verawall'],
    'Deesa':       ['Disa'],
    'Modasa':      ['Modhasa'],
    'Visnagar':    ['Vishnagar'],
    'Unjha':       ['Unja'],
    'Sidhpur':     ['Siddhpur'],
    'Kadi':        ['Kaadi'],
    'Kalol':       ['Kaall'],
    'Halvad':      ['Halvadh'],
    'Dhrangadhra': ['Dhrangadhara'],
    'Wankaner':    ['Wankanair'],
    'Gondal':      ['Gondall'],
    'Jetpur':      ['Jetpurr'],
    'Dhoraji':     ['Dhorajee'],
    'Upleta':      ['Upletta'],
    'Diu':         ['Deev'],
    'Mandvi':      ['Mandvy'],
    'Mundra':      ['Mundhra'],
    'Gandhidham':  ['Gandhi Dham'],
    'Bhuj':        ['Bhujj'],
    'Anjar':       ['Anjaar'],
    'Rapar':       ['Rappar'],
    'Mahuva':      ['Mahuvaa'],
    'Palitana':    ['Palitaana'],
    'Talaja':      ['Talajaa'],
    'Dhandhuka':   ['Dhandhukaa'],
    'Bagasara':    ['Bagasraa'],
    'Limbdi':      ['Limbdee'],
    'Muli':        ['Mulee'],
    'Chotila':     ['Chotilla'],
    'Jasdan':      ['Jasdann'],
    'Tankara':     ['Tankaraa'],
    'Morvi':       ['Morvee'],
    'Dasada':      ['Dasadaa'],
    'Zinzuwada':   ['Zinzuwadaa'],
    'Dhrol':       ['Dhroll'],
    'Kalavad':     ['Kalavadh'],
    'Lalpur':      ['Lalpurr'],
    'Jam Khambhalia': ['Jamnagar Rural'],
    'Khambhat':    ['Cambay'],
    'Anklav':      ['Anklaav'],
    'Borsad':      ['Borsaad'],
    'Petlad':      ['Petladh'],
    'Tarapur':     ['Tarapurr'],
    'Kapadvanj':   ['Kapadwanj'],
    'Bayad':       ['Bayadh'],
    'Himatnagar':  ['Himmatnagar'],
    'Khedbrahma':  ['Khed Brahma'],
    'Vadnagar':    ['Vadnagaar'],
    'Visavadar':   ['Visavaadar'],
    'Mangrol':     ['Mangroll'],
    'Una':         ['Unaa'],
    'Kodinar':     ['Kodinaar'],
    'Sutrapada':   ['Sutrapadaa'],
    'Talala':      ['Talalaa'],
    'Sasan Gir':   ['Gir Forest', 'Sasangir'],
    'Rajula':      ['Rajulaa'],
    'Lathi':       ['Lathee'],
    'Jafrabad':    ['Jafraabad'],
    'Shihor':      ['Sihor'],
    'Ghogha':      ['Ghogaa'],
    'Alang':       ['Aalang'],
    'Vallabhipur': ['Vallabhi'],
    'Songadh':     ['Songadhh'],
    'Vyara':       ['Vyaraa'],
    'Mandvi (Surat)': ['Mandvii'],
    'Pardi':       ['Pardee'],
    'Umbergaon':   ['Umbargaon'],
    'Dharampur':   ['Dharampurr'],
    'Ahwa':        ['Ahwaa'],
    'Dang':        ['Dangs'],
    'Nandurbar':   ['Nandurbarr'],
    'Shahada':     ['Shahadaa'],
    'Chopda':      ['Chopdaa'],
    'Sindkheda':   ['Sindkheda'],
    'Bhusawal':    ['Bhusawall'],
    'Niphad':      ['Niphadh'],
    'Lasalgaon':   ['Lasalgoan'],
    'Yeola':       ['Yeolaah'],
    'Nashik':      ['Nasik', 'Nashikk'],
    'Jalgaon':     ['Jalgaonnh'],
    'Dhule':       ['Dhulee'],
    'Malegaon':    ['Malegoanh'],
    'Shirdi':      ['Shirdee', 'Shirdhee'],
    'Aurangabad':  ['Chhatrapati Sambhajinagar', 'Aurangabadh'],
    'Delhi':       ['New Delhi', 'Dilli'],
    'Jaipur':      ['Jaipurr', 'Pink City'],
    'Agra':        ['Agraa'],
    'Udaipur':     ['Udaipurr', 'Lake City'],
    'Jodhpur':     ['Jodhpurr', 'Blue City'],
    'Jaisalmer':   ['Jaisalmerr', 'Golden City'],
    'Ajmer':       ['Ajmerr'],
    'Pushkar':     ['Pushkarr'],
    'Bikaner':     ['Bikanerr'],
    'Kota':        ['Kotah'],
  }

  const oAlts = CITY_ALT[o] ?? []
  const dAlts = CITY_ALT[d] ?? []
  const oAlt1 = oAlts[0] ?? null
  const dAlt1 = dAlts[0] ?? null

  // Core keywords — matches the 4-pattern structure from the SEO keywords file
  const coreKeywords: string[] = [
    // Primary patterns (these match the txt file: Cab Service / Taxi Booking / One Way Cab / Outstation Taxi)
    `${o} to ${d} Cab Service`,
    `${o} to ${d} Taxi Booking`,
    `${o} to ${d} One Way Cab`,
    `${o} to ${d} Outstation Taxi`,
    // Reverse direction
    `${d} to ${o} Cab Service`,
    `${d} to ${o} Taxi Booking`,
    `${d} to ${o} One Way Cab`,
    `${d} to ${o} Outstation Taxi`,
    // Additional service variants
    `${o} to ${d} taxi`,
    `${o} to ${d} cab`,
    `${o} to ${d} taxi service`,
    `${o} to ${d} cab service`,
    `${o} to ${d} one way taxi`,
    `${d} to ${o} taxi`,
    `${d} to ${o} cab`,
    // Price/fare keywords
    `${o} to ${d} taxi fare`,
    `${o} to ${d} cab fare`,
    `${o} to ${d} taxi price`,
    `${o} to ${d} cab price`,
    `${o} to ${d} fare`,
    `${d} to ${o} taxi fare`,
    // Booking action keywords
    `book ${o} to ${d} cab`,
    `book ${o} to ${d} taxi`,
    `${o} to ${d} cab booking`,
    `${o} to ${d} taxi booking online`,
    `${o} to ${d} cab booking online`,
    // Comfort/feature keywords
    `${o} to ${d} AC cab`,
    `${o} to ${d} AC taxi`,
    `${o} to ${d} comfortable taxi`,
    // Value keywords
    `${o} to ${d} cheap taxi`,
    `${o} to ${d} affordable cab`,
    `${o} to ${d} best cab`,
    `${o} to ${d} lowest fare cab`,
    // Specific service types
    `${o} to ${d} outstation cab`,
    `${o} to ${d} intercity taxi`,
    `${o} to ${d} point to point cab`,
    `${o} to ${d} drop taxi`,
    // Brand keyword
    `Radhe Krishna Cab ${o} to ${d}`,
    // City-only keywords
    `taxi service ${o}`,
    `cab service ${o}`,
    `${o} outstation taxi`,
    `${o} taxi booking`,
    `best cab service ${o}`,
  ]

  // Airport / Railway / Tourist keywords for origin city
  const cityServiceKeywords: string[] = [
    `${o} airport taxi to ${d}`,
    `${o} railway station cab to ${d}`,
    `${d} airport taxi from ${o}`,
    `${d} railway station cab from ${o}`,
  ]

  // Alternate name / misspelling variants
  const altKeywords: string[] = [
    ...(oAlt1 ? [
      `${oAlt1} to ${d} Cab Service`,
      `${oAlt1} to ${d} Taxi Booking`,
      `${oAlt1} to ${d} One Way Cab`,
      `${oAlt1} to ${d} taxi`,
      `${oAlt1} to ${d} cab`,
    ] : []),
    ...(dAlt1 ? [
      `${o} to ${dAlt1} Cab Service`,
      `${o} to ${dAlt1} Taxi Booking`,
      `${o} to ${dAlt1} One Way Cab`,
      `${o} to ${dAlt1} taxi`,
      `${o} to ${dAlt1} cab`,
    ] : []),
    ...(oAlt1 && dAlt1 ? [
      `${oAlt1} to ${dAlt1} taxi`,
      `${oAlt1} to ${dAlt1} cab`,
      `${oAlt1} to ${dAlt1} Cab Service`,
    ] : []),
    // Extra alternate names if present
    ...(oAlts.slice(1, 3).flatMap(alt => [`${alt} to ${d} taxi`, `${alt} to ${d} cab`])),
    ...(dAlts.slice(1, 3).flatMap(alt => [`${o} to ${alt} taxi`, `${o} to ${alt} cab`])),
  ]

  const seoKeywords = [...coreKeywords, ...cityServiceKeywords, ...altKeywords].join(', ')

  // ── Route Description — 8 fully original variants ─────────────────────────
  const intros = [
    `Looking for a stress-free way to travel from ${o} to ${d}?`,
    `Planning your journey from ${o} to ${d}?`,
    `The road between ${o} and ${d} is one of the most travelled intercity corridors in the region.`,
    `${o} and ${d} are connected by well-maintained highways, making the drive comfortable.`,
    `Whether you're travelling for business, a family visit, or a leisure trip, the ${o} to ${d} route is a practical and popular choice.`,
    `Getting from ${o} to ${d} by road is a convenient and reliable option for travellers across Gujarat.`,
    `The ${o} to ${d} cab journey covers ${km} and passes through some of Gujarat's finest highway stretches.`,
    `Intercity travel from ${o} to ${d} is made simple and affordable with Radhe Krishna Cab.`,
  ]
  const bodies = [
    `Radhe Krishna Cab makes it simple. We offer a dedicated one-way taxi service covering approximately ${km}, with AC vehicles, professional drivers, and fixed pricing — so there are no surprises at the end of your trip.`,
    `With Radhe Krishna Cab, you get a confirmed vehicle, a verified driver, and a fixed one-way fare. You pay only for the distance from ${o} to ${d} — no return leg, no hidden costs.`,
    `Our one-way cab service on this route ensures you travel in comfort with an AC vehicle of your choice. All pricing is disclosed upfront before you book.`,
    `Radhe Krishna Cab connects both cities with reliable, on-time service. Choose from ${vList}, confirm your fare upfront, and travel without worrying about meter-based billing or surge pricing.`,
    `We cover this route daily, with vehicles cleaned and serviced before each trip. Your driver is familiar with the roads and will ensure you reach ${d} safely and on schedule.`,
    `Our fleet for the ${o}–${d} route includes ${vList}. Every journey comes with a fixed price, an experienced driver, and 24/7 phone support — so you're always in safe hands.`,
    `From the moment you book to the moment you arrive in ${d}, our team ensures a smooth experience. Fixed fares, tracked vehicles, and courteous drivers set us apart on this route.`,
    `Radhe Krishna Cab has been serving travellers on the ${o}–${d} corridor with consistent quality. Our pricing is transparent, our drivers are trained, and our vehicles are well-maintained for your comfort.`,
  ]
  const routeDescription = `${pick(intros, seed + 2)} ${pick(bodies, seed + 3)}`

  // ── Travel Guide — 6 variants ─────────────────────────────────────────────
  const travelGuide = pick([
    `For a smooth ${o} to ${d} journey, book your cab at least a few hours in advance. Early booking guarantees vehicle availability and locks in the displayed fare. Keep a copy of your booking reference handy, and save our number ${ph} for any queries on the road.`,
    `When travelling from ${o} to ${d}, confirm your pickup point clearly when booking. Our driver will arrive 10–15 minutes before your scheduled time. All vehicles carry valid insurance and our drivers hold professional licences for your safety.`,
    `The ${o} to ${d} route is best travelled during daytime hours for maximum comfort. Our AC vehicles are equipped to handle the journey in any season. Advance booking also lets you choose your preferred vehicle type — Sedan, SUV, or Premium.`,
    `Heading from ${o} to ${d}? Pack light for ease, and note that our fares include driver charges. There are no additional costs for standard stops along the way. Call ${ph} if you need any help planning your trip.`,
    `For the ${o}–${d} trip, pre-booking your cab is the most reliable way to travel. You receive a confirmed driver's name and contact before your trip begins. Our 24/7 support team is available for rescheduling or last-minute changes.`,
    `Travelling from ${o} to ${d} is convenient with proper planning. Book your cab a day ahead when possible, especially for early morning or late-night departures. Our drivers are experienced and will reach you on time.`,
  ], seed + 4)

  // ── Why Choose Us — 5 items, title + desc ────────────────────────────────
  const whyItems = [
    { title: 'Fixed, Transparent Fares', desc: `The price you see is the price you pay. No meter, no surge, no hidden charges on the ${o} to ${d} route.` },
    { title: 'One-Way Pricing', desc: `You pay only for the trip from ${o} to ${d}. There is no return-leg charge on one-way bookings.` },
    { title: 'Clean, AC Vehicles', desc: `Every vehicle in our fleet is air-conditioned, regularly serviced, and sanitised before each journey.` },
    { title: 'Verified, Professional Drivers', desc: `All Radhe Krishna Cab drivers hold valid licences and undergo background checks for your safety and peace of mind.` },
    { title: `${vList} Available`, desc: `From compact Sedans for solo travellers to spacious Premium SUVs for groups — we have the right vehicle for you.` },
    { title: '24 / 7 Booking Support', desc: `Our team is available round the clock for bookings, rescheduling, and travel queries. Call ${ph} any time.` },
  ]
  // Rotate starting index so each route shows a slightly different order
  const rotated = [...whyItems.slice(seed % 2), ...whyItems.slice(0, seed % 2)]
  const whyChooseUs = rotated.slice(0, 5)

  // ── FAQ — 6 unique, useful questions ─────────────────────────────────────
  const faqItems = [
    {
      q: `What is the one-way taxi fare from ${o} to ${d}?`,
      a: `Please call ${ph} or send a WhatsApp message for the current fare from ${o} to ${d}. Our team shares the exact fare after confirming your pickup, vehicle choice and travel date.`,
    },
    {
      q: `How many kilometres is the ${o} to ${d} road trip?`,
      a: distanceKm
        ? `The road distance from ${o} to ${d} is approximately ${distanceKm} km by the main highway. The exact distance may vary slightly depending on the route taken.`
        : `Contact us at ${ph} for the current road distance between ${o} and ${d}.`,
    },
    {
      q: `Which vehicles can I choose for the ${o} to ${d} cab?`,
      a: `We offer ${vList} for the ${o} to ${d} route. The Sedan suits individuals or couples, while the SUV and Premium SUV are ideal for families or groups with luggage.`,
    },
    {
      q: `Do I have to pay for the return trip if I book a one-way cab from ${o} to ${d}?`,
      a: `No. Our one-way taxi service means you pay only for the ${o} to ${d} journey. There is no charge for the vehicle's return trip.`,
    },
    {
      q: `How do I book a cab from ${o} to ${d} with Radhe Krishna Cab?`,
      a: `You can book by calling ${ph}, sending a WhatsApp message, or filling in the enquiry form on our website. Advance booking is recommended, especially for early morning or peak hours.`,
    },
    {
      q: `Is the cab fare from ${o} to ${d} inclusive of driver charges?`,
      a: `Yes. The quoted fare includes the driver's charges. There are no separate fees for the driver on this route.`,
    },
  ]

  // ── Highlights — short bullet points for schema / UI ──────────────────────
  const highlights = [
    `${km} one-way taxi`,
    `${vehicleNames.length} vehicle option${vehicleNames.length > 1 ? 's' : ''}`,
    'Fixed price — no surge',
    '24/7 booking support',
    'No return-leg charge',
  ]

  return { seoTitle, seoDescription, seoKeywords, routeDescription, travelGuide, whyChooseUs, faqItems, highlights }
}

export function generateRouteSeo(
  originCity: string,
  destinationCity: string,
  distanceKm: number | null,
  slug: string
): { seoTitle: string; seoDescription: string; seoKeywords: string } {
  const r = generateRouteContent({ originCity, destinationCity, distanceKm, vehicles: [], slug })
  return { seoTitle: r.seoTitle, seoDescription: r.seoDescription, seoKeywords: r.seoKeywords }
}

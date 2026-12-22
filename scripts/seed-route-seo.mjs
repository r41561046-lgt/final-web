/**
 * seed-route-seo.mjs
 * Bulk-generates seoTitle, seoDescription, seoKeywords for every route
 * that currently has NULL values, using the same logic as generateRouteContent().
 *
 * Run: node scripts/seed-route-seo.mjs
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// ── Helpers ──────────────────────────────────────────────────────────────────
function hashStr(s) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) | 0
  return Math.abs(h)
}
function pick(arr, n) { return arr[n % arr.length] }

// ── City alternate names (misspellings + local names) ────────────────────────
const CITY_ALT = {
  'Ahmedabad':     ['Ahemdabad','Ahmadabad','Amdavad','Ahmdabad'],
  'Vadodara':      ['Baroda','Vadodra','Badodara'],
  'Surat':         ['Surt','Suratt','Soorat'],
  'Bhavnagar':     ['Bhavanagar','Bhavnager','Bhawnagar'],
  'Rajkot':        ['Rajkott','Rajkote'],
  'Mumbai':        ['Bombay','Mumabi'],
  'Pune':          ['Poona'],
  'Bengaluru':     ['Bangalore','Banglore','Bengalore'],
  'Chennai':       ['Madras'],
  'Kolkata':       ['Calcutta'],
  'Dwarka':        ['Dwaraka','Dwarika'],
  'Junagadh':      ['Junagarh','Junagad'],
  'Bharuch':       ['Broach','Bharuach'],
  'Gandhinagar':   ['Gandhi Nagar'],
  'Jamnagar':      ['Jamnagr'],
  'Morbi':         ['Morbhi','Morvi'],
  'Mehsana':       ['Mahesana','Mehshana'],
  'Anand':         ['Aanand'],
  'Nadiad':        ['Nadiyadh'],
  'Surendranagar': ['Surendra Nagar','Wadhwan'],
  'Patan':         ['Patann'],
  'Navsari':       ['Navsary'],
  'Valsad':        ['Bulsar'],
  'Palanpur':      ['Palanpurr'],
  'Godhra':        ['Godhraa'],
  'Vapi':          ['Vapii'],
  'Ankleshwar':    ['Anklesvar'],
  'Botad':         ['Botadh'],
  'Amreli':        ['Amrely'],
  'Porbandar':     ['Porbander'],
  'Veraval':       ['Verawall'],
  'Deesa':         ['Disa'],
  'Modasa':        ['Modhasa'],
  'Bhuj':          ['Bhujj'],
  'Gandhidham':    ['Gandhi Dham'],
  'Himatnagar':    ['Himmatnagar'],
  'Khambhat':      ['Cambay'],
  'Shihor':        ['Sihor'],
  'Sasan Gir':     ['Gir Forest','Sasangir'],
  'Shirdi':        ['Shirdee'],
  'Nashik':        ['Nasik','Nashikk'],
  'Aurangabad':    ['Chhatrapati Sambhajinagar'],
  'Delhi':         ['New Delhi','Dilli'],
  'Jaipur':        ['Jaipurr','Pink City'],
  'Agra':          ['Agraa'],
  'Udaipur':       ['Lake City','Udaipurr'],
  'Jodhpur':       ['Blue City','Jodhpurr'],
  'Jaisalmer':     ['Golden City','Jaisalmerr'],
  'Ajmer':         ['Ajmerr'],
  'Pushkar':       ['Pushkarr'],
  'Bikaner':       ['Bikanerr'],
  'Kota':          ['Kotah'],
}

function generateSeo(o, d, distanceKm) {
  const seed  = hashStr(`${o}::${d}`)
  const km    = distanceKm ? `${distanceKm} km` : 'the route'
  const ph    = '+91 97230 97832'

  // ── Title ─────────────────────────────────────────────────────────────────
  const seoTitle = pick([
    `${o} to ${d} Taxi Booking | One Way Cab | Radhe Krishna Cab`,
    `${o} to ${d} One Way Taxi | Book Now | Radhe Krishna Cab`,
    `${o} to ${d} Cab Service | ${km} | Radhe Krishna Cab`,
    `Book ${o} to ${d} Taxi | Fixed Fare | Radhe Krishna Cab`,
    `${o} to ${d} One Way Cab Booking | Radhe Krishna Cab`,
    `${o} to ${d} Taxi | Best Price Guaranteed | Radhe Krishna Cab`,
  ], seed)

  // ── Description ───────────────────────────────────────────────────────────
  const seoDescription = pick([
    `Book a safe, comfortable one-way taxi from ${o} to ${d}. Approx. ${km}. No hidden charges, 24/7 support. Radhe Krishna Cab.`,
    `Travelling from ${o} to ${d}? Get a fixed-fare cab for ${km}. AC vehicles, instant booking. Call ${ph}.`,
    `${o} to ${d} outstation cab — ${km}. Transparent pricing, verified drivers. Book now with Radhe Krishna Cab.`,
    `Need a cab from ${o} to ${d}? Distance: ${km}. One-way fare only — no return charges. Radhe Krishna Cab Gujarat.`,
    `Radhe Krishna Cab offers reliable ${o} to ${d} taxi at fixed fares. ${km} covered in comfort. Book online or call ${ph}.`,
    `Affordable ${o} to ${d} taxi for ${km}. No surge pricing. Professional drivers. 24/7 bookings — Radhe Krishna Cab.`,
  ], seed + 1)

  // ── Keywords ──────────────────────────────────────────────────────────────
  const oAlts = CITY_ALT[o] ?? []
  const dAlts = CITY_ALT[d] ?? []
  const oAlt1 = oAlts[0] ?? null
  const dAlt1 = dAlts[0] ?? null

  const keywords = [
    // 4 primary patterns matching the SEO keywords file
    `${o} to ${d} Cab Service`,
    `${o} to ${d} Taxi Booking`,
    `${o} to ${d} One Way Cab`,
    `${o} to ${d} Outstation Taxi`,
    // Reverse direction
    `${d} to ${o} Cab Service`,
    `${d} to ${o} Taxi Booking`,
    `${d} to ${o} One Way Cab`,
    `${d} to ${o} Outstation Taxi`,
    // Service variants
    `${o} to ${d} taxi`,
    `${o} to ${d} cab`,
    `${o} to ${d} taxi service`,
    `${o} to ${d} one way taxi`,
    `${d} to ${o} taxi`,
    `${d} to ${o} cab`,
    // Fare keywords
    `${o} to ${d} taxi fare`,
    `${o} to ${d} cab fare`,
    `${o} to ${d} taxi price`,
    `${o} to ${d} cab price`,
    `${d} to ${o} taxi fare`,
    // Booking keywords
    `book ${o} to ${d} cab`,
    `book ${o} to ${d} taxi`,
    `${o} to ${d} cab booking`,
    `${o} to ${d} taxi booking online`,
    // Value keywords
    `${o} to ${d} cheap taxi`,
    `${o} to ${d} affordable cab`,
    `${o} to ${d} best cab`,
    `${o} to ${d} AC cab`,
    `${o} to ${d} outstation cab`,
    `${o} to ${d} intercity taxi`,
    // Brand
    `Radhe Krishna Cab ${o} to ${d}`,
    // Airport / station
    `${o} airport taxi to ${d}`,
    `${o} railway station cab to ${d}`,
    `${d} airport taxi from ${o}`,
    `${d} railway station cab from ${o}`,
    // City service
    `taxi service ${o}`,
    `cab service ${o}`,
    `${o} outstation taxi`,
    // Spelling variants
    ...(oAlt1 ? [`${oAlt1} to ${d} Cab Service`,`${oAlt1} to ${d} Taxi Booking`,`${oAlt1} to ${d} One Way Cab`,`${oAlt1} to ${d} taxi`,`${oAlt1} to ${d} cab`] : []),
    ...(dAlt1 ? [`${o} to ${dAlt1} Cab Service`,`${o} to ${dAlt1} Taxi Booking`,`${o} to ${dAlt1} One Way Cab`,`${o} to ${dAlt1} taxi`,`${o} to ${dAlt1} cab`] : []),
    ...(oAlt1 && dAlt1 ? [`${oAlt1} to ${dAlt1} taxi`,`${oAlt1} to ${dAlt1} cab`,`${oAlt1} to ${dAlt1} Cab Service`] : []),
    // Extra alternates
    ...(oAlts.slice(1,3).flatMap(a => [`${a} to ${d} taxi`,`${a} to ${d} cab`])),
    ...(dAlts.slice(1,3).flatMap(a => [`${o} to ${a} taxi`,`${o} to ${a} cab`])),
  ]

  return { seoTitle, seoDescription, seoKeywords: keywords.join(', ') }
}

// ── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('Fetching all routes...')
  const routes = await prisma.route.findMany({
    select: {
      id: true,
      distanceKm: true,
      seoTitle: true,
      originCity:      { select: { name: true } },
      destinationCity: { select: { name: true } },
    },
  })

  const missing = routes.filter(r => !r.seoTitle)
  console.log(`Total routes: ${routes.length}`)
  console.log(`Routes missing SEO: ${missing.length}`)

  if (missing.length === 0) {
    console.log('Nothing to do — all routes already have SEO.')
    return
  }

  // Process in batches of 100 to avoid memory issues
  const BATCH = 100
  let done = 0

  for (let i = 0; i < missing.length; i += BATCH) {
    const batch = missing.slice(i, i + BATCH)

    await Promise.all(batch.map(r => {
      const { seoTitle, seoDescription, seoKeywords } = generateSeo(
        r.originCity.name,
        r.destinationCity.name,
        r.distanceKm ? Number(r.distanceKm) : null,
      )
      return prisma.route.update({
        where: { id: r.id },
        data:  { seoTitle, seoDescription, seoKeywords },
      })
    }))

    done += batch.length
    if (done % 500 === 0 || done === missing.length) {
      console.log(`  ✓ ${done} / ${missing.length} done`)
    }
  }

  console.log(`\n✅ Done! All ${missing.length} routes now have SEO metadata.`)
  console.log('Admin panel "Routes missing SEO" counter will now show 0.')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())

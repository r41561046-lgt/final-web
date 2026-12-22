/**
 * POST /api/seed?secret=RadheKrishana2024
 * Secure one-time seed route — seeds vehicles, cities, routes + admin user.
 * Protected by SETUP_SECRET env var.
 */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

const VEHICLES = [
  { name: 'Sedan (4+1)', slug: 'sedan', description: 'Compact sedan. Swift Dzire / Toyota Etios.', passengerCapacity: 4, luggageCapacity: 2, perKmRate: 14, minimumFare: 1200, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 1 },
  { name: 'SUV (6+1)',   slug: 'suv-6', description: 'Spacious 6-seat SUV. Maruti Ertiga / XL6.',  passengerCapacity: 6, luggageCapacity: 3, perKmRate: 18, minimumFare: 1800, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 2 },
  { name: 'SUV (7+1)',   slug: 'suv-7', description: 'Premium 7-seater. Kia Carens.',              passengerCapacity: 7, luggageCapacity: 4, perKmRate: 20, minimumFare: 2000, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 3 },
  { name: 'Premium SUV', slug: 'premium-suv', description: 'Luxury Toyota Innova Crysta.',         passengerCapacity: 7, luggageCapacity: 4, perKmRate: 24, minimumFare: 2500, minimumBillableKm: 100, roundTripRateMultiplier: 1.9, displayOrder: 4 },
]

const CITIES = [
  { name: 'Abu', slug: 'abu' },
  { name: 'Ahmedabad', slug: 'ahmedabad', isPopular: true, popularOrder: 1 },
  { name: 'Ajmer', slug: 'ajmer' },
  { name: 'Alang', slug: 'alang' },
  { name: 'Ambaji', slug: 'ambaji' },
  { name: 'Amreli', slug: 'amreli' },
  { name: 'Anand', slug: 'anand' },
  { name: 'Ankleshwar', slug: 'ankleshwar' },
  { name: 'Bagasara', slug: 'bagasara' },
  { name: 'Bagodara', slug: 'bagodara' },
  { name: 'Balasinor', slug: 'balasinor' },
  { name: 'Balotra', slug: 'balotra' },
  { name: 'Bardoli', slug: 'bardoli' },
  { name: 'Barmer', slug: 'barmer' },
  { name: 'Bawla', slug: 'bawla' },
  { name: 'Beawar', slug: 'beawar' },
  { name: 'Bharuch', slug: 'bharuch', isPopular: true, popularOrder: 4 },
  { name: 'Bhavnagar', slug: 'bhavnagar', isPopular: true, popularOrder: 8 },
  { name: 'Bhilwara', slug: 'bhilwara' },
  { name: 'Bhuj', slug: 'bhuj', isPopular: true, popularOrder: 7 },
  { name: 'Bikaner', slug: 'bikaner' },
  { name: 'Borsad', slug: 'borsad' },
  { name: 'Botad', slug: 'botad' },
  { name: 'Chandigarh', slug: 'chandigarh' },
  { name: 'Chittorgarh', slug: 'chittorgarh' },
  { name: 'Dahej', slug: 'dahej' },
  { name: 'Dahod', slug: 'dahod' },
  { name: 'Dakor', slug: 'dakor' },
  { name: 'Daman', slug: 'daman' },
  { name: 'Deesa', slug: 'deesa' },
  { name: 'Delhi', slug: 'delhi' },
  { name: 'Delvada', slug: 'delvada' },
  { name: 'Dholka', slug: 'dholka' },
  { name: 'Dhrangadhra', slug: 'dhrangadhra' },
  { name: 'Dwarka', slug: 'dwarka' },
  { name: 'Gandhinagar', slug: 'gandhinagar' },
  { name: 'Gandhidham', slug: 'gandhidham' },
  { name: 'Godhra', slug: 'godhra' },
  { name: 'Gondal', slug: 'gondal' },
  { name: 'Halol', slug: 'halol' },
  { name: 'Halvad', slug: 'halvad' },
  { name: 'Himatnagar', slug: 'himatnagar' },
  { name: 'Idar', slug: 'idar' },
  { name: 'Jaipur', slug: 'jaipur' },
  { name: 'Jaisalmer', slug: 'jaisalmer' },
  { name: 'Jamnagar', slug: 'jamnagar', isPopular: true, popularOrder: 5 },
  { name: 'Jasdan', slug: 'jasdan' },
  { name: 'Jetpur', slug: 'jetpur' },
  { name: 'Jodhpur', slug: 'jodhpur' },
  { name: 'Junagadh', slug: 'junagadh' },
  { name: 'Kadi', slug: 'kadi' },
  { name: 'Kalol', slug: 'kalol' },
  { name: 'Kandla', slug: 'kandla' },
  { name: 'Kapadvanj', slug: 'kapadvanj' },
  { name: 'Karjan', slug: 'karjan' },
  { name: 'Kathlal', slug: 'kathlal' },
  { name: 'Keshod', slug: 'keshod' },
  { name: 'Khambhaliya', slug: 'khambhaliya' },
  { name: 'Khambhat', slug: 'khambhat' },
  { name: 'Kheda', slug: 'kheda' },
  { name: 'Kodinar', slug: 'kodinar' },
  { name: 'Kota', slug: 'kota' },
  { name: 'Kutch', slug: 'kutch' },
  { name: 'Limdi', slug: 'limdi' },
  { name: 'Luni', slug: 'luni' },
  { name: 'Mahuva', slug: 'mahuva' },
  { name: 'Manavadar', slug: 'manavadar' },
  { name: 'Mandvi', slug: 'mandvi' },
  { name: 'Mehsana', slug: 'mehsana' },
  { name: 'Modasa', slug: 'modasa' },
  { name: 'Morbi', slug: 'morbi' },
  { name: 'Mumbai Airport', slug: 'mumbai-airport' },
  { name: 'Mumbai Central', slug: 'mumbai-central' },
  { name: 'Mundra', slug: 'mundra' },
  { name: 'Nadiad', slug: 'nadiad' },
  { name: 'Navsari', slug: 'navsari' },
  { name: 'Nizar', slug: 'nizar' },
  { name: 'Okha', slug: 'okha' },
  { name: 'Palanpur', slug: 'palanpur', isPopular: true, popularOrder: 6 },
  { name: 'Palitana', slug: 'palitana' },
  { name: 'Pali', slug: 'pali' },
  { name: 'Patan', slug: 'patan' },
  { name: 'Porbandar', slug: 'porbandar' },
  { name: 'Pune', slug: 'pune' },
  { name: 'Radhanpur', slug: 'radhanpur' },
  { name: 'Rajkot', slug: 'rajkot', isPopular: true, popularOrder: 9 },
  { name: 'Rajsamand', slug: 'rajsamand' },
  { name: 'Ranip', slug: 'ranip' },
  { name: 'Sachin', slug: 'sachin' },
  { name: 'Sanand', slug: 'sanand' },
  { name: 'Savarkundla', slug: 'savarkundla' },
  { name: 'Sihor', slug: 'sihor' },
  { name: 'Sirohi', slug: 'sirohi' },
  { name: 'Somnath', slug: 'somnath' },
  { name: 'Songadh', slug: 'songadh' },
  { name: 'Surendranagar', slug: 'surendranagar' },
  { name: 'Surat', slug: 'surat', isPopular: true, popularOrder: 2 },
  { name: 'Talaja', slug: 'talaja' },
  { name: 'Thane', slug: 'thane' },
  { name: 'Tharad', slug: 'tharad' },
  { name: 'Udaipur', slug: 'udaipur' },
  { name: 'Unjha', slug: 'unjha' },
  { name: 'Una', slug: 'una' },
  { name: 'Upleta', slug: 'upleta' },
  { name: 'Vadnagar', slug: 'vadnagar' },
  { name: 'Vadodara', slug: 'vadodara', isPopular: true, popularOrder: 3 },
  { name: 'Vallabh Vidyanagar', slug: 'vallabh-vidyanagar' },
  { name: 'Valsad', slug: 'valsad' },
  { name: 'Vapi', slug: 'vapi' },
  { name: 'Veraval', slug: 'veraval' },
  { name: 'Viramgam', slug: 'viramgam' },
  { name: 'Visnagar', slug: 'visnagar' },
  { name: 'Vyara', slug: 'vyara' },
  { name: 'Wadhwan', slug: 'wadhwan' },
  { name: 'Wankaner', slug: 'wankaner' },
]

const AHM_DIST: Record<string, number> = {
  'abu':220,'ahmedabad':0,'ajmer':520,'alang':215,'ambaji':175,'amreli':245,'anand':75,'ankleshwar':160,
  'bagasara':295,'bagodara':95,'balasinor':100,'balotra':490,'bardoli':220,'barmer':650,'bawla':40,'beawar':550,
  'bharuch':165,'bhavnagar':205,'bhilwara':600,'bhuj':340,'bikaner':680,'borsad':80,'botad':165,
  'chandigarh':1300,'chittorgarh':570,'dahej':170,'dahod':180,'dakor':90,'daman':250,'deesa':185,'delhi':950,
  'delvada':270,'dholka':45,'dhrangadhra':185,'dwarka':450,'gandhinagar':30,'gandhidham':355,'godhra':120,
  'gondal':285,'halol':105,'halvad':210,'himatnagar':100,'idar':130,'jaipur':665,'jaisalmer':830,
  'jamnagar':310,'jasdan':270,'jetpur':290,'jodhpur':560,'junagadh':320,'kadi':70,'kalol':45,'kandla':360,
  'kapadvanj':100,'karjan':140,'kathlal':90,'keshod':360,'khambhaliya':375,'khambhat':100,'kheda':65,
  'kodinar':340,'kota':595,'kutch':350,'limdi':205,'luni':565,'mahuva':235,'manavadar':330,'mandvi':370,
  'mehsana':80,'modasa':115,'morbi':260,'mumbai-airport':525,'mumbai-central':530,'mundra':380,'nadiad':60,
  'navsari':250,'nizar':185,'okha':480,'palanpur':155,'palitana':215,'pali':490,'patan':120,'porbandar':390,
  'pune':680,'radhanpur':210,'rajkot':245,'rajsamand':610,'ranip':15,'sachin':235,'sanand':30,'savarkundla':280,
  'sihor':220,'sirohi':260,'somnath':390,'songadh':290,'surendranagar':185,'surat':265,'talaja':230,
  'thane':510,'tharad':250,'udaipur':445,'unjha':110,'una':310,'upleta':295,'vadnagar':105,'vadodara':115,
  'vallabh-vidyanagar':80,'valsad':285,'vapi':270,'veraval':375,'viramgam':55,'visnagar':95,'vyara':240,
  'wadhwan':195,'wankaner':265,
}

function getDist(a: string, b: string): number {
  if (a === b) return 0
  const dA = AHM_DIST[a] ?? 200
  const dB = AHM_DIST[b] ?? 200
  return Math.round(Math.max(Math.abs(dA - dB) * 1.2, 50) / 5) * 5
}

function calcFare(km: number, rate: number, min: number, minKm = 100): number {
  return Math.ceil(Math.max(Math.max(km, minKm) * rate, min) / 100) * 100
}

function hashStr(s: string): number {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) | 0
  return Math.abs(h)
}
function pick<T>(arr: T[], n: number): T { return arr[n % arr.length] }

function genSeo(o: string, d: string, km: number | null) {
  const seed = hashStr(`${o}::${d}`)
  const dist = km ? `${km} km` : 'the route'
  const seoTitle = pick([
    `${o} to ${d} Taxi Booking | One Way Cab | Radhe Krishna Cab`,
    `${o} to ${d} One Way Taxi | Book Now | Radhe Krishna Cab`,
    `${o} to ${d} Cab Service | ${dist} | Radhe Krishna Cab`,
    `Book ${o} to ${d} Taxi | Fixed Fare | Radhe Krishna Cab`,
    `${o} to ${d} One Way Cab Booking | Radhe Krishna Cab`,
    `${o} to ${d} Taxi | Best Price Guaranteed | Radhe Krishna Cab`,
  ], seed)
  const seoDescription = pick([
    `Book a safe one-way taxi from ${o} to ${d}. ${dist}. No hidden charges, 24/7 support. Radhe Krishna Cab.`,
    `Travelling from ${o} to ${d}? Fixed-fare cab for ${dist}. AC vehicles. Call +91 97230 97832.`,
    `${o} to ${d} outstation cab — ${dist}. Transparent pricing, verified drivers. Radhe Krishna Cab.`,
    `Need a cab from ${o} to ${d}? One-way fare only — no return charges. Radhe Krishna Cab Gujarat.`,
  ], seed + 1)
  const seoKeywords = [
    `${o} to ${d} Cab Service`,`${o} to ${d} Taxi Booking`,`${o} to ${d} One Way Cab`,`${o} to ${d} Outstation Taxi`,
    `${d} to ${o} Cab Service`,`${d} to ${o} Taxi Booking`,`${d} to ${o} One Way Cab`,`${d} to ${o} Outstation Taxi`,
    `${o} to ${d} taxi`,`${o} to ${d} cab`,`${o} to ${d} taxi fare`,`${o} to ${d} cab fare`,`${o} to ${d} taxi price`,
    `book ${o} to ${d} cab`,`${o} to ${d} cab booking`,`${o} to ${d} cheap taxi`,`${o} to ${d} best cab`,
    `${o} to ${d} AC cab`,`${o} to ${d} outstation cab`,`Radhe Krishna Cab ${o} to ${d}`,
    `${o} airport taxi to ${d}`,`${d} airport taxi from ${o}`,`taxi service ${o}`,`${o} outstation taxi`,
  ].join(', ')
  return { seoTitle, seoDescription, seoKeywords }
}

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')
  const expected = process.env.SETUP_SECRET ?? 'RadheKrishana2024'
  if (secret !== expected) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const step = req.nextUrl.searchParams.get('step') ?? 'all'

  try {
    const results: Record<string, number> = {}

    // ── STEP 1: Admin ──────────────────────────────────────────────────────
    if (step === 'all' || step === 'admin') {
      const hash = await bcrypt.hash('prince@2027', 12)
      await prisma.adminUser.upsert({
        where: { username: 'admin' },
        update: { passwordHash: hash },
        create: { username: 'admin', email: 'admin@radhekrishanacab.com', passwordHash: hash },
      })
      results.admin = 1
    }

    // ── STEP 2: Vehicles ───────────────────────────────────────────────────
    if (step === 'all' || step === 'vehicles') {
      for (const v of VEHICLES) {
        await prisma.vehicle.upsert({
          where: { slug: v.slug },
          update: v,
          create: v,
        })
      }
      results.vehicles = VEHICLES.length
    }

    // ── STEP 3: Cities ─────────────────────────────────────────────────────
    if (step === 'all' || step === 'cities') {
      for (const c of CITIES) {
        await prisma.city.upsert({
          where: { slug: c.slug },
          update: { name: c.name, isPopular: c.isPopular ?? false, popularOrder: c.popularOrder ?? 0, isActive: true },
          create: { name: c.name, slug: c.slug, isPopular: c.isPopular ?? false, popularOrder: c.popularOrder ?? 0, isActive: true },
        })
      }
      results.cities = CITIES.length
    }

    // ── DB SIZE CHECK ──────────────────────────────────────────────────────
    if (step === 'dbsize') {
      const sizes = await prisma.$queryRaw<{table_name:string,total_size:string,size_bytes:bigint}[]>`
        SELECT relname AS table_name,
               pg_size_pretty(pg_total_relation_size(oid)) AS total_size,
               pg_total_relation_size(oid) AS size_bytes
        FROM pg_class
        WHERE relkind = 'r'
          AND relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
        ORDER BY pg_total_relation_size(oid) DESC
      `
      const dbSize = await prisma.$queryRaw<{db_size:string}[]>`
        SELECT pg_size_pretty(pg_database_size(current_database())) AS db_size
      `
      return NextResponse.json({
        ok: true,
        totalDb: dbSize[0]?.db_size,
        tables: sizes.map(s => ({ table: s.table_name, size: s.total_size, bytes: Number(s.size_bytes) }))
      })
    }
    if (step === 'all' || step === 'routes') {
      const fromIdx = parseInt(req.nextUrl.searchParams.get('from') ?? '0')
      const toIdx   = parseInt(req.nextUrl.searchParams.get('to')   ?? '20')

      const cities = await prisma.city.findMany({ select: { id: true, name: true, slug: true }, orderBy: { id: 'asc' } })
      const slice  = cities.slice(fromIdx, toIdx)

      let routeCount = 0
      for (const origin of slice) {
        for (const dest of cities) {
          if (origin.id === dest.id) continue
          const slug = `${origin.slug}-to-${dest.slug}`
          const km   = getDist(origin.slug, dest.slug)
          const { seoTitle, seoDescription, seoKeywords } = genSeo(origin.name, dest.name, km)

          await prisma.route.upsert({
            where:  { slug },
            update: { distanceKm: km, estimatedHours: Math.round(km / 50 * 10) / 10, seoTitle, seoDescription, seoKeywords, isActive: true },
            create: { slug, originCityId: origin.id, destinationCityId: dest.id, distanceKm: km, estimatedHours: Math.round(km / 50 * 10) / 10, seoTitle, seoDescription, seoKeywords, isActive: true },
          })
          routeCount++
        }
      }
      results.routes = routeCount
      results.nextFrom = toIdx
      results.totalCities = cities.length
    }

    return NextResponse.json({ ok: true, seeded: results })
  } catch (err) {
    console.error('Seed error:', err)
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}

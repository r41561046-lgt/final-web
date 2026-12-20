import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Link from 'next/link'
import { ChevronRight, Phone, MessageCircle, MapPin, Search } from 'lucide-react'
import { getCityBySlug } from '@/lib/services/city-service'
import { prisma } from '@/lib/prisma'
import CityRoutesClient from '@/components/routes/CityRoutesClient'
import { buildWAUrl, buildRouteBookingMessage } from '@/lib/whatsapp'
import { pageMetadata, jsonLdHtml, breadcrumbJsonLd, serviceJsonLd } from '@/lib/site'

/** Re-generate at most once per 24 h. */
export const revalidate = 3600

interface PageProps {
  params: Promise<{ citySlug: string }>
  searchParams: Promise<{ search?: string; page?: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { citySlug } = await params
  const city = await getCityBySlug(citySlug).catch(() => null)
  if (!city) return {}

  const c = city.name

  // Comprehensive city alternate names, misspellings, and local names
  const CITY_ALTERNATES: Record<string, string[]> = {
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
    'Morbi':       ['Morbhi', 'Morvi'],
    'Mehsana':     ['Mahesana', 'Mehshana'],
    'Anand':       ['Aanand'],
    'Nadiad':      ['Nadiyadh'],
    'Bhuj':        ['Bhujj'],
    'Gandhidham':  ['Gandhi Dham'],
    'Porbandar':   ['Porbander'],
    'Veraval':     ['Verawall'],
    'Palanpur':    ['Palanpurr'],
    'Vapi':        ['Vapii'],
    'Navsari':     ['Navsary'],
    'Valsad':      ['Bulsar'],
    'Khambhat':    ['Cambay'],
    'Himatnagar':  ['Himmatnagar'],
    'Shihor':      ['Sihor'],
    'Surendranagar': ['Surendra Nagar'],
    'Patan':       ['Patann'],
    'Amreli':      ['Amrely'],
    'Shirdi':      ['Shirdee'],
    'Nashik':      ['Nasik', 'Nashikk'],
    'Aurangabad':  ['Chhatrapati Sambhajinagar'],
    'Delhi':       ['New Delhi', 'Dilli'],
    'Jaipur':      ['Jaipurr', 'Pink City'],
    'Agra':        ['Agraa'],
    'Udaipur':     ['Lake City'],
    'Jodhpur':     ['Blue City'],
    'Jaisalmer':   ['Golden City'],
    'Pushkar':     ['Pushkarr'],
    'Sasan Gir':   ['Gir Forest', 'Sasangir'],
  }

  // Cities with airports — for airport-specific keyword generation
  const CITIES_WITH_AIRPORT = new Set([
    'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Bhuj', 'Jamnagar',
    'Porbandar', 'Keshod', 'Deesa', 'Mumbai', 'Pune', 'Nashik', 'Aurangabad',
    'Delhi', 'Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Bengaluru', 'Chennai',
    'Kolkata', 'Hyderabad', 'Ahmedabad',
  ])

  // Cities known for tourism — for tourist keyword generation
  const TOURIST_CITIES: Record<string, string[]> = {
    'Ahmedabad':   ['Sabarmati Ashram', 'Adalaj Stepwell', 'Kankaria Lake'],
    'Vadodara':    ['Laxmi Vilas Palace', 'Sayaji Gardens', 'Champaner'],
    'Surat':       ['Dutch Garden', 'Sardar Patel Museum'],
    'Rajkot':      ['Jubilee Garden', 'Watson Museum'],
    'Bhavnagar':   ['Velavadar National Park', 'Takhteshwar Temple'],
    'Dwarka':      ['Dwarkadhish Temple', 'Bet Dwarka', 'Nageshwar Jyotirlinga'],
    'Somnath':     ['Somnath Temple', 'Triveni Ghat'],
    'Palitana':    ['Jain Temples', 'Shatrunjaya Hill'],
    'Gir':         ['Gir National Park', 'Asiatic Lions'],
    'Sasan Gir':   ['Gir National Park', 'Lion Safari'],
    'Junagadh':    ['Uparkot Fort', 'Mahabat Maqbara', 'Girnar Hill'],
    'Bhuj':        ['Prag Mahal', 'Aina Mahal', 'Kutch Museum'],
    'Rann of Kutch': ['White Rann', 'Rann Utsav'],
    'Diu':         ['Diu Fort', 'Nagoa Beach'],
    'Gandhinagar': ['Akshardham Temple', 'Children\'s Park'],
    'Mumbai':      ['Gateway of India', 'Marine Drive', 'Elephanta Caves'],
    'Shirdi':      ['Sai Baba Samadhi Mandir'],
    'Nashik':      ['Trimbakeshwar Temple', 'Sula Vineyards', 'Panchvati'],
    'Agra':        ['Taj Mahal', 'Agra Fort', 'Fatehpur Sikri'],
    'Jaipur':      ['Amber Fort', 'Hawa Mahal', 'City Palace'],
    'Udaipur':     ['City Palace', 'Lake Pichola', 'Jagdish Temple'],
    'Ajmer':       ['Dargah Sharif', 'Pushkar Lake'],
    'Pushkar':     ['Brahma Temple', 'Pushkar Lake', 'Pushkar Fair'],
    'Delhi':       ['Red Fort', 'India Gate', 'Qutub Minar'],
    'Jaisalmer':   ['Jaisalmer Fort', 'Sam Sand Dunes', 'Patwon ki Haveli'],
    'Jodhpur':     ['Mehrangarh Fort', 'Umaid Bhawan Palace'],
    'Bengaluru':   ['Lal Bagh', 'Cubbon Park', 'ISKCON Temple'],
    'Kolkata':     ['Victoria Memorial', 'Howrah Bridge', 'Dakshineswar Kali Temple'],
    'Chennai':     ['Marina Beach', 'Kapaleeshwarar Temple', 'Fort St. George'],
  }

  const alternates = CITY_ALTERNATES[c] ?? []
  const hasAirport = CITIES_WITH_AIRPORT.has(c)
  const touristSpots = TOURIST_CITIES[c] ?? []

  const keywords: string[] = [
    // Core service keywords
    `taxi from ${c}`,
    `cab from ${c}`,
    `${c} cab service`,
    `${c} taxi service`,
    `${c} outstation taxi`,
    `${c} outstation cab`,
    `one way cab ${c}`,
    `one way taxi ${c}`,
    `${c} to all cities taxi`,
    `best cab service in ${c}`,
    `${c} taxi booking`,
    `${c} cab booking`,
    `${c} cab booking online`,
    `${c} taxi booking online`,
    `${c} one way taxi service`,
    `${c} one way cab service`,
    `${c} intercity cab`,
    `${c} intercity taxi`,
    `${c} to Gujarat taxi`,
    `${c} outstation cab booking`,
    `Radhe Krishna Cab ${c}`,
    `book cab from ${c}`,
    `book taxi from ${c}`,
    `${c} cab fare`,
    `${c} taxi fare`,
    `cheapest taxi ${c}`,
    `affordable cab ${c}`,
    `${c} AC cab service`,
    `${c} 24x7 taxi`,
    `${c} to Ahmedabad taxi`,
    `${c} to Surat taxi`,
    `${c} to Vadodara taxi`,
    `${c} to Rajkot taxi`,
    `${c} to Mumbai taxi`,
    // Airport keywords (all cities — travellers search "city airport taxi" regardless)
    `${c} airport taxi`,
    `${c} airport cab`,
    `${c} airport transfer`,
    `taxi to ${c} airport`,
    `cab to ${c} airport`,
    ...(hasAirport ? [
      `${c} airport pickup`,
      `${c} airport drop`,
      `${c} airport to city taxi`,
      `city to ${c} airport cab`,
    ] : []),
    // Railway station keywords
    `${c} railway station taxi`,
    `${c} railway station cab`,
    `${c} station to city taxi`,
    `taxi to ${c} station`,
    // Tourist keywords
    ...(touristSpots.length > 0 ? [
      `taxi for sightseeing in ${c}`,
      `${c} sightseeing cab`,
      `${c} tourist taxi`,
      `${c} darshan taxi`,
      ...touristSpots.map(spot => `taxi to ${spot}`),
    ] : []),
    // Alternate name coverage
    ...alternates.flatMap(alt => [
      `${alt} cab service`,
      `${alt} taxi service`,
      `taxi from ${alt}`,
      `${alt} to all cities taxi`,
      `${alt} outstation taxi`,
      `${alt} one way cab`,
    ]),
  ]

  return pageMetadata({
    title: `Taxi from ${c} — All One-Way Routes & Fares | Radhe Krishna Cab`,
    description: `Book one-way taxi from ${c} to 115+ cities. Fixed fares, AC vehicles, professional drivers. ${alternates.length > 0 ? `Also known as ${alternates[0]}. ` : ''}Call +91 97230 97832 for instant booking.`,
    path: `/routes/city/${city.slug}`,
    keywords,
    absoluteTitle: true,
  })
}

const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919723097832'
const PER_PAGE = 20

export default async function CityRoutesPage({ params, searchParams }: PageProps) {
  const { citySlug } = await params
  const sp = await searchParams
  const search = sp.search ?? ''
  const page = Math.max(1, parseInt(sp.page ?? '1'))

  const city = await getCityBySlug(citySlug).catch(() => null)
  if (!city) notFound()

  const waMsg = buildWAUrl(
    buildRouteBookingMessage({
      pickupCity: city.name,
      source: `Routes — Taxi from ${city.name}`,
    }),
    WA,
  )

  const where = {
    isActive: true,
    originCityId: city.id,
    ...(search ? { destinationCity: { name: { contains: search, mode: 'insensitive' as const } } } : {}),
  }

  type RouteRow = {
    id: number; slug: string
    originCity: { name: string; slug: string }
    destinationCity: { name: string; slug: string }
    priceOverrides: { oneWayFare: number | null }[]
  }

  let routes: RouteRow[] = []
  let total = 0

  try {
    const [r, t] = await Promise.all([
      prisma.route.findMany({
        where,
        include: {
          originCity: { select: { name: true, slug: true } },
          destinationCity: { select: { name: true, slug: true } },
          priceOverrides: {
            where: { isActive: true },
            orderBy: { oneWayFare: 'asc' },
            take: 1,
          },
        },
        orderBy: { destinationCity: { name: 'asc' } },
        skip: (page - 1) * PER_PAGE,
        take: PER_PAGE,
      }),
      prisma.route.count({ where }),
    ])
    routes = r
    total = t
  } catch {
    routes = []
    total = 0
  }

  const pages = Math.ceil(total / PER_PAGE)

  const serialisedRoutes = routes.map(r => ({
    id: r.id,
    slug: r.slug,
    originName: r.originCity.name,
    originSlug: r.originCity.slug,
    destinationName: r.destinationCity.name,
    destinationSlug: r.destinationCity.slug,
    minFare: r.priceOverrides[0]?.oneWayFare ?? null,
  }))

  return (
    <>
      <Header />
      <main>

        {/* ── HERO ──────────────────────────────────────────────────────── */}
        <div style={{ background: '#0a1628' }}>
          <div style={{ maxWidth: 960, margin: '0 auto', padding: '36px 24px 32px' }}>

            {/* Breadcrumb */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94a3b8', marginBottom: 20, flexWrap: 'wrap' }}>
              <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Home</Link>
              <ChevronRight size={12} />
              <Link href="/routes" style={{ color: '#94a3b8', textDecoration: 'none' }}>Routes</Link>
              <ChevronRight size={12} />
              <span style={{ color: '#e2e8f0' }}>{city.name}</span>
            </nav>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20 }}>
              <div>
                <Link href="/routes" style={{ fontSize: 12, color: '#64748b', textDecoration: 'none', display: 'inline-block', marginBottom: 10 }}>
                  ← Back to All Cities
                </Link>
                <h1 style={{ fontSize: 26, fontWeight: 700, color: '#ffffff', margin: '0 0 8px', lineHeight: 1.3 }}>
                  Taxi from <span style={{ color: '#08a9ee' }}>{city.name}</span>
                </h1>
                <p style={{ fontSize: 14, color: '#94a3b8', margin: 0 }}>
                  {total > 0
                    ? <><strong style={{ color: '#e2e8f0' }}>{total}</strong> destinations · fixed fares · AC vehicles</>
                    : `Explore taxi routes from ${city.name}`}
                </p>
              </div>

              {/* Search */}
              <form method="GET" style={{ width: '100%', maxWidth: 280 }}>
                <div style={{ position: 'relative' }}>
                  <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
                  <input
                    name="search"
                    defaultValue={search}
                    placeholder="Search destination…"
                    style={{ width: '100%', padding: '9px 12px 9px 34px', borderRadius: 8, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: '#ffffff', fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>
                {search && (
                  <div style={{ marginTop: 6, textAlign: 'right' }}>
                    <Link href={`/routes/city/${citySlug}`} style={{ fontSize: 11, color: '#64748b', textDecoration: 'underline' }}>
                      Clear search
                    </Link>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* ── CONTENT ────────────────────────────────────────────────────── */}
        <div style={{ background: '#f8fafc', minHeight: '60vh' }}>
          <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px' }}>

            {/* Search notice */}
            {search && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, padding: '10px 16px', marginBottom: 20, fontSize: 13, color: '#1e40af' }}>
                <Search size={14} />
                <span><strong>{total}</strong> result{total !== 1 ? 's' : ''} for &quot;{search}&quot; from {city.name}</span>
                <Link href={`/routes/city/${citySlug}`} style={{ marginLeft: 'auto', color: '#2563eb', fontWeight: 600, textDecoration: 'none', fontSize: 12 }}>
                  Clear
                </Link>
              </div>
            )}

            {routes.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '64px 24px', background: '#ffffff', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                <MapPin size={40} style={{ color: '#e2e8f0', margin: '0 auto 16px' }} />
                <h2 style={{ fontSize: 17, fontWeight: 600, color: '#475569', margin: '0 0 8px' }}>
                  {search ? `No destinations found for "${search}"` : 'Routes Coming Soon'}
                </h2>
                <p style={{ fontSize: 13, color: '#94a3b8', margin: '0 0 20px' }}>
                  {search
                    ? `No match found in ${city.name} routes. Try a different city name.`
                    : `Routes from ${city.name} are being configured. Call us for bookings.`}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
                  {search && (
                    <Link href={`/routes/city/${citySlug}`}
                      style={{ background: '#0a1628', color: '#ffffff', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, textDecoration: 'none' }}>
                      All {city.name} Routes
                    </Link>
                  )}
                  <a href={waMsg}
                    target="_blank" rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#22c55e', color: '#ffffff', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, textDecoration: 'none' }}>
                    <MessageCircle size={14} /> WhatsApp Us
                  </a>
                </div>
              </div>
            ) : (
              <>
                {/* Count row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <p style={{ fontSize: 13, color: '#64748b', margin: 0 }}>
                    Showing <strong style={{ color: '#0f172a' }}>{(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, total)}</strong> of <strong style={{ color: '#0f172a' }}>{total}</strong> routes
                  </p>
                  {pages > 1 && <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>Page {page} of {pages}</p>}
                </div>

                <CityRoutesClient routes={serialisedRoutes} />

                {/* Pagination */}
                {pages > 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24, paddingTop: 20, borderTop: '1px solid #e2e8f0' }}>
                    <div>
                      {page > 1 && (
                        <Link href={`/routes/city/${citySlug}?page=${page - 1}${search ? `&search=${encodeURIComponent(search)}` : ''}`}
                          style={{ fontSize: 13, fontWeight: 500, color: '#475569', border: '1px solid #e2e8f0', borderRadius: 8, padding: '8px 16px', textDecoration: 'none', background: '#ffffff' }}>
                          ← Previous
                        </Link>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {Array.from({ length: Math.min(pages, 5) }, (_, i) => {
                        const p = page <= 3 ? i + 1 : page - 2 + i
                        if (p < 1 || p > pages) return null
                        return (
                          <Link key={p}
                            href={`/routes/city/${citySlug}?page=${p}${search ? `&search=${encodeURIComponent(search)}` : ''}`}
                            style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: 'none', background: p === page ? '#0a1628' : '#ffffff', color: p === page ? '#ffffff' : '#64748b', border: p === page ? '1px solid #0a1628' : '1px solid #e2e8f0' }}>
                            {p}
                          </Link>
                        )
                      })}
                    </div>
                    <div>
                      {page < pages && (
                        <Link href={`/routes/city/${citySlug}?page=${page + 1}${search ? `&search=${encodeURIComponent(search)}` : ''}`}
                          style={{ fontSize: 13, fontWeight: 500, color: '#475569', border: '1px solid #e2e8f0', borderRadius: 8, padding: '8px 16px', textDecoration: 'none', background: '#ffffff' }}>
                          Next →
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* CTA strip */}
            <div style={{ background: '#0a1628', borderRadius: 12, padding: '24px 28px', marginTop: 32, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: '#ffffff', margin: '0 0 4px' }}>
                  Need help planning your trip from {city.name}?
                </p>
                <p style={{ fontSize: 13, color: '#94a3b8', margin: 0 }}>Our team is available 24/7 for bookings and queries.</p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href="tel:+919723097832"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ffffff', color: '#0a1628', fontWeight: 700, fontSize: 13, padding: '10px 18px', borderRadius: 8, textDecoration: 'none' }}>
                  <Phone size={14} /> Call Now
                </a>
                <a href={waMsg}
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#22c55e', color: '#ffffff', fontWeight: 700, fontSize: 13, padding: '10px 18px', borderRadius: 8, textDecoration: 'none' }}>
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </div>

            <div style={{ textAlign: 'center', paddingTop: 24 }}>
              <Link href="/routes" style={{ fontSize: 13, color: '#64748b', textDecoration: 'none', fontWeight: 500 }}>
                ← Back to All Routes
              </Link>
            </div>

          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton variant="floating" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: 'Home', url: '/' },
              { name: 'Taxi Routes', url: '/routes' },
              { name: `Taxi from ${city.name}`, url: `/routes/city/${city.slug}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            serviceJsonLd({
              name: `Taxi Service from ${city.name}`,
              description: `One-way and outstation taxi service from ${city.name} with fixed fares, AC vehicles and verified drivers.`,
              url: `/routes/city/${city.slug}`,
              areaServed: [city.name],
            }),
          ),
        }}
      />
    </>
  )
}

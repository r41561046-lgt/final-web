// Bookings removed — all enquiries go via WhatsApp
export async function GET() {
  return Response.json({ bookings: [], total: 0, pages: 0 })
}
export async function POST() {
  return Response.json({ error: 'Bookings disabled' }, { status: 410 })
}

import { NextRequest } from 'next/server'
import { z } from 'zod'

const EnquirySchema = z.object({
  name:    z.string().min(1).max(200),
  phone:   z.string().max(50).default(''),
  subject: z.string().max(300).default('Website Inquiry'),
  message: z.string().min(1).max(5000),
})

// DB save removed — all enquiries go via WhatsApp (no DB write, no storage growth)
// Never block WhatsApp open — always return success
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    EnquirySchema.safeParse(body) // validate only, no save
    return Response.json({ success: true })
  } catch {
    return Response.json({ success: true }) // never block WhatsApp
  }
}

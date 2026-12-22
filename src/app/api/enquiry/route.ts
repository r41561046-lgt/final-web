import { NextRequest } from 'next/server'
import { z } from 'zod'

const EnquirySchema = z.object({
  name:    z.string().min(1).max(200),
  phone:   z.string().max(50).default(''),
  subject: z.string().max(300).default('Website Inquiry'),
  message: z.string().min(1).max(5000),
})

// DB save removed — all enquiries go directly via WhatsApp.
// Never block the WhatsApp open — always return success.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = EnquirySchema.safeParse(body)
    if (!parsed.success) {
      return Response.json({ success: false, error: 'Invalid input' })
    }
    // No DB write — just acknowledge
    return Response.json({ success: true })
  } catch {
    return Response.json({ success: true }) // never block WhatsApp
  }
}

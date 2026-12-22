import { NextRequest } from 'next/server'
import { z } from 'zod'

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email().optional().or(z.literal('')),
  subject: z.string().max(200).optional(),
  message: z.string().min(5).max(1000),
})

// DB save removed — enquiries go via WhatsApp directly (no DB write, no storage growth)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = ContactSchema.safeParse(body)
    if (!parsed.success) {
      return Response.json({ error: 'Invalid input' }, { status: 400 })
    }
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }
}

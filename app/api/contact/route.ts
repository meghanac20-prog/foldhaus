import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  projectType: z.string().min(1),
  budget: z.string().min(1),
  city: z.string().min(2),
  message: z.string().min(20),
  _honey: z.string().max(0),
})

/* Lazy-init Resend & Ratelimit so the module loads without env vars in dev */
let resend: Resend | null = null
let ratelimit: Ratelimit | null = null

function getResend() {
  if (!resend && process.env.RESEND_API_KEY) {
    resend = new Resend(process.env.RESEND_API_KEY)
  }
  return resend
}

function getRatelimit() {
  if (
    !ratelimit &&
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
    ratelimit = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, '1 h') })
  }
  return ratelimit
}

export async function POST(req: NextRequest) {
  /* Rate limit by IP */
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'anonymous'
  const rl = getRatelimit()
  if (rl) {
    const { success } = await rl.limit(ip)
    if (!success) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    }
  }

  /* Parse & validate */
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed' }, { status: 422 })
  }

  const { name, email, phone, projectType, budget, city, message } = parsed.data

  /* Send via Resend */
  const client = getResend()
  if (client) {
    await client.emails.send({
      from: 'Foldhaus Website <noreply@foldhaus.in>',
      to: process.env.CONTACT_FORM_TO ?? 'foldhausdesign@gmail.com',
      replyTo: email,
      subject: `New project enquiry — ${name} (${projectType}, ${city})`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone ?? '—'}`,
        `Project type: ${projectType}`,
        `Budget: ${budget}`,
        `City: ${city}`,
        ``,
        `Message:`,
        message,
      ].join('\n'),
    })
  }

  return NextResponse.json({ ok: true })
}

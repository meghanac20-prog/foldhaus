import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import { isValidPhone } from '@/lib/utils'

const schema = z.object({
  name:        z.string().min(2).max(100),
  phone:       z.string().trim().max(20).refine(isValidPhone),
  requirement: z.string().max(2000).optional(),
  _honey:      z.string().max(0),   // honeypot — must stay empty
})

// Lazy-init so module loads cleanly without env vars in dev
let resend:    Resend    | null = null
let ratelimit: Ratelimit | null = null

function getResend() {
  if (!resend && process.env.RESEND_API_KEY)
    resend = new Resend(process.env.RESEND_API_KEY)
  return resend
}

function getRatelimit() {
  if (!ratelimit && process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    const redis = new Redis({
      url:   process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
    ratelimit = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, '1 h') })
  }
  return ratelimit
}

export async function POST(req: NextRequest) {
  // Rate limit by IP — 5 submissions per hour
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'anonymous'
  const rl = getRatelimit()
  if (rl) {
    const { success } = await rl.limit(ip)
    if (!success)
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  let body: unknown
  try { body = await req.json() }
  catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const parsed = schema.safeParse(body)
  if (!parsed.success)
    return NextResponse.json({ error: 'Validation failed' }, { status: 422 })

  const { name, phone, requirement } = parsed.data

  // Send via Resend — requires RESEND_API_KEY env var
  // Ensure foldhaus.in is verified in your Resend dashboard, or
  // use "onboarding@resend.dev" as `from` while testing
  const client = getResend()
  if (client) {
    await client.emails.send({
      from:    'Foldhaus Website <noreply@foldhaus.in>',
      to:      process.env.CONTACT_FORM_TO ?? 'foldhausdesign@gmail.com',
      subject: 'New Lead — Foldhaus Website',
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Requirement: ${requirement ?? '—'}`,
      ].join('\n'),
    })
  }

  return NextResponse.json({ ok: true })
}

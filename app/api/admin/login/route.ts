import { clearFailures, missingSettings, passwordMatches, recordFailure, startSession, tooManyFailures } from '@/lib/admin/auth'

export async function POST(request: Request) {
  if (missingSettings().length) {
    return Response.json({ error: 'The admin page is not set up yet.' }, { status: 503 })
  }
  // Set by Vercel; can't be faked by the visitor there
  const ip = request.headers.get('x-real-ip') ?? 'unknown'
  if (tooManyFailures(ip)) {
    return Response.json({ error: 'Too many wrong passwords. Wait 15 minutes and try again.' }, { status: 429 })
  }
  const body = await request.json().catch(() => null)
  const password = typeof body?.password === 'string' ? body.password.slice(0, 500) : ''
  if (!passwordMatches(password)) {
    recordFailure(ip)
    await new Promise(resolve => setTimeout(resolve, 700))
    return Response.json({ error: 'That password is not right.' }, { status: 401 })
  }
  clearFailures(ip)
  await startSession()
  return Response.json({ ok: true })
}

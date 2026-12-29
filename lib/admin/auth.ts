import 'server-only'
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

// The password and the key that signs the login cookie come from environment variables only.
// Changing ADMIN_PASSWORD (or the GitHub key) signs everyone out.

const COOKIE = 'foldhaus_admin'
const SESSION_DAYS = 30

/** Names of settings that are missing, so the page can say what to fix. */
export function missingSettings(): string[] {
  return ['ADMIN_PASSWORD', 'GITHUB_TOKEN', 'VERCEL_GIT_COMMIT_REF'].filter(name => !process.env[name]?.trim())
}

const digest = (value: string) => createHash('sha256').update(value).digest()

export function passwordMatches(attempt: string): boolean {
  const password = process.env.ADMIN_PASSWORD?.trim()
  if (!password) return false
  return timingSafeEqual(digest(attempt.trim()), digest(password))
}

function sign(expires: string): string {
  const key = digest(`${process.env.ADMIN_PASSWORD?.trim()}\n${process.env.GITHUB_TOKEN?.trim()}`)
  return createHmac('sha256', key).update(`admin:${expires}`).digest('hex')
}

export async function startSession(): Promise<void> {
  const maxAge = SESSION_DAYS * 24 * 60 * 60
  const expires = String(Date.now() + maxAge * 1000)
  const store = await cookies()
  store.set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge,
  })
}

export async function endSession(): Promise<void> {
  const store = await cookies()
  store.delete(COOKIE)
}

export async function isSignedIn(): Promise<boolean> {
  if (missingSettings().length) return false
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? '').split('.')
  if (!expires || !signature || !(Number(expires) > Date.now())) return false
  return timingSafeEqual(digest(signature), digest(sign(expires)))
}

/** For API routes: the response to return when the visitor isn't signed in, else null. */
export async function refuseVisitor(): Promise<Response | null> {
  if (await isSignedIn()) return null
  return Response.json({ error: 'Please sign in again.' }, { status: 401 })
}

// ─── Wrong-password limit (per visitor; kept in memory by each server instance) ───
const WINDOW_MS = 15 * 60 * 1000
const MAX_FAILURES = 8
const failures = new Map<string, number[]>()

const recent = (ip: string) => (failures.get(ip) ?? []).filter(t => Date.now() - t < WINDOW_MS)

export const tooManyFailures = (ip: string) => recent(ip).length >= MAX_FAILURES

export function recordFailure(ip: string): void {
  if (failures.size > 5000) failures.clear()
  failures.set(ip, [...recent(ip), Date.now()])
}

export const clearFailures = (ip: string) => void failures.delete(ip)

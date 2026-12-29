import { refuseVisitor } from '@/lib/admin/auth'
import { buildFailed } from '@/lib/admin/github'

// Is a published change visible yet? Once the new version of the site is up, this very route
// runs from it, so its own commit is the answer.
export async function GET(request: Request) {
  const refused = await refuseVisitor()
  if (refused) return refused
  const commit = new URL(request.url).searchParams.get('commit') ?? ''
  if (!/^[0-9a-f]{40}$/.test(commit)) return Response.json({ error: 'Unknown change.' }, { status: 400 })
  const live = process.env.VERCEL_GIT_COMMIT_SHA === commit
  const state = live ? 'live' : await buildFailed(commit) ? 'failed' : 'building'
  return Response.json({ state }, { headers: { 'Cache-Control': 'no-store' } })
}

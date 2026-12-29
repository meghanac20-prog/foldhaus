import { refuseVisitor } from '@/lib/admin/auth'
import { loadContent } from '@/lib/admin/content'
import { branch, errorResponse } from '@/lib/admin/github'
import type { ContentResponse } from '@/lib/admin/types'

export async function GET() {
  const refused = await refuseVisitor()
  if (refused) return refused
  try {
    const body: ContentResponse = {
      ...await loadContent(),
      live: process.env.VERCEL_ENV === 'production',
      branch: branch(),
    }
    return Response.json(body, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    return errorResponse(error)
  }
}

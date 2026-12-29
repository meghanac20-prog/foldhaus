import { refuseVisitor } from '@/lib/admin/auth'
import { publish, publishSchema, rebuild } from '@/lib/admin/content'
import { errorResponse } from '@/lib/admin/github'

export const maxDuration = 60

export async function POST(request: Request) {
  const refused = await refuseVisitor()
  if (refused) return refused
  try {
    const body = await request.json().catch(() => null)
    if (body?.rebuild === true) return Response.json({ commit: await rebuild() })

    const input = publishSchema.safeParse(body)
    if (!input.success) {
      console.error('Publish refused', input.error.issues)
      return Response.json({ error: 'Something in the changes is not valid. Reload the page and try again.' }, { status: 400 })
    }
    const result = await publish(input.data)
    return Response.json(result, { status: result.status === 'outdated' ? 409 : 200 })
  } catch (error) {
    return errorResponse(error)
  }
}

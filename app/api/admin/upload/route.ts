import sharp from 'sharp'
import { refuseVisitor } from '@/lib/admin/auth'
import { AdminError, createBlob, errorResponse } from '@/lib/admin/github'

export const maxDuration = 60

const MAX_BYTES = 4.4 * 1024 * 1024 // Vercel refuses bigger requests; the page shrinks photos first

// Receives one photo, converts it like `npm run photos` does and stores it on GitHub.
// It isn't part of the website until the next publish.
export async function POST(request: Request) {
  const refused = await refuseVisitor()
  if (refused) return refused
  try {
    const data = Buffer.from(await request.arrayBuffer())
    if (!data.length || data.length > MAX_BYTES) throw new AdminError('This photo is too big.', 413)
    let photo: Buffer
    try {
      photo = await sharp(data)
        .rotate()
        .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer()
    } catch {
      throw new AdminError('This file could not be read as a photo.', 415)
    }
    return Response.json({ upload: await createBlob(photo) })
  } catch (error) {
    return errorResponse(error)
  }
}

import sharp from 'sharp'
import { refuseVisitor } from '@/lib/admin/auth'
import { branch, errorResponse, readBlob, readFile } from '@/lib/admin/github'

// Small preview of a photo that isn't on this copy of the website yet: one waiting to be
// published (?upload=<id>), or one published moments ago (?src=/projects/…).
export async function GET(request: Request) {
  const refused = await refuseVisitor()
  if (refused) return refused
  const params = new URL(request.url).searchParams
  const upload = params.get('upload') ?? '', src = params.get('src') ?? ''
  try {
    let file: Response
    if (/^[0-9a-f]{40}$/.test(upload)) file = await readBlob(upload)
    else if (/^\/projects\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(src)) file = await readFile(`public${src}`, branch())
    else return new Response(null, { status: 400 })
    const preview = await sharp(Buffer.from(await file.arrayBuffer()))
      .resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 75 })
      .toBuffer()
    return new Response(new Uint8Array(preview), {
      headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'private, max-age=86400' },
    })
  } catch (error) {
    return errorResponse(error)
  }
}

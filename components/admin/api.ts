// Calls to /api/admin, and preparing photos in the browser before they are sent.

export class ApiError extends Error {
  constructor(message: string, readonly status: number, readonly body?: unknown) { super(message) }
}

/** Status 0 = no answer at all (offline, connection dropped). */
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api/admin/${path}`, { cache: 'no-store', ...init })
  } catch {
    throw new ApiError('No internet connection. Check it and try again.', 0)
  }
  const body = await res.json().catch(() => null)
  if (res.ok && body) return body as T
  const message = typeof body?.error === 'string' ? body.error : 'Something went wrong. Please try again.'
  throw new ApiError(message, res.status, body)
}

export const postJson = <T>(path: string, body: unknown) =>
  api<T>(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

const MAX_EDGE = 2000
const MAX_BYTES = 4 * 1024 * 1024 // the server can't receive much more than this

/** Turns any photo the browser can open into one that is small enough to send. */
export async function preparePhoto(file: File): Promise<Blob> {
  if (file.type.startsWith('video/')) throw new Error('Videos can’t be added here, only photos.')
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    try {
      await image.decode()
    } catch {
      throw new Error(/\.hei[cf]$/i.test(file.name) || /hei[cf]/.test(file.type)
        ? 'This is an iPhone HEIC photo, which this browser can’t open. Add it from your iPhone, or save it as JPG first.'
        : 'This file can’t be opened as a photo.')
    }
    const { naturalWidth: w, naturalHeight: h } = image
    if (!w || !h) throw new Error('This file can’t be opened as a photo.')
    const scale = Math.min(1, MAX_EDGE / Math.max(w, h))
    if (scale === 1 && file.size < MAX_BYTES && /^image\/(jpeg|png|webp)$/.test(file.type)) return file

    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(w * scale))
    canvas.height = Math.max(1, Math.round(h * scale))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('This browser could not prepare the photo.')
    ctx.fillStyle = '#fff' // JPEG has no transparency
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    for (const quality of [0.92, 0.82, 0.7]) {
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', quality))
      if (blob && blob.size < MAX_BYTES) return blob
    }
    throw new Error('This browser could not prepare the photo.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function uploadPhoto(photo: Blob): Promise<string> {
  const send = () => api<{ upload: string }>('upload', { method: 'POST', body: photo })
  try {
    return (await send()).upload
  } catch (error) {
    // One automatic second try for hiccups
    if (!(error instanceof ApiError) || (error.status !== 0 && error.status < 500)) throw error
    await new Promise(resolve => setTimeout(resolve, 1500))
    return (await send()).upload
  }
}

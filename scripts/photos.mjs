// Turns raw project photos and videos into web-ready files for the site.
//
//   1. Put one folder per project inside /photos (this folder is not committed).
//      Folder names can be the Google Drive names ("project 1- Manvith Reddy Residence")
//      — "project N" is matched to the project with `order: N` in lib/data/projects.ts —
//      or a project's slug ("manvith-reddy-residence").
//   2. Run:  npm run photos
//
// Photos are rotated upright, resized to at most 2000px on their longest side and saved
// as WebP: public/projects/<slug>/01.webp, 02.webp, …
// Videos are compressed to at most 1280px (H.264 MP4, sound kept) with a poster frame:
// public/projects/<slug>/video-01.mp4 + video-01.webp. Unchanged videos are not
// re-compressed on later runs. The list is written to lib/data/project-photos.json,
// which the site reads automatically.
//
// Order and labels:
//   - photos are sorted by file name (1, 2, 10 — not 1, 10, 2); subfolders are included
//   - the project's `coverPhoto` file (set in lib/data/projects.ts), or else a file with
//     "cover" in its name, becomes the first photo (the home-page tile)
//   - videos come right after the cover, so they show in the thumbnail strip
//   - a file or subfolder with "render" in its name is labelled as a 3D render

import fs from 'node:fs/promises'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'

const run = promisify(execFile)
const ROOT = process.cwd()
const RAW_DIR = path.join(ROOT, 'photos')
const OUT_DIR = path.join(ROOT, 'public', 'projects')
const MANIFEST = path.join(ROOT, 'lib', 'data', 'project-photos.json')
const VIDEO_CACHE = path.join(RAW_DIR, '.video-cache.json')
const PHOTO_MAX_EDGE = 2000
const PHOTO_QUALITY = 80
const VIDEO_MAX_EDGE = 1280
const VIDEO_CRF = 28            // higher = smaller file, lower quality (23–30 is sensible)
const COPY_LIMIT_MB = 30        // without ffmpeg, videos up to this size are copied as-is
const IMAGE_EXT = /\.(jpe?g|png|webp|tiff?|avif|heic|heif)$/i
const VIDEO_EXT = /\.(mp4|mov|m4v|webm)$/i

// ffmpeg: from the ffmpeg-static package if installed, else from the system PATH
let FFMPEG = null
try { FFMPEG = createRequire(import.meta.url)('ffmpeg-static') } catch { /* not installed */ }
if (!FFMPEG) {
  try { await run('ffmpeg', ['-version']); FFMPEG = 'ffmpeg' } catch { /* not on PATH */ }
}

const { projects } = await import(pathToFileURL(path.join(ROOT, 'lib', 'data', 'projects.ts')).href)
const bySlug = new Map(projects.map(p => [p.slug, p]))
const byOrder = new Map(projects.map(p => [p.order, p]))

function matchProject(folderName) {
  const name = folderName.trim().toLowerCase()
  if (bySlug.has(name)) return bySlug.get(name)
  const m = name.match(/project\s*[-_#]?\s*(\d+)/)
  return m ? byOrder.get(Number(m[1])) : undefined
}

async function listFiles(dir, test, rel = '') {
  const entries = await fs.readdir(path.join(dir, rel), { withFileTypes: true })
  const files = []
  for (const e of entries) {
    const r = path.join(rel, e.name)
    if (e.isDirectory()) files.push(...await listFiles(dir, test, r))
    else if (test.test(e.name)) files.push(r)
  }
  return files
}

const byName = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })
const exists = p => fs.access(p).then(() => true, () => false)

async function compressVideo(input, output) {
  const tmp = output + '.part.mp4'
  const fit = `scale='if(gt(iw,ih),min(${VIDEO_MAX_EDGE},iw),-2)':'if(gt(iw,ih),-2,min(${VIDEO_MAX_EDGE},ih))'`
  await run(FFMPEG, [
    '-y', '-hide_banner', '-loglevel', 'error', '-i', input,
    '-vf', fit, '-c:v', 'libx264', '-preset', 'medium', '-crf', String(VIDEO_CRF), '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', tmp,
  ], { maxBuffer: 16 * 1024 * 1024 })
  await fs.rename(tmp, output)
}

async function videoPoster(video, output) {
  for (const at of ['1', '0']) {   // 1s in, or the first frame for very short clips
    const { stdout } = await run(FFMPEG, [
      '-hide_banner', '-loglevel', 'error', '-ss', at, '-i', video,
      '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-',
    ], { encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 })
    if (stdout.length) {
      await sharp(stdout).webp({ quality: PHOTO_QUALITY }).toFile(output)
      return true
    }
  }
  return false
}

// ─── Run ──────────────────────────────────────────────────────────────────────
let manifest = {}
try { manifest = JSON.parse(await fs.readFile(MANIFEST, 'utf8')) } catch { /* first run */ }
let videoCache = {}
try { videoCache = JSON.parse(await fs.readFile(VIDEO_CACHE, 'utf8')) } catch { /* first run */ }

let folders = []
try {
  folders = (await fs.readdir(RAW_DIR, { withFileTypes: true })).filter(e => e.isDirectory())
} catch {
  console.error(`No /photos folder found. Create ${RAW_DIR} and put one folder per project inside.`)
  process.exit(1)
}
if (!FFMPEG) console.warn(`⚠  ffmpeg not found — videos up to ${COPY_LIMIT_MB}MB are copied uncompressed, larger ones skipped.\n`)

let failed = 0
for (const folder of folders) {
  const project = matchProject(folder.name)
  if (!project) {
    console.warn(`⚠  Skipped "${folder.name}" — name it "project N" or a project slug.`)
    continue
  }

  const src = path.join(RAW_DIR, folder.name)
  const coverName = project.coverPhoto?.toLowerCase()
  const isCover = f => coverName
    ? path.basename(f).toLowerCase() === coverName
    : /cover/i.test(path.basename(f))
  const imageFiles = (await listFiles(src, IMAGE_EXT)).sort((a, b) =>
    isCover(a) !== isCover(b) ? (isCover(a) ? -1 : 1) : byName.compare(a, b))
  const videoFiles = (await listFiles(src, VIDEO_EXT)).sort(byName.compare)
  if (coverName && !imageFiles.some(isCover)) {
    console.warn(`⚠  ${project.title}: coverPhoto "${project.coverPhoto}" not found — using the first file.`)
  }
  if (imageFiles.length + videoFiles.length === 0) {
    console.warn(`⚠  "${folder.name}" has no photos or videos — skipped.`)
    continue
  }

  const out = path.join(OUT_DIR, project.slug)
  await fs.mkdir(out, { recursive: true })
  const produced = new Set()

  // Photos
  const photos = []
  for (const file of imageFiles) {
    const name = `${String(photos.length + 1).padStart(2, '0')}.webp`
    try {
      await sharp(path.join(src, file))
        .rotate()
        .resize({ width: PHOTO_MAX_EDGE, height: PHOTO_MAX_EDGE, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: PHOTO_QUALITY })
        .toFile(path.join(out, name))
    } catch (err) {
      failed++
      const hint = /\.hei[cf]$/i.test(file) ? ' (HEIC isn\'t supported — export it as JPG)' : ''
      console.warn(`   ✗ ${folder.name}/${file}${hint}: ${err.message.split('\n')[0]}`)
      continue
    }
    produced.add(name)
    const photo = { src: `/projects/${project.slug}/${name}` }
    if (/render/i.test(file)) photo.kind = 'render'
    photos.push(photo)
  }

  // Videos
  const videos = []
  for (const file of videoFiles) {
    const base = `video-${String(videos.length + 1).padStart(2, '0')}`
    const mp4 = `${base}.mp4`, poster = `${base}.webp`
    const input = path.join(src, file)
    const stat = await fs.stat(input)
    const sig = `${file}|${stat.size}|${Math.round(stat.mtimeMs)}|${FFMPEG ? VIDEO_CRF : 'copy'}`
    const key = `${project.slug}/${base}`
    let hasPoster = await exists(path.join(out, poster))

    try {
      if (videoCache[key] === sig && await exists(path.join(out, mp4))) {
        // unchanged since the last run — keep the existing files
      } else if (FFMPEG) {
        process.stdout.write(`   … compressing ${path.basename(file)} (${(stat.size / 1048576).toFixed(0)}MB)\n`)
        await compressVideo(input, path.join(out, mp4))
        hasPoster = await videoPoster(path.join(out, mp4), path.join(out, poster))
      } else if (stat.size <= COPY_LIMIT_MB * 1048576) {
        await fs.copyFile(input, path.join(out, mp4))
        hasPoster = false
      } else {
        console.warn(`   ✗ ${folder.name}/${file}: ${(stat.size / 1048576).toFixed(0)}MB is too big to copy without ffmpeg — skipped`)
        failed++
        continue
      }
    } catch (err) {
      failed++
      console.warn(`   ✗ ${folder.name}/${file}: ${String(err.stderr || err.message).split('\n')[0]}`)
      continue
    }
    videoCache[key] = sig
    produced.add(mp4)
    if (hasPoster) produced.add(poster)
    const video = { type: 'video', src: `/projects/${project.slug}/${mp4}` }
    if (hasPoster) video.poster = `/projects/${project.slug}/${poster}`
    videos.push(video)
  }

  // Remove files from earlier runs that are no longer produced
  for (const f of await fs.readdir(out)) {
    if (!produced.has(f)) await fs.rm(path.join(out, f), { force: true })
  }

  manifest[project.slug] = photos.length
    ? [photos[0], ...videos, ...photos.slice(1)]
    : videos
  const vNote = videos.length ? `, ${videos.length} video${videos.length === 1 ? '' : 's'}` : ''
  console.log(`✓ ${project.title}: ${photos.length} photo${photos.length === 1 ? '' : 's'}${vNote}`)
}

// Keep entries for projects processed earlier, but drop any whose output folder is gone
for (const slug of Object.keys(manifest)) {
  if (!await exists(path.join(OUT_DIR, slug))) delete manifest[slug]
}

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
await fs.writeFile(VIDEO_CACHE, JSON.stringify(videoCache, null, 2) + '\n')
console.log(`\nWrote ${path.relative(ROOT, MANIFEST)}${failed ? ` — ${failed} file(s) failed, see above` : ''}`)

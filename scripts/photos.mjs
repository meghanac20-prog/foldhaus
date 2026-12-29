// Adds new project photos and videos to the site.
//
//   1. Put one folder per project inside /photos (this folder is not committed).
//      Folder names can be the Google Drive names ("project 1- Manvith Reddy Residence"),
//      where "project N" is matched to the project with `folder: N` in
//      lib/data/projects.json, or a project's slug ("manvith-reddy-residence").
//   2. Get the latest site content first (git pull), then run:  npm run photos
//
// Only files that were never added before are processed. The order chosen on the /admin
// page is kept, and photos removed there stay removed: files already handled are remembered
// in scripts/photos-imported.json (by content, so renaming a file doesn't matter).
//
// Photos are rotated upright, resized to at most 2000px on their longest side and saved
// as WebP. Videos are compressed to at most 1280px (H.264 MP4, sound kept) with a poster
// frame. Files go to public/projects/<slug>/ and the list to lib/data/project-photos.json.
//
// Where new files go:
//   - project without photos yet: cover (a file with "cover" in its name, or else the first
//     by name), then videos, then the other photos by name (1, 2, 10, not 1, 10, 2)
//   - project that already has photos: added at the end; reorder them on the /admin page
//   - a file or subfolder with "render" in its name is labelled as a 3D render

import fs from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createRequire } from 'node:module'
import sharp from 'sharp'

const run = promisify(execFile)
const ROOT = process.cwd()
const RAW_DIR = path.join(ROOT, 'photos')
const OUT_DIR = path.join(ROOT, 'public', 'projects')
const MANIFEST = path.join(ROOT, 'lib', 'data', 'project-photos.json')
const PROJECTS = path.join(ROOT, 'lib', 'data', 'projects.json')
const IMPORTED = path.join(ROOT, 'scripts', 'photos-imported.json')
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

const projects = JSON.parse(await fs.readFile(PROJECTS, 'utf8'))
const bySlug = new Map(projects.map(p => [p.slug, p]))
const byFolder = new Map(projects.filter(p => p.folder).map(p => [p.folder, p]))

function matchProject(folderName) {
  const name = folderName.trim().toLowerCase()
  if (bySlug.has(name)) return bySlug.get(name)
  const m = name.match(/project\s*[-_#]?\s*(\d+)/)
  return m ? byFolder.get(Number(m[1])) : undefined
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
const isCover = f => /cover/i.test(path.basename(f))

async function hashFile(file) {
  const hash = createHash('sha1')
  for await (const chunk of createReadStream(file)) hash.update(chunk)
  return hash.digest('hex')
}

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
const readJson = async (file, fallback) => {
  let text
  try { text = await fs.readFile(file, 'utf8') } catch { return fallback }
  return JSON.parse(text)   // a damaged file must stop the run, not be replaced by an empty one
}
const manifest = await readJson(MANIFEST, {})
const imported = await readJson(IMPORTED, {})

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
  const known = new Set(imported[project.slug] ?? [])
  const pickNew = async files => {
    const fresh = []
    for (const file of files) {
      const hash = await hashFile(path.join(src, file))
      if (known.has(hash)) continue
      known.add(hash)   // also skips a second copy of the same file
      fresh.push({ file, hash, id: hash.slice(0, 10) })
    }
    return fresh
  }
  const newImages = await pickNew((await listFiles(src, IMAGE_EXT)).sort((a, b) =>
    isCover(a) !== isCover(b) ? (isCover(a) ? -1 : 1) : byName.compare(a, b)))
  const newVideos = await pickNew((await listFiles(src, VIDEO_EXT)).sort(byName.compare))
  if (newImages.length + newVideos.length === 0) {
    console.log(`· ${project.title}: nothing new`)
    continue
  }

  const out = path.join(OUT_DIR, project.slug)
  await fs.mkdir(out, { recursive: true })
  const done = []

  // Photos
  const photos = []
  for (const { file, hash, id } of newImages) {
    const name = `photo-${id}.webp`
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
    const photo = { src: `/projects/${project.slug}/${name}` }
    if (/render/i.test(file)) photo.kind = 'render'
    photos.push(photo)
    done.push(hash)
  }

  // Videos
  const videos = []
  for (const { file, hash, id } of newVideos) {
    const mp4 = `video-${id}.mp4`, poster = `video-${id}.webp`
    const input = path.join(src, file)
    const { size } = await fs.stat(input)
    let hasPoster = false
    try {
      if (FFMPEG) {
        process.stdout.write(`   … compressing ${path.basename(file)} (${(size / 1048576).toFixed(0)}MB)\n`)
        await compressVideo(input, path.join(out, mp4))
        hasPoster = await videoPoster(path.join(out, mp4), path.join(out, poster))
      } else if (size <= COPY_LIMIT_MB * 1048576) {
        await fs.copyFile(input, path.join(out, mp4))
      } else {
        console.warn(`   ✗ ${folder.name}/${file}: ${(size / 1048576).toFixed(0)}MB is too big to copy without ffmpeg — skipped`)
        failed++
        continue
      }
    } catch (err) {
      failed++
      console.warn(`   ✗ ${folder.name}/${file}: ${String(err.stderr || err.message).split('\n')[0]}`)
      continue
    }
    const video = { type: 'video', src: `/projects/${project.slug}/${mp4}` }
    if (hasPoster) video.poster = `/projects/${project.slug}/${poster}`
    videos.push(video)
    done.push(hash)
  }

  const current = manifest[project.slug] ?? []
  manifest[project.slug] = current.length
    ? [...current, ...photos, ...videos]
    : [...photos.slice(0, 1), ...videos, ...photos.slice(1)]
  if (manifest[project.slug].length === 0) delete manifest[project.slug]
  imported[project.slug] = [...(imported[project.slug] ?? []), ...done]

  // Saved after every project, so an interrupted run loses nothing
  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
  await fs.writeFile(IMPORTED, JSON.stringify(imported, null, 2) + '\n')
  console.log(`✓ ${project.title}: ${photos.length} photo${photos.length === 1 ? '' : 's'}, ${videos.length} video${videos.length === 1 ? '' : 's'} added`)
}

if (failed) console.log(`\n${failed} file(s) failed, see above.`)

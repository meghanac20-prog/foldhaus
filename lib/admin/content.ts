import 'server-only'
import { createHash } from 'node:crypto'
import { z } from 'zod'
import type { ProjectRecord } from '@/lib/data/projects'
import {
  CATEGORIES, isNewId, toParagraphs, type AdminContent, type AdminMedia, type AdminProject,
} from './types'
import { AdminError, commit, getHead, listFiles, readFile, type FileChange, type Head } from './github'

const PROJECTS_FILE = 'lib/data/projects.json'
const MEDIA_FILE = 'lib/data/project-photos.json'

/** One entry in project-photos.json. */
interface MediaRecord { type?: 'video'; src: string; poster?: string; caption?: string; kind?: string }
type MediaRecords = Record<string, MediaRecord[]>

interface Published { head: Head; version: string; records: ProjectRecord[]; media: MediaRecords }

async function readPublished(): Promise<Published> {
  const head = await getHead()
  const [projectsText, mediaText] = await Promise.all(
    [PROJECTS_FILE, MEDIA_FILE].map(async file => (await readFile(file, head.commit)).text()))
  return {
    head,
    version: createHash('sha1').update(projectsText).update('\0').update(mediaText).digest('hex'),
    records: JSON.parse(projectsText),
    media: JSON.parse(mediaText),
  }
}

const joinParagraphs = (paragraphs: string[] | undefined) => (paragraphs ?? []).join('\n\n')

function toAdmin({ version, records, media }: Published): AdminContent {
  return {
    version,
    projects: records.map(r => ({
      id: r.slug,
      title: r.title,
      category: r.category,
      location: r.location,
      area: r.area ?? '',
      scope: r.scope ?? '',
      year: r.year?.toString() ?? '',
      progress: r.progress ?? null,
      what: joinParagraphs(r.what),
      why: joinParagraphs(r.why),
      how: joinParagraphs(r.how),
      media: (media[r.slug] ?? []).map((m): AdminMedia => ({
        key: m.src,
        type: m.type === 'video' ? 'video' : 'image',
        src: m.src,
        poster: m.poster,
      })),
    })),
  }
}

export async function loadContent(): Promise<AdminContent & { keyExpires?: string }> {
  const published = await readPublished()
  return { ...toAdmin(published), keyExpires: published.head.keyExpires }
}

// ─── Publish ──────────────────────────────────────────────────────────────────

const line = (max: number) => z.string().max(max).transform(s => s.replace(/\s+/g, ' ').trim())
const text = z.string().max(20000)

const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,80}$/),
  title: line(120),
  category: z.enum(CATEGORIES),
  location: line(160),
  area: line(160),
  scope: line(160),
  year: z.string().trim().regex(/^(\d{4})?$/, 'Year must be 4 digits'),
  progress: z.number().int().min(0).max(100).nullable(),
  what: text,
  why: text,
  how: text,
  media: z.array(z.object({
    key: z.string().max(300),
    type: z.enum(['image', 'video']),
    src: z.string().max(300).optional(),
    poster: z.string().max(300).optional(),
    upload: z.string().regex(/^[0-9a-f]{40}$/).optional(),
  })).max(300),
})

export const publishSchema = z.object({
  version: z.string().max(100),
  projects: z.array(projectSchema).min(1).max(300),
})

function makeSlug(title: string, taken: Set<string>): string {
  const base = title
    .normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .slice(0, 60).replace(/-+$/, '')
  // "new-…" marks unpublished projects in the editor, so no real project may start with it
  const safe = !base ? 'project' : isNewId(base) ? `project-${base}` : base
  let slug = safe
  for (let n = 2; taken.has(slug); n++) slug = `${safe}-${n}`
  return slug
}

/** Keeps the original's extra fields and key order; empty optional fields are left out. */
function toRecord(p: AdminProject, slug: string, original?: ProjectRecord): ProjectRecord {
  const what = toParagraphs(p.what), why = toParagraphs(p.why), how = toParagraphs(p.how)
  const record: ProjectRecord = {
    ...(original ?? { slug, title: '', category: p.category, location: '', what: [] }),
    slug,
    title: p.title,
    category: p.category,
    location: p.location,
    area: p.area || undefined,
    scope: p.scope || undefined,
    year: p.year ? Number(p.year) : undefined,
    what,
    why: why.length ? why : undefined,
    how: how.length ? how : undefined,
    progress: p.progress ?? undefined,
  }
  // The search-engine description was written for the old text
  if (original && joinParagraphs(original.what) !== joinParagraphs(what)) delete record.summary
  return record
}

function describe(before: ProjectRecord[], after: ProjectRecord[], changed: Set<string>): string {
  const old = new Set(before.map(r => r.slug)), kept = new Set(after.map(r => r.slug))
  const parts = [
    ['add', after.filter(r => !old.has(r.slug))],
    ['update', after.filter(r => old.has(r.slug) && changed.has(r.slug))],
    ['remove', before.filter(r => !kept.has(r.slug))],
  ] as const
  const summary = parts.filter(([, list]) => list.length)
    .map(([verb, list]) => `${verb} ${list.map(r => r.title).join(', ')}`).join('; ')
  return `Admin page: ${summary || 'reorder projects'}`
}

export type PublishResult =
  | { status: 'published'; commit: string; content: AdminContent }
  | { status: 'unchanged'; content: AdminContent }
  /** The published content is newer than what the editor started from. */
  | { status: 'outdated'; content: AdminContent }

export async function publish(input: z.infer<typeof publishSchema>, attempt = 1): Promise<PublishResult> {
  const published = await readPublished()
  if (published.version !== input.version) return { status: 'outdated', content: toAdmin(published) }

  const originals = new Map(published.records.map(r => [r.slug, r]))
  const taken = new Set(originals.keys())
  const seen = new Set<string>()
  const records: ProjectRecord[] = []
  const media: MediaRecords = {}
  const changed = new Set<string>()
  const uploads = new Map<string, string>() // path → blob

  for (const project of input.projects) {
    if (seen.has(project.id)) throw new AdminError('The same project was sent twice. Reload the page and try again.', 400)
    seen.add(project.id)
    const name = project.title || 'the new project'
    if (!project.title) throw new AdminError('A project has no name yet.', 400)
    if (!project.location) throw new AdminError(`Add a location to ${name}.`, 400)
    if (!toParagraphs(project.what).length) throw new AdminError(`Write the "What" text for ${name}.`, 400)

    const original = originals.get(project.id)
    if (!original && !isNewId(project.id)) {
      throw new AdminError(`${name} no longer exists on the website. Reload the page and try again.`, 400)
    }
    const slug = original ? original.slug : makeSlug(project.title, taken)
    taken.add(slug)
    const record = toRecord(project, slug, original)
    records.push(record)

    const existing = new Map((original ? published.media[slug] ?? [] : []).map(m => [m.src, m]))
    const items: MediaRecord[] = []
    for (const item of project.media) {
      let entry: MediaRecord | undefined
      if (item.upload) {
        const src = `/projects/${slug}/photo-${item.upload.slice(0, 10)}.webp`
        uploads.set(`public${src}`, item.upload)
        entry = existing.get(src) ?? { src }
      } else {
        entry = existing.get(item.src ?? '')
        if (!entry) throw new AdminError(`A photo of ${name} is no longer on the website. Reload the page and try again.`, 400)
      }
      // The same photo added twice is shown once
      if (!items.some(i => i.src === entry.src)) items.push(entry)
    }
    if (items.length) media[slug] = items
    if (JSON.stringify([record, items]) !== JSON.stringify([original, published.media[slug] ?? []])) changed.add(slug)
  }

  const sameOrder = records.map(r => r.slug).join() === published.records.map(r => r.slug).join()
  if (!changed.size && sameOrder) return { status: 'unchanged', content: toAdmin(published) }

  // Keep the entries of project-photos.json in their existing order, new projects last
  const orderedMedia: MediaRecords = {}
  for (const slug of [...Object.keys(published.media), ...Object.keys(media)]) {
    if (media[slug]) orderedMedia[slug] = media[slug]
  }

  // Files of removed photos and projects are deleted (they stay in the Git history)
  const filesOf = (all: MediaRecords) => Object.values(all).flat()
    .flatMap(m => [m.src, m.poster]).filter((s): s is string => !!s?.startsWith('/projects/')).map(s => `public${s}`)
  const stillUsed = new Set(filesOf(orderedMedia))
  const inRepo = await listFiles(published.head.commit)
  const removed = [...new Set(filesOf(published.media))].filter(f => !stillUsed.has(f) && inRepo.has(f))

  const serialise = (data: unknown) => JSON.stringify(data, null, 2) + '\n'
  const changes: FileChange[] = [
    { path: PROJECTS_FILE, content: serialise(records) },
    { path: MEDIA_FILE, content: serialise(orderedMedia) },
    ...[...uploads].map(([path, sha]) => ({ path, sha })),
    ...removed.map(path => ({ path, sha: null })),
  ]
  const sha = await commit(published.head.commit, describe(published.records, records, changed), changes)
  if (!sha) {
    // Someone pushed at the same moment: start again from the newer state
    if (attempt >= 3) throw new AdminError('The website is being changed by someone else right now. Try again in a minute.', 409)
    return publish(input, attempt + 1)
  }

  const version = createHash('sha1').update(serialise(records)).update('\0').update(serialise(orderedMedia)).digest('hex')
  return {
    status: 'published',
    commit: sha,
    content: toAdmin({ head: published.head, version, records, media: orderedMedia }),
  }
}

/** Starts a new build of the site without changing anything (after a failed one). */
export async function rebuild(): Promise<string> {
  const { commit: head } = await getHead()
  const sha = await commit(head, 'Admin page: try publishing again', [])
  if (!sha) throw new AdminError('The website is being changed by someone else right now. Try again in a minute.', 409)
  return sha
}

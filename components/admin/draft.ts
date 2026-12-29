import { isNewId, toParagraphs, type AdminContent, type AdminMedia, type AdminProject } from '@/lib/admin/types'

// Pure helpers for the unpublished changes ("draft") on the admin page.

export const newProject = (): AdminProject => ({
  id: `new-${Math.random().toString(36).slice(2, 10)}`,
  title: '', category: 'Residential', location: '', area: '', scope: '', year: '',
  progress: null, what: '', why: '', how: '', media: [],
})

/** Newly added photo that isn't stored yet (uploading or failed). */
export const isPending = (m: AdminMedia) => !m.src && !m.upload

/** The parts of a project that matter for the website, ignoring stray spaces. */
function comparable(p: AdminProject) {
  const line = (s: string) => s.replace(/\s+/g, ' ').trim()
  return {
    title: line(p.title), category: p.category, location: line(p.location),
    area: line(p.area), scope: line(p.scope), year: line(p.year), progress: p.progress,
    what: toParagraphs(p.what), why: toParagraphs(p.why), how: toParagraphs(p.how),
    media: p.media.map(m => m.src ?? m.upload ?? m.key),
  }
}
type Field = keyof ReturnType<typeof comparable>
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

export const isBlank = (p: AdminProject) => same(comparable(p), comparable({ ...newProject(), category: p.category }))

const FIELD_NAMES: Record<Field, string> = {
  title: 'name', category: 'category', location: 'location', area: 'area', scope: 'scope', year: 'year',
  progress: 'progress bar', what: 'What', why: 'Why', how: 'How', media: 'photos',
}

export interface Change { id: string; title: string; detail: string }

/** What would change on the website, in words. */
export function listChanges(published: AdminProject[], draft: AdminProject[]): Change[] {
  const before = new Map(published.map(p => [p.id, p]))
  const after = new Set(draft.map(p => p.id))
  const changes: Change[] = []
  for (const p of draft) {
    const old = before.get(p.id)
    if (!old) {
      changes.push({ id: p.id, title: p.title.trim() || 'Project without a name', detail: 'new project' })
      continue
    }
    const a = comparable(old), b = comparable(p)
    const fields = (Object.keys(FIELD_NAMES) as Field[]).filter(f => !same(a[f], b[f]))
    if (fields.length) {
      changes.push({ id: p.id, title: p.title.trim() || old.title, detail: `changed ${fields.map(f => FIELD_NAMES[f]).join(', ')}` })
    }
  }
  for (const p of published) {
    if (!after.has(p.id)) changes.push({ id: p.id, title: p.title, detail: 'removed from the website' })
  }
  const kept = published.filter(p => after.has(p.id)).map(p => p.id)
  const now = draft.filter(p => before.has(p.id)).map(p => p.id)
  if (!same(kept, now)) changes.push({ id: 'order', title: 'Order of projects', detail: 'changed' })
  return changes
}

/** What still has to be filled in before the project can go on the website. */
export function missingFields(p: AdminProject): string[] {
  return [
    !p.title.trim() && 'name',
    !p.location.trim() && 'location',
    !toParagraphs(p.what).length && 'What text',
    !/^(\d{4})?$/.test(p.year.trim()) && 'year with 4 digits',
  ].filter((s): s is string => !!s)
}

/**
 * Applies the changes made since `base` to newer published content: anything changed here
 * wins, everything else comes from `theirs`. Used after a reload and when the website was
 * changed from somewhere else in the meantime.
 */
export function rebase(base: AdminProject[], mine: AdminProject[], theirs: AdminProject[]): AdminProject[] {
  const baseById = new Map(base.map(p => [p.id, p]))
  const theirsById = new Map(theirs.map(p => [p.id, p]))
  const mineIds = new Set(mine.map(p => p.id))

  const merged: AdminProject[] = []
  for (const p of mine) {
    const old = baseById.get(p.id), their = theirsById.get(p.id)
    if (isNewId(p.id)) {
      // Already published, but the confirmation got lost (e.g. the connection dropped)
      const text = ({ title, location, what }: ReturnType<typeof comparable>) => [title, location, what]
      const twin = theirs.some(t => !baseById.has(t.id) && same(text(comparable(t)), text(comparable(p))))
      if (!twin) merged.push(p)
      continue
    }
    if (!their) continue // removed from the website elsewhere
    if (!old) { merged.push(their); continue }
    const a = comparable(old), b = comparable(p)
    const result = { ...their }
    for (const field of Object.keys(FIELD_NAMES) as Field[]) {
      if (same(a[field], b[field])) continue
      if (field === 'media') result.media = rebaseMedia(old.media, p.media, their.media)
      else Object.assign(result, { [field]: p[field] })
    }
    merged.push(result)
  }

  const inBoth = (list: AdminProject[]) => list.filter(p => baseById.has(p.id) && mineIds.has(p.id)).map(p => p.id)
  if (same(inBoth(base), inBoth(mine))) {
    // Order untouched here: use the published one, with new projects where they were put
    const byId = new Map(merged.map(p => [p.id, p]))
    const ordered = theirs.filter(p => byId.has(p.id) || !baseById.has(p.id)).map(p => byId.get(p.id) ?? p)
    mine.forEach((p, i) => { if (isNewId(p.id) && byId.has(p.id)) ordered.splice(i, 0, p) })
    return ordered
  }
  return [...merged, ...theirs.filter(p => !baseById.has(p.id) && !mineIds.has(p.id))]
}

function rebaseMedia(base: AdminMedia[], mine: AdminMedia[], theirs: AdminMedia[]): AdminMedia[] {
  const theirsBySrc = new Map(theirs.map(m => [m.src, m]))
  const result: AdminMedia[] = []
  for (const m of mine) {
    // A photo added here may have been published already: its file name contains the upload id
    const item = m.upload
      ? theirs.find(t => t.src?.endsWith(`/photo-${m.upload!.slice(0, 10)}.webp`)) ?? m
      : m.src ? theirsBySrc.get(m.src) : m
    if (item && !result.some(r => r.key === item.key)) result.push(item)
  }
  const added = theirs.filter(t => !base.some(m => m.src === t.src) && !result.some(r => r.src === t.src))
  return [...result, ...added]
}

// ─── Kept in the browser, so closing the page by accident loses nothing ───────
const DRAFT_KEY = 'foldhaus-admin-draft'

export interface StoredDraft { base: AdminContent; projects: AdminProject[] }

export function saveDraft(draft: StoredDraft | null): void {
  try {
    if (!draft) return localStorage.removeItem(DRAFT_KEY)
    const projects = draft.projects.map(p => ({ ...p, media: p.media.filter(m => !isPending(m)) }))
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ base: draft.base, projects }))
  } catch { /* storage full or blocked: the page still works */ }
}

export function readDraft(): StoredDraft | null {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null')
    return Array.isArray(draft?.projects) && Array.isArray(draft?.base?.projects) ? draft : null
  } catch {
    return null
  }
}

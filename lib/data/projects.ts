import type { Project } from '@/lib/types'
import records from './projects.json'

// ─── Data ────────────────────────────────────────────────────────────────
// The text lives in projects.json, which the private /admin page edits. The order
// in that file is the order on the home page. Photos and videos are listed in
// project-photos.json (see project-images.ts).
//
// `why` and `how` are left out until the copy is ready.

/** One entry of projects.json. */
export interface ProjectRecord
  extends Omit<Project, 'summary' | 'gallery' | 'featured' | 'order'> {
  /** Number in the project's /photos folder name ("project 3 …"), for `npm run photos`. */
  folder?: number
  /** Left out = made from the What text. */
  summary?: string
}

const SUMMARY_LENGTH = 160 // about what search engines show

function summarise(what: string[]): string {
  const text = what.join(' ')
  if (text.length <= SUMMARY_LENGTH) return text
  return text.slice(0, SUMMARY_LENGTH - 1).replace(/\s+\S*$/, '') + '…'
}

export const projects: Project[] = (records as unknown as ProjectRecord[]).map((record, i) => ({
  ...record,
  summary: record.summary ?? summarise(record.what),
  gallery: [],
  featured: true,
  order: i + 1,
}))

// ─── Pure Functions (No Mutation) ─────────────────────────────────────────
export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured)
}

export function getAllProjects(): Project[] {
  return [...projects]
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

export function getAdjacentProject(slug: string): Project | undefined {
  const idx = projects.findIndex(p => p.slug === slug)
  if (idx === -1) return undefined
  return projects[(idx + 1) % projects.length]
}

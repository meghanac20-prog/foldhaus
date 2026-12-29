import type { ProjectCategory } from '@/lib/types'

export const CATEGORIES: ProjectCategory[] = ['Residential', 'Commercial', 'Hospitality', 'Healthcare']

/** A photo or video in the editor: already on the site (`src`), or newly added (`upload`). */
export interface AdminMedia {
  /** Unique within the project; never changes while editing. */
  key: string
  type: 'image' | 'video'
  src?: string
  poster?: string
  /** Newly added photo: id of the file waiting on GitHub until the next publish. */
  upload?: string
}

/** A project as the editor holds it. Text fields are plain strings; '' = not set. */
export interface AdminProject {
  /** The project's slug, or `new-…` until it is first published. */
  id: string
  title: string
  category: ProjectCategory
  location: string
  area: string
  scope: string
  year: string
  /** null = no progress bar */
  progress: number | null
  what: string
  why: string
  how: string
  media: AdminMedia[]
}

export interface AdminContent {
  /** Changes whenever the published content changes; sent back on publish. */
  version: string
  projects: AdminProject[]
}

export interface ContentResponse extends AdminContent {
  /** True when this copy of the site publishes to the live website. */
  live: boolean
  branch: string
  /** ISO date on which the GitHub key stops working, if known. */
  keyExpires?: string
}

export const isNewId = (id: string) => id.startsWith('new-')

/** Every line is its own paragraph; blank lines are only spacing. */
export const toParagraphs = (text: string) =>
  text.split(/\r?\n/).map(line => line.trim()).filter(Boolean)

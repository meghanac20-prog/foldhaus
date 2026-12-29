export type ProjectCategory = 'Residential' | 'Commercial' | 'Hospitality' | 'Healthcare'
export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept'
export type GalleryLayout = 'full' | 'half-left' | 'half-right' | 'portrait'

/** 'photo' = real photograph of the built space, 'render' = 3D visualisation. */
export type ImageKind = 'photo' | 'render'

/** One item in a project's gallery — a photo, or a video when `type` is 'video'. */
export interface GalleryImage {
  /** Defaults to 'image'. */
  type?: 'image' | 'video'
  src: string
  /** Videos only: still frame shown in thumbnails and before playback. */
  poster?: string
  alt: string
  caption?: string
  /** Defaults to 'photo'. Renders are labelled as such in the image viewer. */
  kind?: ImageKind
  /** Legacy field from the old slider layout; not used by the current pages. */
  layout?: GalleryLayout
}

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  location: string
  // Optional details — each one shows in the project page's details table only when set.
  year?: number
  area?: string
  /** e.g. 'Interior turnkey', 'Interior renovation' */
  scope?: string
  status?: ProjectStatus
  /** 0–100. Shown as the progress bar above the project name. Leave out to hide the bar. */
  progress?: number
  client?: string
  photographer?: string
  /** File name (in the project's /photos folder) to use as the cover when running
   *  `npm run photos`, e.g. 'A7_08651-Edit.jpg'. Without it, the first file by name is used. */
  coverPhoto?: string
  /** Cover photo: the home-page tile and the first image on the project page.
   *  Leave out until photos are ready — a "Photographs coming soon" box shows instead. */
  heroImage?: string
  heroImageAlt?: string
  /** One sentence; used as the page description for search engines and link previews. */
  summary: string
  /** Project page — WHAT?: brief, scope and requirements. One string per paragraph. */
  what: string[]
  /** Project page — WHY?: design intent, concept, challenges, timeline and story.
   *  Leave out to show a placeholder. */
  why?: string[]
  /** Project page — HOW?: design approach, challenges and solutions.
   *  Leave out to show a placeholder. */
  how?: string[]
  /** Shown after heroImage on the project page, in this order. */
  gallery: GalleryImage[]
  featured: boolean
  order: number
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  image: string
}

export interface PressItem {
  publication: string
  title: string
  date: string
  url?: string
}

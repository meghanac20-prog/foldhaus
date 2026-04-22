export type ProjectCategory = 'Residential' | 'Commercial' | 'Hospitality'
export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept'
export type GalleryLayout = 'full' | 'half-left' | 'half-right' | 'portrait'

export interface GalleryImage {
  src: string
  alt: string
  caption?: string
  layout: GalleryLayout
}

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  location: string
  year: number
  area: string
  status: ProjectStatus
  client?: string
  photographer?: string
  heroImage: string
  heroImageAlt: string
  summary: string
  narrative: string[]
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

import type { Project } from '@/lib/types'

// ─── Data ────────────────────────────────────────────────────────────────
// Order here = order on the home page, and `order: N` matches the "project N"
// photo folder. `why` and `how` are left out until the copy is ready; the
// project page shows a placeholder for them meanwhile.
//
// Photos: put the project's folder in /photos and run `npm run photos`. The
// result replaces `heroImage` / `gallery` below. Those two fields are only
// used for projects that have no processed photos yet.
export const projects: Project[] = [
  {
    slug: 'manvith-reddy-residence',
    title: 'Manvith Reddy Residence',
    category: 'Residential',
    location: 'Janwada, Hyderabad',
    area: '18,000 sq ft built-up · 1 acre site',
    summary:
      'An 18,000 sq ft family residence on a one-acre site in Janwada, Hyderabad, with a volleyball court, an outhouse and a party lawn.',
    what: [
      'A family residence in Janwada, Hyderabad, with 18,000 sq ft built up on a one-acre site.',
      'A home for a family of seven, along with a volleyball court, an outhouse and a party lawn.',
    ],
    why: [
      'The client, Mr Manvith Reddy, is a childhood friend. He came to me for help finding a good architecture studio to design his large home. At the time I was still working at a firm. After consulting a lot of architects in the city, he asked, “Why don’t you do it?”',
      'It was a scary decision to take on the project, but there was real comfort in designing a close friend’s home and figuring things out together.',
      'They wanted a simple layout. Nothing unusual, just very spacious rooms and plenty of natural light.',
      'Then came the outhouse: the space where the client would spend a lot of time with his friends. We gave it hideout spots for noisy game nights, so they never disturb the main house.',
    ],
    gallery: [],
    featured: true,
    order: 1,
    progress: 78, // placeholder
  },

  {
    slug: 'notch-marketing-office',
    title: 'Notch Marketing Office',
    category: 'Commercial',
    location: 'Madhapur, Hyderabad',
    area: '2,000 sq ft',
    scope: 'Interior renovation',
    coverPhoto: '3.jpeg',
    summary: 'A 2,000 sq ft interior renovation of a marketing office in Madhapur, Hyderabad.',
    what: [
      'A 2,000 sq ft interior renovation of a marketing office in Madhapur, Hyderabad.',
      'A chic office space for a team that is constantly expanding.',
    ],
    gallery: [],
    featured: true,
    order: 2,
    progress: 92, // placeholder
  },

  {
    slug: 'clarion-organic',
    title: 'Clarion Organic',
    category: 'Commercial',
    location: 'Nellore, Andhra Pradesh',
    area: '3,500 sq ft',
    coverPhoto: 'A7_08651-Edit.jpg',
    summary:
      'A 3,500 sq ft organic store and juice farm in Nellore selling produce grown on its own farm, the first of its kind in the city.',
    what: [
      'A 3,500 sq ft organic store and juice farm in Nellore, Andhra Pradesh.',
      'The store sells produce grown on its own farm, the first of its kind in Nellore.',
    ],
    gallery: [],
    featured: true,
    order: 3,
    progress: 64, // placeholder
  },

  {
    slug: 'ambati-residence',
    title: "Ambati's Residence",
    category: 'Residential',
    location: 'Srinagar Colony, Hyderabad',
    area: '3,800 sq ft',
    scope: 'Interior turnkey',
    summary:
      'A 3,800 sq ft 4BHK flat in Srinagar Colony, Hyderabad, with contemporary interiors and a touch of Indian accents.',
    what: [
      'A 3,800 sq ft 4BHK flat in Srinagar Colony, Hyderabad, done as an interior turnkey project.',
      'A home for a family of four that is contemporary, with a touch of Indian accents.',
    ],
    gallery: [],
    featured: true,
    order: 4,
    progress: 85, // placeholder
  },

  {
    slug: 'gynaecology-gastro-clinic',
    title: 'Gynaecology and Gastro Clinic',
    category: 'Healthcare',
    location: 'Kokapet, Hyderabad',
    scope: 'Interior styling',
    summary:
      'Interior styling for a gynaecology and gastroenterology clinic run by a doctor couple in Kokapet, Hyderabad.',
    what: [
      'Interior styling for a gynaecology and gastroenterology clinic.',
      'A clinic for a doctor couple.',
    ],
    gallery: [],
    featured: true,
    order: 5,
    progress: 100, // placeholder
  },

  {
    slug: 'the-dental-clinic',
    title: 'Dental Clinic',
    category: 'Healthcare',
    location: 'Sainikpuri, Hyderabad',
    area: '1,400 sq ft',
    scope: 'Interior turnkey',
    coverPhoto: 'bc2c03aa-884d-47a7-af60-7cb45a69aeb3.jpg',
    summary: 'A 1,400 sq ft interior turnkey dental clinic in Sainikpuri, Hyderabad.',
    what: [
      'A 1,400 sq ft dental clinic in Sainikpuri, done as an interior turnkey project.',
    ],
    gallery: [],
    featured: true,
    order: 6,
    progress: 41, // placeholder
  },

  {
    slug: 'rajasekhar-home',
    title: "Rajasekhar's Home",
    category: 'Residential',
    location: 'Ananthapur, Andhra Pradesh',
    area: '1,500 sq ft',
    scope: 'Interior turnkey',
    summary: 'A 1,500 sq ft 3BHK flat in Ananthapur designed for a family of four.',
    what: [
      'A 1,500 sq ft 3BHK flat in Ananthapur, done as an interior turnkey project.',
      'A flat for a family of four.',
    ],
    gallery: [],
    featured: true,
    order: 7,
    progress: 57, // placeholder
  },

  {
    slug: 'surya-residence',
    title: "Surya's Residence",
    category: 'Residential',
    location: 'Manikonda, Hyderabad',
    area: '1,800 sq ft',
    scope: 'Interior turnkey',
    summary:
      'A 1,800 sq ft 3BHK flat in Manikonda, Hyderabad, for a young adult whose family visits occasionally.',
    what: [
      'A 1,800 sq ft 3BHK flat in Manikonda, done as an interior turnkey project.',
      'A flat for a young adult, with family that visits occasionally.',
    ],
    gallery: [],
    featured: true,
    order: 8,
    progress: 88, // placeholder
  },

  {
    slug: 'ram-gade-residence',
    title: "Ram Gade's Residence",
    category: 'Residential',
    location: 'BNR Hills, Hyderabad',
    area: '2,000 sq ft',
    scope: 'Interior turnkey',
    summary: 'A 2,000 sq ft 3BHK flat in BNR Hills, Hyderabad, designed for an elderly couple.',
    what: [
      'A 2,000 sq ft 3BHK flat in BNR Hills, done as an interior turnkey project.',
      'A flat for an elderly couple.',
    ],
    gallery: [],
    featured: true,
    order: 9,
    progress: 73, // placeholder
  },
]

// ─── Pure Functions (No Mutation) ─────────────────────────────────────────
export function getFeaturedProjects(): Project[] {
  return [...projects]
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order)
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

// Photos: see lib/data/project-images.ts (getProjectImages / getCoverImage).
// Kept out of this file because scripts/photos.mjs imports it directly with Node.

export function getAdjacentProject(slug: string): Project | undefined {
  const sorted = getAllProjects()
  const idx = sorted.findIndex((p) => p.slug === slug)
  if (idx === -1) return undefined
  return sorted[(idx + 1) % sorted.length]
}

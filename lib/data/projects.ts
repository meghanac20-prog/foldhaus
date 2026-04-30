import type { Project } from '@/lib/types'

// ─── Data ────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    slug: 'muduganti-residence',
    title: 'Muduganti Residence',
    category: 'Residential',
    location: 'Janwada, Telangana',
    year: 2025,
    area: '1,800 sq ft',
    status: 'Completed',
    client: 'Private',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550253/p1-1_ieg3yl.webp',
    heroImageAlt: 'Muduganti Residence — Janwada',
    summary:
      'A compact family home in Janwada designed around natural light and efficient spatial planning.',
    narrative: [
      'The brief called for a home that felt generous despite a modest footprint — achieved through a considered section and a palette that keeps every room connected to the outside.',
    ],
    gallery: [
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550253/p1-2_ds759v.webp',
        alt: 'Bedroom with natural light',
        layout: 'half-left',
      },
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777552376/Untitled_design_o7ta58.webp',
        alt: 'Kitchen with stone counters',
        layout: 'half-right',
      },
    ],
    featured: true,
    order: 1,
  },

  {
    slug: 'parkside-residence',
    title: 'Parkside Residence',
    category: 'Residential',
    location: 'Hyderabad, Telangana',
    year: 2023,
    area: '3,200 sq ft',
    status: 'Completed',
    client: 'Private',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550253/p2-1_e0zyju.webp',
    heroImageAlt: 'Parkside Residence — Hyderabad',
    summary:
      'A mid-size urban residence that balances openness with privacy across three floors.',
    narrative: [
      'Materiality is anchored in warm tones — limestone, aged brass, and linen — that age gracefully with the family.',
    ],
    gallery: [
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550253/p2-2_efht5q.webp',
        alt: 'Minimal living space',
        layout: 'half-left',
      },
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550253/p2-3_kwdzvb.webp',
        alt: 'Master bedroom',
        layout: 'half-right',
      },
    ],
    featured: true,
    order: 2,
  },

  {
    slug: 'clarion-organic-store',
    title: 'Clarion Organic Store',
    category: 'Commercial',
    location: 'Nellore, Andhra Pradesh',
    year: 2026,
    area: '1,700 sq ft',
    status: 'Completed',
    client: 'Clarion Organics',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550253/p3-1_isy4rw.webp',
    heroImageAlt: 'Clarion Organic Store — Nellore',
    summary:
      'A retail environment for an organic food brand built around raw material honesty and a tactile shopping experience.',
    narrative: [
      'Exposed natural finishes, warm timber shelving, and soft indirect lighting reinforce the brand values without resorting to ornament.',
    ],
    gallery: [
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550254/p3-2_encrym.webp',
        alt: 'Retail display area',
        layout: 'half-left',
      },
    ],
    featured: true,
    order: 3,
  },

  {
    slug: 'urban-loft',
    title: 'Urban Loft',
    category: 'Residential',
    location: 'Hyderabad, Telangana',
    year: 2024,
    area: '2,200 sq ft',
    status: 'Completed',
    client: 'Private',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550255/p4-1_haleen.webp',
    heroImageAlt: 'Urban Loft — Hyderabad',
    summary:
      'A single-level apartment converted into a loft-style home for a young couple, prioritising open living and bespoke storage.',
    narrative: [
      'Partition walls were removed to create a single flowing volume; joinery does the work of defining zones without breaking the space.',
    ],
    gallery: [
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550254/p4-2_blinft.webp',
        alt: 'Open living and dining',
        layout: 'half-left',
      },
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550254/p4-3_ntcrst.webp',
        alt: 'Kitchen with island',
        layout: 'half-right',
      },
    ],
    featured: true,
    order: 4,
  },

  {
    slug: 'twin-courtyard-house',
    title: 'Twin Courtyard House',
    category: 'Residential',
    location: 'Hyderabad, Telangana',
    year: 2022,
    area: '6,500 sq ft',
    status: 'Completed',
    client: 'Private',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550254/p5-1_j9b7nu.webp',
    heroImageAlt: 'Twin Courtyard House — Hyderabad',
    summary:
      'A large multigenerational home organised around two internal courtyards that bring light and air deep into the plan.',
    narrative: [
      'The two courtyards serve distinct roles — one social, one contemplative — allowing the house to support very different rhythms of daily life simultaneously.',
    ],
    gallery: [
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550254/p5-2_ma5guo.webp',
        alt: 'Courtyard garden',
        layout: 'half-left',
      },
      {
        src: 'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777550255/p5-3_xhaunb.webp',
        alt: 'Bedroom suite',
        layout: 'half-right',
      },
    ],
    featured: true,
    order: 5,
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

export function getAdjacentProject(slug: string): Project | undefined {
  const sorted = getAllProjects()
  const idx = sorted.findIndex((p) => p.slug === slug)
  if (idx === -1) return undefined
  return sorted[(idx + 1) % sorted.length]
}

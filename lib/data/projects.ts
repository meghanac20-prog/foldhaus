import type { Project } from '@/lib/types'

// ─── Data ────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    slug: 'whitefield-residence', // ✅ FIX: added missing slug
    title: 'The Whitefield Residence',
    category: 'Residential', // ✅ FIX: added (likely required by type)
    location: 'Bengaluru, Karnataka',
    year: 2024, // ✅ FIX: added for consistency
    area: '4,200 sqft',
    status: 'Completed',
    client: 'Private',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=85&auto=format&fit=crop',
    heroImageAlt: 'Light-filled living room with warm stone palette',
    summary:
      "A family home in Bengaluru's Whitefield corridor, designed around the rhythm of natural light and the specificity of a private art collection.",
    narrative: [
      'The brief was deceptively simple: a home that holds a family of five without feeling crowded, and a gallery without feeling like a museum.',
      'Material choices were anchored in restraint: polished limestone floors, raw plaster walls, and warm teak woodwork.',
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=80&auto=format&fit=crop',
        alt: 'Living area with art collection',
        layout: 'full',
      },
      {
        src: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=900&q=80&auto=format&fit=crop',
        alt: 'Sunlit reading corner',
        caption: 'Reading alcove, east wing',
        layout: 'half-left',
      },
      {
        src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80&auto=format&fit=crop',
        alt: 'Kitchen with stone counters',
        caption: 'Scullery kitchen — Calacatta marble, brushed brass',
        layout: 'half-right',
      },
    ],
    featured: true,
    order: 1,
  },

  {
    slug: 'banjara-hills-penthouse',
    title: 'Banjara Hills Penthouse',
    category: 'Residential',
    location: 'Hyderabad, Telangana',
    year: 2024,
    area: '5,600 sqft',
    status: 'Completed',
    client: 'Private',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1800&q=85&auto=format&fit=crop',
    heroImageAlt: 'Double-height penthouse living with city views',
    summary:
      'A penthouse designed to dissolve the boundary between interior and skyline.',
    narrative: [
      'The city becomes a living mural. The design avoids competing with it.',
      'Furniture remains low and horizontal, deferring to the skyline.',
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1400&q=80&auto=format&fit=crop',
        alt: 'Double-height living room',
        layout: 'full',
      },
    ],
    featured: true,
    order: 2,
  },

  {
    slug: 'studio-onyx',
    title: 'Studio Onyx',
    category: 'Commercial',
    location: 'Hyderabad, Telangana',
    year: 2023,
    area: '2,800 sqft',
    status: 'Completed',
    client: 'Onyx Creative Partners',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&q=85&auto=format&fit=crop',
    heroImageAlt: 'Minimal boutique office',
    summary:
      "A creative agency office that performs restraint while signalling ambition.",
    narrative: [
      'A deep, dark palette absorbs external chaos.',
      'Circulation creates compression and release.',
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80&auto=format&fit=crop',
        alt: 'Main studio floor',
        layout: 'full',
      },
    ],
    featured: true,
    order: 3,
  },

  {
    slug: 'jubilee-hills-villa',
    title: 'Jubilee Hills Villa',
    category: 'Residential',
    location: 'Hyderabad, Telangana',
    year: 2023,
    area: '6,800 sqft',
    status: 'Completed',
    client: 'Private',
    photographer: '[Placeholder — photography credit to be confirmed]',
    heroImage:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1800&q=85&auto=format&fit=crop',
    heroImageAlt: 'Contemporary villa exterior',
    summary:
      'A multigenerational home balancing togetherness and solitude.',
    narrative: [
      'A central spine connects distinct family zones.',
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1400&q=80&auto=format&fit=crop',
        alt: 'Villa exterior',
        layout: 'full',
      },
    ],
    featured: false,
    order: 4,
  },
]

// ─── Pure Functions (No Mutation) ─────────────────────────────────────────
export function getFeaturedProjects(): Project[] {
  return [...projects] // ✅ FIX: avoid mutation
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order)
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order) // ✅ FIX
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacentProject(slug: string): Project | undefined {
  const sorted = getAllProjects()
  const idx = sorted.findIndex((p) => p.slug === slug)

  if (idx === -1) return undefined // ✅ FIX: safety

  return sorted[(idx + 1) % sorted.length]
}
import type { Project } from '@/lib/types'

export const projects: Project[] = [
  {
    slug: 'whitefield-residence',
    title: 'The Whitefield Residence',
    category: 'Residential',
    location: 'Bengaluru, Karnataka',
    year: 2024,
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
      'The brief was deceptively simple: a home that holds a family of five without feeling crowded, and a gallery without feeling like a museum. The resolution came through calibrated threshold—rooms that open into one another at precisely the right moments, closing when privacy is needed.',
      'Material choices were anchored in restraint: polished limestone floors, raw plaster walls, and woodwork in a single warm teak. Nothing competes with the art; everything frames it.',
      '[Placeholder — to be written with Meghana]',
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
      {
        src: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&q=80&auto=format&fit=crop',
        alt: 'Primary bedroom',
        layout: 'portrait',
      },
      {
        src: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1400&q=80&auto=format&fit=crop',
        alt: 'En-suite bathroom',
        layout: 'full',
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
      'A penthouse in the hills of Banjara Hills, designed to dissolve the boundary between the interior and the Hyderabad skyline.',
    narrative: [
      'At this elevation, the city becomes a living mural. The design decision, made early, was to do nothing that would compete with it: no pattern, no ornament at the perimeter, only material depth in the rooms that withdraw from the glass.',
      'The double-height living volume is held by a single 12-metre limestone wall—a counterweight to the levity of the view. Furniture is low, horizontal, deferring always to the sky.',
      '[Placeholder — to be written with Meghana]',
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1400&q=80&auto=format&fit=crop',
        alt: 'Double-height living room',
        layout: 'full',
      },
      {
        src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80&auto=format&fit=crop',
        alt: 'Lounge seating',
        caption: 'Dining terrace, south elevation',
        layout: 'half-left',
      },
      {
        src: 'https://images.unsplash.com/photo-1571898223574-a5e21d95a5f5?w=800&q=80&auto=format&fit=crop',
        alt: 'Primary bedroom',
        layout: 'portrait',
      },
      {
        src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=80&auto=format&fit=crop',
        alt: 'Open kitchen',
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
    heroImageAlt: 'Minimal boutique office with dark palette and warm lighting',
    summary:
      "A creative agency's new headquarters — an office that performs restraint while quietly signalling ambition.",
    narrative: [
      'The client asked for something that felt like it belonged in a different city. The response was to build inward: a deep, dark palette that absorbs the chaos outside and resets the nervous system at the door.',
      'Circulation is choreographed—you move through a compressed entry gallery before arriving at the open studio. The compression and release is the architecture.',
      '[Placeholder — to be written with Meghana]',
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80&auto=format&fit=crop',
        alt: 'Main studio floor',
        layout: 'full',
      },
      {
        src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=80&auto=format&fit=crop',
        alt: 'Entry gallery corridor',
        caption: 'Entry gallery — oxidised steel, handmade tile',
        layout: 'half-left',
      },
      {
        src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&q=80&auto=format&fit=crop',
        alt: 'Meeting room',
        caption: 'Board room — blackened oak, smoked glass',
        layout: 'half-right',
      },
      {
        src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=80&auto=format&fit=crop',
        alt: 'Kitchen and pantry area',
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
    heroImageAlt: 'Contemporary villa exterior with landscaped forecourt',
    summary:
      'A multigenerational family home where three generations negotiate the same threshold — designed for both togetherness and deliberate solitude.',
    narrative: [
      'The brief required the impossible: a single home that functions as three. The architecture resolves this through a central spine — a gallery corridor that connects distinct zones while preserving the sense of each household.',
      '[Placeholder — to be written with Meghana]',
    ],
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1400&q=80&auto=format&fit=crop',
        alt: 'Villa exterior',
        layout: 'full',
      },
      {
        src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80&auto=format&fit=crop',
        alt: 'Kitchen',
        layout: 'half-left',
      },
      {
        src: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&q=80&auto=format&fit=crop',
        alt: 'Bedroom suite',
        layout: 'portrait',
      },
    ],
    featured: false,
    order: 4,
  },
]

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order)
}

export function getAllProjects(): Project[] {
  return projects.sort((a, b) => a.order - b.order)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacentProject(slug: string): Project | undefined {
  const sorted = getAllProjects()
  const idx = sorted.findIndex((p) => p.slug === slug)
  return sorted[(idx + 1) % sorted.length]
}

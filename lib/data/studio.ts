import type { PressItem, TeamMember } from '@/lib/types'

export const studioMeta = {
  founderName: 'Ar. Meghana Chowdary',
  founderTitle: 'Principal Architect & Founder',
  founderImage:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80&auto=format&fit=crop',
  founderBio: [
    'Meghana Chowdary founded Foldhaus with a single conviction: that good design is not a luxury but a right—and that the gap between what a client imagines and what they will actually live with is the most important problem an architect can solve.',
    "A graduate of Manipal University's School of Architecture & Planning, Meghana has spent a decade working across residential, commercial, and hospitality typologies in South India. Her work is marked by material specificity, spatial restraint, and an insistence on the inhabitable over the spectacular.",
    '[Placeholder — to be completed with Meghana]',
  ],
  philosophy:
    'We do not design for portfolios. We design for the 7 a.m. light falling across a kitchen counter, for the sound that a floor makes underfoot, for the way a room holds grief and celebration in equal measure. Foldhaus translates aspiration into inhabited reality.',
}

export const process = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We begin by listening — to the brief, the site, the light, and the life that will unfold inside. Site visits, client interviews, and precedent research.',
  },
  {
    step: '02',
    title: 'Define',
    description:
      'Concept development, spatial strategies, and material palettes. We present options rather than answers, then refine until the direction is singular.',
  },
  {
    step: '03',
    title: 'Develop',
    description:
      'Detailed design, working drawings, and contractor coordination. Every specification is a decision; we make them deliberately.',
  },
  {
    step: '04',
    title: 'Deliver',
    description:
      'Site supervision, installation oversight, and styling. We stay on site until the last light fitting is correct.',
  },
]

export const press: PressItem[] = [
  {
    publication: 'Architectural Digest India',
    title: '[Placeholder — press feature to be added]',
    date: '2024',
  },
  {
    publication: 'Beautiful Homes',
    title: '[Placeholder — press feature to be added]',
    date: '2024',
  },
]

export const team: TeamMember[] = [
  {
    name: 'Ar. Meghana Chowdary',
    role: 'Principal Architect & Founder',
    bio: 'Manipal University School of Architecture & Planning. 10+ years across South India.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&auto=format&fit=crop',
  },
]

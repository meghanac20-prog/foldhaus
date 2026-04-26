import type { PressItem, TeamMember } from '@/lib/types'

export const studioMeta = {
  founderName: 'Ar. Meghana Chowdary',
  founderTitle: 'Principal Architect & Founder',
  founderImage:
    'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777207843/meg_fadiqb.webp',
  founderBio: [
    'Foldhaus is a Hyderabad-based interior architecture and spatial design studio specialising in high-end residential, hospitality, and commercial environments. The studio delivers concept-to-execution solutions with a strong focus on spatial clarity, material precision, and build quality—creating spaces that are both functionally efficient and visually enduring.',
    "Meghana Chowdary founded Foldhaus after a decade working across residential, commercial, and hospitality typologies in South India. A graduate of Manipal University's School of Architecture & Planning, her work is marked by material specificity, spatial restraint, and an insistence on the inhabitable over the spectacular.",
    '[Placeholder — to be completed with Meghana]',
  ],
  philosophy:
    'We deliver concept-to-execution solutions with a strong focus on spatial clarity, material precision, and build quality—creating spaces that are both functionally efficient and visually enduring.',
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
      'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777207843/meg_fadiqb.webp',
  },
]

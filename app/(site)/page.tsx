import type { Metadata } from 'next'
import Hero         from '@/components/sections/Hero'
import Marquee      from '@/components/sections/Marquee'
import Philosophy   from '@/components/sections/Philosophy'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import Approach     from '@/components/sections/Approach'
import About        from '@/components/sections/About'
import Services     from '@/components/sections/Services'
import Testimonials from '@/components/sections/Testimonials'
import Contact      from '@/components/sections/Contact'

export const metadata: Metadata = {
  // Title comes from the root layout's `title.default` — setting it here would
  // run through the '%s | Foldhaus' template and repeat "Foldhaus".
  description:
    'Foldhaus is a Hyderabad-based interior architecture and spatial design studio specialising in high-end residential, hospitality, and commercial environments. Concept-to-execution with a focus on spatial clarity, material precision, and build quality.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Philosophy />
      <FeaturedProjects />
      <Approach />
      <About />
      <Services />
      <Testimonials />
      <Contact />
    </>
  )
}

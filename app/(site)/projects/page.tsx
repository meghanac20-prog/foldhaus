import type { Metadata } from 'next'
import { getAllProjects } from '@/lib/data/projects'
import Reveal from '@/components/motion/Reveal'
import WorkGrid from './WorkGrid'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Residential, commercial, and hospitality projects by Foldhaus across Hyderabad and Bengaluru.',
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="mb-16 md:mb-20">
          <p className="type-eyebrow text-stone mb-4">Portfolio</p>
          <h1 className="type-display text-5xl md:text-7xl text-ink leading-none">our projects.</h1>
        </div>
      </Reveal>

      <WorkGrid projects={projects} />
    </div>
  )
}

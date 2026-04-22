'use client'

import { useState } from 'react'
import type { Project, ProjectCategory } from '@/lib/types'
import ProjectCard from '@/components/project/ProjectCard'
import Reveal from '@/components/motion/Reveal'

type Filter = 'All' | ProjectCategory

const filters: Filter[] = ['All', 'Residential', 'Commercial', 'Hospitality']

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>('All')
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-3 mb-16" role="group" aria-label="Filter by typology">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`type-eyebrow px-5 py-2.5 border transition-all duration-200 ${
              active === f
                ? 'bg-ink text-bone border-ink'
                : 'bg-transparent text-stone border-mist hover:border-stone hover:text-ink'
            }`}
            aria-pressed={active === f}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Asymmetric grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
        {filtered.map((project, i) => (
          <Reveal
            key={project.slug}
            delay={i * 0.08}
            className={i % 3 === 1 ? 'lg:mt-20' : ''}
          >
            <ProjectCard project={project} priority={i < 2} />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="type-eyebrow text-stone/60 text-center py-24">
          No projects in this category yet.
        </p>
      )}
    </>
  )
}

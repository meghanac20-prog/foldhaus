'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/lib/types'

interface ProjectCardProps {
  project: Project
  priority?: boolean
}

export default function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block relative overflow-hidden bg-mist">
      <div className="relative overflow-hidden aspect-[4/5]">
        <Image
          src={project.heroImage}
          alt={project.heroImageAlt}
          fill
          priority={priority}
          className="object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:saturate-[0.7]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-500" />

        {/* Name slide-up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <p className="type-display text-2xl text-bone">{project.title}</p>
          <p className="type-eyebrow text-sand mt-1">{project.category}</p>
        </div>
      </div>

      {/* Below-card meta */}
      <div className="pt-4 pb-2">
        <p className="type-display text-xl text-ink">{project.title}</p>
        <p className="type-eyebrow text-stone mt-1">
          {project.location} · {project.year}
        </p>
      </div>
    </Link>
  )
}

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { getAllProjects } from '@/lib/data/projects'
import { getCoverImage } from '@/lib/data/project-images'
import type { Project } from '@/lib/types'
import Reveal from '@/components/motion/Reveal'
import PhotoPlaceholder from '@/components/project/PhotoPlaceholder'
import { useScrollTypewriter } from '@/lib/hooks/useScrollTypewriter'

// ─── Project tile ─────────────────────────────────────────────────────────────
// One photo, name and location. The whole tile links to the project page.
function ProjectTile({ project }: { project: Project }) {
  const cover = getCoverImage(project)
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block"
      aria-label={`${project.title}, ${project.location}`}
    >
      <div className="relative overflow-hidden bg-[#E0DCD6]" style={{ aspectRatio: '4 / 3' }}>
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            quality={85}
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>

      <div className="mt-[16px] flex items-start justify-between gap-[16px]">
        <div>
          <h3 className="font-[family-name:var(--font-display)] font-normal text-[22px] leading-[1.15] text-[#141413]">
            {project.title}
          </h3>
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#3E3E3D] mt-1.5">
            {project.location}
          </p>
        </div>
        {/* Drawn as SVG, not the ↗ character, which iPhones show as an emoji */}
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mt-[7px] h-[11px] w-[11px] shrink-0 text-[#3E3E3D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141413]"
        >
          <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" />
        </svg>
      </div>
    </Link>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────
const TYPED_WORD = 'designed.'

export default function FeaturedProjects() {
  const all = getAllProjects()
  const { sectionRef, displayed, done, cursorOn } = useScrollTypewriter(TYPED_WORD, { speed: 130 })

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-[120px] bg-[#F7F7F7]"
      aria-label="Projects"
    >
      <div className="site-container">

        {/* ── Header: left (label + heading) | right (description) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-start gap-16 mb-[72px]">

          {/* Left */}
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D] mb-[16px]">
              — Projects
            </div>
            <Reveal>
              <h2
                className="font-[family-name:var(--font-display)] font-medium leading-[0.98] tracking-[-0.02em] text-[#141413] mt-4"
                style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
              >
                1,79,675 sqft{' '}
                <em className="italic text-[#374D55]">
                  <span className="relative inline-block">
                    <span aria-hidden className="invisible">{TYPED_WORD}</span>
                    <span className="absolute left-0 top-0 whitespace-nowrap" aria-live="polite">
                      {displayed}
                      {!done && (
                        <span
                          aria-hidden
                          style={{
                            display: 'inline-block', width: '2px', height: '0.72em',
                            background: '#374D55', marginLeft: '2px',
                            verticalAlign: 'middle',
                            opacity: cursorOn ? 1 : 0, transition: 'opacity 60ms',
                          }}
                        />
                      )}
                    </span>
                  </span>
                </em>
              </h2>
            </Reveal>
          </div>

          {/* Right — description */}
          <Reveal delay={0.1}>
            <div className="lg:pt-12">
              <p className="text-[15px] text-[#3E3E3D] leading-[1.7] max-w-[54ch]">
                A curated edit from our completed projects across high-end residential,
                hospitality, and commercial environments. Every project is led from brief
                to handover by Foldhaus.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Project grid — 3 columns on desktop, grows a row per 3 projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[32px] gap-y-14">
          {all.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.08}>
              <ProjectTile project={project} />
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}

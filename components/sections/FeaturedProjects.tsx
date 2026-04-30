'use client'

import { useState } from 'react'
import Image from 'next/image'
import { getAllProjects } from '@/lib/data/projects'
import type { Project } from '@/lib/types'
import Reveal from '@/components/motion/Reveal'
import { useScrollTypewriter } from '@/lib/hooks/useScrollTypewriter'

const PER_PAGE = 3

// ─── Shared glassmorphism arrow style ─────────────────────────────────────────
const glassBtn: React.CSSProperties = {
  position:          'absolute',
  top:               '50%',
  transform:         'translateY(-50%)',
  width:             '38px',
  height:            '38px',
  borderRadius:      '999px',
  background:        'rgba(255,255,255,0.25)',
  backdropFilter:    'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  border:            '1px solid rgba(255,255,255,0.3)',
  display:           'flex',
  alignItems:        'center',
  justifyContent:    'center',
  cursor:            'pointer',
  color:             '#fff',
  fontSize:          '14px',
  transition:        'background 0.25s ease, transform 0.25s ease',
}

// ─── Image helpers ────────────────────────────────────────────────────────────
function getImages(project: Project) {
  const extras = project.gallery.slice(0, 2).map(g => ({ src: g.src, alt: g.alt }))
  return [{ src: project.heroImage, alt: project.heroImageAlt }, ...extras].slice(0, 3)
}

// ─── Project card ─────────────────────────────────────────────────────────────
function ProjectItem({ project, index }: { project: Project; index: number }) {
  const [active, setActive] = useState(0)
  const images = getImages(project)
  const idx    = String(index + 1).padStart(2, '0')

  const prev = () => setActive(i => (i - 1 + images.length) % images.length)
  const next = () => setActive(i => (i + 1) % images.length)

  return (
    <div>
      {/* Metadata */}
      <div className="mb-5">
        <span className="font-[family-name:var(--font-display)] text-[13px] text-[#374D55]">
          {idx}
        </span>
        <h3 className="font-[family-name:var(--font-display)] font-normal text-[22px] text-[#141413] mt-1.5 leading-[1.1]">
          {project.title}
        </h3>
        <p className="text-[11px] tracking-[0.16em] uppercase text-[#3E3E3D] mt-2">
          {project.location} · {project.year}
        </p>
        <p className="text-[11px] tracking-[0.16em] uppercase text-[#3E3E3D] mt-0.5">
          {project.area}
        </p>
      </div>

      {/* Image viewer */}
      <div className="relative overflow-hidden bg-[#E0DCD6]" style={{ aspectRatio: '4 / 3' }}>
        {images.map((img, i) => (
          <Image
            key={i}
            src={img.src}
            alt={img.alt}
            fill
            quality={85}
            className="object-cover transition-opacity duration-500"
            style={{ opacity: i === active ? 1 : 0 }}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ))}

        {/* Glass left arrow */}
        <button
          onClick={prev}
          aria-label="Previous image"
          style={{ ...glassBtn, left: '12px' }}
          onMouseEnter={e => {
            const b = e.currentTarget
            b.style.background = 'rgba(255,255,255,0.4)'
            b.style.transform   = 'translateY(-50%) scale(1.05)'
          }}
          onMouseLeave={e => {
            const b = e.currentTarget
            b.style.background = 'rgba(255,255,255,0.25)'
            b.style.transform   = 'translateY(-50%)'
          }}
        >
          ←
        </button>

        {/* Glass right arrow */}
        <button
          onClick={next}
          aria-label="Next image"
          style={{ ...glassBtn, right: '12px' }}
          onMouseEnter={e => {
            const b = e.currentTarget
            b.style.background = 'rgba(255,255,255,0.4)'
            b.style.transform   = 'translateY(-50%) scale(1.05)'
          }}
          onMouseLeave={e => {
            const b = e.currentTarget
            b.style.background = 'rgba(255,255,255,0.25)'
            b.style.transform   = 'translateY(-50%)'
          }}
        >
          →
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Image ${i + 1}`}
              className="transition-all duration-300"
              style={{
                width:      i === active ? '16px' : '5px',
                height:     '2px',
                background: i === active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.45)',
                border: 'none', cursor: 'pointer', padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Macro arrow (section-level navigation) ───────────────────────────────────
function MacroArrow({
  page, pages, onPrev, onNext,
}: {
  page: number; pages: number
  onPrev: () => void; onNext: () => void
}) {
  return (
    <div className="flex items-center gap-4 mt-6 lg:mt-0 justify-end">
      <button
        onClick={onPrev}
        disabled={page === 0}
        aria-label="Previous projects"
        className="text-[20px] text-[#3E3E3D] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200 hover:opacity-100 hover:-translate-x-1"
        style={{ opacity: page === 0 ? undefined : 0.6 }}
      >
        ←
      </button>
      <span className="text-[11px] tracking-[0.18em] uppercase text-[#3E3E3D] tabular-nums">
        {String(page + 1).padStart(2, '0')} / {String(pages).padStart(2, '0')}
      </span>
      <button
        onClick={onNext}
        disabled={page === pages - 1}
        aria-label="Next projects"
        className="text-[20px] text-[#3E3E3D] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200 hover:opacity-100 hover:translate-x-1"
        style={{ opacity: page === pages - 1 ? undefined : 0.6 }}
      >
        →
      </button>
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────
const TYPED_WORD = 'designed.'

export default function FeaturedProjects() {
  const all   = getAllProjects()
  const pages = Math.ceil(all.length / PER_PAGE)
  const [page, setPage] = useState(0)
  const visible = all.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE)

  const { sectionRef, displayed, done, cursorOn } = useScrollTypewriter(TYPED_WORD, { speed: 130 })

  const onPrev = () => setPage(p => Math.max(0, p - 1))
  const onNext = () => setPage(p => Math.min(pages - 1, p + 1))

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-[120px] bg-[#F7F7F7]"
      aria-label="Projects"
    >
      <div className="site-container">

        {/* ── Header: left (label + heading) | right (description + macro nav) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-start gap-16 mb-[72px]">

          {/* Left */}
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D] mb-4">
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

          {/* Right — description + macro navigation below */}
          <Reveal delay={0.1}>
            <div className="lg:pt-12 flex flex-col">
              <p className="text-[15px] text-[#3E3E3D] leading-[1.7] max-w-[54ch]">
                A curated edit from our completed projects across high-end residential,
                hospitality, and commercial environments. Every project is led from brief
                to handover by Foldhaus.
              </p>

              {/* Macro arrow — below description, right-aligned */}
              {pages > 1 && (
                <MacroArrow
                  page={page}
                  pages={pages}
                  onPrev={onPrev}
                  onNext={onNext}
                />
              )}
            </div>
          </Reveal>
        </div>

        {/* 3-column project grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {visible.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectItem project={project} index={page * PER_PAGE + i} />
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getProjectBySlug, getAdjacentProject, getAllProjects } from '@/lib/data/projects'
import ProjectGallery from '@/components/project/ProjectGallery'
import SpecsPanel from '@/components/project/SpecsPanel'
import Reveal from '@/components/motion/Reveal'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      images: [{ url: project.heroImage, width: 1800, alt: project.heroImageAlt }],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const next = getAdjacentProject(slug)

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-[90vh] min-h-[560px] overflow-hidden bg-ink">
        <Image
          src={project.heroImage}
          alt={project.heroImageAlt}
          fill
          priority
          className="object-cover opacity-80"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

        <div className="absolute bottom-12 left-6 md:left-16 right-6 md:right-16">
          <p className="type-eyebrow text-sand mb-4">
            {project.category} · {project.location} · {project.year}
          </p>
          <h1 className="type-display text-4xl md:text-6xl lg:text-7xl text-bone leading-none">
            {project.title.toLowerCase()}.
          </h1>
        </div>
      </section>

      {/* ── Body ── */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-16 lg:gap-24">
          {/* Main content */}
          <div>
            {/* Narrative */}
            <Reveal>
              <div className="flex flex-col gap-6 mb-16 md:mb-24 max-w-2xl">
                {project.narrative.map((para, i) => (
                  <p key={i} className="text-base text-ink/80 font-light leading-[1.9]">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Gallery */}
            <Reveal delay={0.1}>
              <ProjectGallery images={project.gallery} />
            </Reveal>
          </div>

          {/* Specs sidebar */}
          <div className="lg:block">
            <SpecsPanel project={project} />
          </div>
        </div>
      </div>

      {/* ── Next project ── */}
      {next && (
        <section className="border-t border-mist">
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 py-12 md:py-16"
          >
            <div>
              <p className="type-eyebrow text-stone mb-2">Next project</p>
              <p className="type-display text-3xl md:text-4xl text-ink group-hover:text-umber transition-colors duration-300">
                {next.title.toLowerCase()}.
              </p>
            </div>
            <div className="relative h-32 w-48 overflow-hidden bg-mist flex-shrink-0">
              <Image
                src={next.heroImage}
                alt={next.heroImageAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="192px"
              />
            </div>
          </Link>
        </section>
      )}
    </>
  )
}

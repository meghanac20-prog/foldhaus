import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAdjacentProject, getAllProjects, getProjectBySlug } from '@/lib/data/projects'
import { getCoverImage, getProjectImages } from '@/lib/data/project-images'
import Reveal from '@/components/motion/Reveal'
import ProjectGallery from '@/components/project/ProjectGallery'
import PhotoPlaceholder from '@/components/project/PhotoPlaceholder'
import ProjectProgress from '@/components/project/ProjectProgress'

// Only the projects in lib/data/projects.ts exist; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getAllProjects().map(p => ({ slug: p.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  const cover = getCoverImage(project)
  return {
    title: project.title, // → "Project Name | Foldhaus" via the root title template
    description: project.summary,
    ...(cover && { openGraph: { images: [{ url: cover.src, alt: cover.alt }] } }),
  }
}

// Shown until the real copy is added to the project in lib/data/projects.ts
const WHY_PLACEHOLDER = ['Coming soon.']

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const images = getProjectImages(project)
  const nextProject = getAdjacentProject(project.slug)
  const nextCover = nextProject && getCoverImage(nextProject)
  const specs: [string, string | undefined][] = [
    ['Category',    project.category],
    ['Location',    project.location],
    ['Area',        project.area],
    ['Scope',       project.scope],
    ['Year',        project.year?.toString()],
    ['Status',      project.status],
    ['Client',      project.client],
    ['Photographs', project.photographer],
  ]

  return (
    <article className="bg-[#F7F7F7] pt-[120px] lg:pt-[152px]">
      <div className="site-container">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-[12px] gap-y-1 text-[11px] tracking-[0.18em] uppercase text-[#3E3E3D]">
          <Link href="/#projects" className="hover:text-[#141413] transition-colors">
            ← All projects
          </Link>
          <span aria-hidden className="opacity-40">/</span>
          <span className="text-[#141413]">{project.title}</span>
        </nav>

        {/* ── Body: WHAT / WHY (left) · HOW + gallery + specs (right) ──
            Mobile order: What, Why, How, gallery, specs. */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16 lg:gap-y-14">

          <div className="order-1 lg:order-none lg:col-span-5 lg:row-start-1 lg:row-span-3 lg:self-start lg:sticky lg:top-[140px]">
            <Block heading="What" caption="Brief · Scope · Requirements" paragraphs={project.what} />
            <div className="mt-16 lg:mt-20">
              <Block
                heading="Why"
                caption="Intent · Concept · Story"
                paragraphs={project.why ?? WHY_PLACEHOLDER}
                placeholder={!project.why}
                descender
              />
            </div>
          </div>

          <div className="order-2 lg:order-none lg:col-start-7 lg:col-span-6 lg:row-start-1">
            <Block
              heading="How"
              caption="Approach · Layout · Design"
              paragraphs={project.how ?? []}
            />
          </div>

          <div className="order-3 max-lg:-mt-[32px] lg:order-none lg:col-start-7 lg:col-span-6 lg:row-start-2">
            <ProjectGallery images={images} title={project.title} />
          </div>

          <dl className="order-4 lg:order-none lg:col-start-7 lg:col-span-6 lg:row-start-3 grid grid-cols-[auto_1fr] gap-x-10 border-t border-[rgba(20,20,19,0.14)]">
            {specs.filter(([, v]) => v).map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="py-[12px] border-b border-[rgba(20,20,19,0.14)] text-[11px] tracking-[0.18em] uppercase text-[#3E3E3D]">
                  {label}
                </dt>
                <dd className="py-[12px] border-b border-[rgba(20,20,19,0.14)] text-[14px] text-[#141413]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Signature: project name + location ── */}
        <Reveal>
          <header className="mt-[120px] lg:mt-[160px] flex flex-col items-center text-center">
            {project.progress !== undefined && (
              <div className="mb-[40px] w-full">
                <ProjectProgress value={project.progress} />
              </div>
            )}
            <span aria-hidden className="block h-px w-[min(320px,70%)] bg-[#141413]" />
            <span aria-hidden className="mt-[8px] block h-px w-[min(220px,50%)] bg-[rgba(20,20,19,0.45)]" />
            <h1
              className="mt-10 font-[family-name:var(--font-display)] font-medium leading-[0.95] tracking-[-0.02em] text-[#141413]"
              style={{ fontSize: 'clamp(40px, 6.5vw, 96px)' }}
            >
              {project.title}
            </h1>
            <p className="mt-[20px] text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D]">
              {[project.location, project.year].filter(Boolean).join(' · ')}
            </p>
          </header>
        </Reveal>
      </div>

      {/* ── Next project ── */}
      {nextProject && nextProject.slug !== project.slug && (
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group mt-[120px] block border-t border-[rgba(20,20,19,0.14)]"
        >
          <div className="site-container grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-[32px] py-16 md:py-20">
            <div>
              <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D]">Next project →</div>
              <div
                className="mt-[16px] font-[family-name:var(--font-display)] font-medium leading-[1] tracking-[-0.02em] text-[#141413] group-hover:text-[#374D55] transition-colors duration-300"
                style={{ fontSize: 'clamp(32px, 4.5vw, 64px)' }}
              >
                {nextProject.title}
              </div>
              <div className="mt-[12px] text-[11px] tracking-[0.18em] uppercase text-[#3E3E3D]">
                {nextProject.location}
              </div>
            </div>
            <div className="relative w-full md:w-[280px] overflow-hidden bg-[#E0DCD6]" style={{ aspectRatio: '4 / 3' }}>
              {nextCover ? (
                <Image
                  src={nextCover.src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 280px"
                />
              ) : (
                <PhotoPlaceholder />
              )}
            </div>
          </div>
        </Link>
      )}
    </article>
  )
}

// ─── WHAT? / WHY? / HOW? block — large display heading as a graphic element ──
function Block({
  heading, caption, paragraphs, placeholder = false, descender = false,
}: {
  heading: string; caption: string; paragraphs: string[]; placeholder?: boolean
  descender?: boolean // heading has a letter hanging below the line (the y in Why)
}) {
  return (
    <section>
      <Reveal>
        <h2
          className="font-[family-name:var(--font-display)] font-medium leading-[0.85] tracking-[-0.03em] text-[#141413]"
          style={{ fontSize: 'clamp(56px, 7vw, 112px)' }}
        >
          {heading}
          <em className="italic text-[#374D55]">?</em>
        </h2>
      </Reveal>
      <div className={`${descender ? 'mt-[clamp(28px,3.2vw,48px)]' : 'mt-[16px]'} text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D]`}>{caption}</div>
      {paragraphs.length > 0 && (
        <div className="mt-[24px] space-y-[16px] max-w-[46ch]">
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className={placeholder
                ? 'text-[14px] leading-[1.75] italic text-[rgba(62,62,61,0.55)]'
                : 'text-[15px] leading-[1.75] text-[#3E3E3D]'}
            >
              {p}
            </p>
          ))}
        </div>
      )}
    </section>
  )
}

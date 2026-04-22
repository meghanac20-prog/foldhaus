import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getFeaturedProjects } from '@/lib/data/projects'
import { studioMeta } from '@/lib/data/studio'
import Hero from '@/components/hero/Hero'
import ProjectCard from '@/components/project/ProjectCard'
import Reveal from '@/components/motion/Reveal'

export const metadata: Metadata = {
  title: 'Foldhaus — Sculpting Every Corner.',
  description:
    'An architecture & interior design practice in Hyderabad, India. We translate aspiration into inhabited reality.',
}

export default function HomePage() {
  const featured = getFeaturedProjects()

  return (
    <>
      {/* ── Hero ── */}
      <Hero />

      {/* ── Featured Projects ── */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="type-eyebrow text-stone mb-3">Selected work</p>
              <h2 className="type-display text-4xl md:text-5xl text-ink">recent projects.</h2>
            </div>
            <Link
              href="/projects"
              className="type-eyebrow text-stone hover:text-ink transition-colors duration-200 hidden md:flex items-center gap-2"
            >
              View all <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <ProjectCard project={project} priority={i === 0} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 md:hidden">
          <Link
            href="/projects"
            className="type-eyebrow text-stone hover:text-ink transition-colors duration-200 flex items-center gap-2"
          >
            View all projects <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* ── Studio Teaser ── */}
      <section className="py-24 md:py-32 bg-ink">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <Reveal>
              <div className="relative aspect-[3/4] overflow-hidden bg-stone/20">
                <Image
                  src={studioMeta.founderImage}
                  alt={`${studioMeta.founderName}, founder of Foldhaus`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-col gap-8">
                <p className="type-eyebrow text-stone">About us</p>
                <h2 className="type-display text-4xl md:text-5xl text-bone leading-tight">
                  translating aspiration
                  <br />
                  into inhabited reality.
                </h2>
                <div className="flex flex-col gap-4">
                  {studioMeta.founderBio.slice(0, 2).map((para, i) => (
                    <p key={i} className="text-sm text-bone/70 font-light leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
                <Link
                  href="/studio"
                  className="type-eyebrow text-bone border-b border-bone/30 pb-1 hover:border-bone transition-colors duration-200 w-fit flex items-center gap-2"
                >
                  About us <span aria-hidden>→</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <section className="py-24 md:py-40 px-6 md:px-12 lg:px-16 mx-auto max-w-[1440px] text-center">
        <Reveal>
          <p className="type-eyebrow text-stone mb-6">Ready to begin?</p>
          <h2 className="type-display text-5xl md:text-7xl lg:text-8xl text-ink mb-12 leading-none">
            let&apos;s make something
            <br />
            worth living in.
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 type-eyebrow bg-ink text-bone px-8 py-4 hover:bg-umber transition-colors duration-300"
          >
            Book a consultation <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>
    </>
  )
}

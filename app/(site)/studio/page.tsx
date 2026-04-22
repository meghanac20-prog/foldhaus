import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { studioMeta, press } from '@/lib/data/studio'
import Reveal from '@/components/motion/Reveal'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Foldhaus is an architecture & interior design practice in Hyderabad, founded by Ar. Meghana Chowdary.',
}

export default function AboutPage() {
  return (
    <>
      {/* ── Intro ── */}
      <section className="pt-32 md:pt-48 pb-24 md:pb-32 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <Reveal>
          <div className="mb-16">
            <p className="type-eyebrow text-stone mb-4">About us</p>
            <h1 className="type-display text-5xl md:text-7xl text-ink leading-none max-w-3xl">
              craft, restraint,
              <br />
              and inhabitation.
            </h1>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden bg-mist">
              <Image
                src={studioMeta.founderImage}
                alt={studioMeta.founderName}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-col gap-8 md:pt-12">
              <div>
                <p className="type-display text-2xl text-ink">{studioMeta.founderName}</p>
                <p className="type-eyebrow text-stone mt-1">{studioMeta.founderTitle}</p>
              </div>
              <div className="flex flex-col gap-5">
                {studioMeta.founderBio.map((para, i) => (
                  <p key={i} className="text-sm text-ink/80 font-light leading-[1.9]">
                    {para}
                  </p>
                ))}
              </div>
              <blockquote className="border-l-2 border-sand pl-5">
                <p className="text-sm italic text-stone/80 leading-relaxed font-light">
                  &ldquo;{studioMeta.philosophy}&rdquo;
                </p>
              </blockquote>

              {/* Link to process page */}
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 type-eyebrow text-ink border-b border-ink/20 pb-1 hover:border-ink transition-colors duration-200 w-fit mt-2"
              >
                How we work <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Press ── */}
      {press.length > 0 && (
        <section className="py-24 md:py-32 border-t border-mist mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <Reveal>
            <div className="mb-12">
              <p className="type-eyebrow text-stone mb-4">Press & publications</p>
              <h2 className="type-display text-4xl text-ink leading-none">recognition.</h2>
            </div>
          </Reveal>

          <div className="flex flex-col divide-y divide-mist">
            {press.map((item, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 py-6">
                  <div>
                    <p className="type-eyebrow text-stone/70 text-[0.625rem] mb-1">
                      {item.publication}
                    </p>
                    <p className="text-sm text-ink font-light">{item.title}</p>
                  </div>
                  <p className="type-eyebrow text-stone/50 text-[0.625rem]">{item.date}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-20 md:py-32 border-t border-mist">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 text-center">
          <Reveal>
            <h2 className="type-display text-4xl md:text-6xl text-ink mb-8 leading-none">
              begin a project.
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 type-eyebrow bg-ink text-bone px-8 py-4 hover:bg-umber transition-colors duration-300"
            >
              Book a consultation <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

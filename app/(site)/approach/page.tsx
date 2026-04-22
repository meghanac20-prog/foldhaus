import Link from 'next/link'
import type { Metadata } from 'next'
import { process } from '@/lib/data/studio'
import Reveal from '@/components/motion/Reveal'

export const metadata: Metadata = {
  title: 'Our Approach',
  description:
    'How Foldhaus works — from the first conversation to the final installation. Four deliberate stages, one considered outcome.',
}

export default function ApproachPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="pt-32 md:pt-48 pb-24 md:pb-32 bg-ink">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <Reveal>
            <p className="type-eyebrow text-stone mb-6">How we work</p>
            <h1 className="type-display text-5xl md:text-7xl text-bone leading-none max-w-2xl">
              four stages.
              <br />
              one considered
              <br />
              outcome.
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-sm md:text-base text-bone/60 font-light leading-relaxed max-w-xl mt-10">
              Every project moves through the same deliberate sequence — not because we follow a formula,
              but because good design demands a particular kind of patience. We don&apos;t skip steps.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Process steps ── */}
      <section className="py-24 md:py-32 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col gap-0 divide-y divide-mist">
          {process.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.1}>
              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_1fr] gap-6 md:gap-12 py-12 md:py-16 items-start">
                <p className="type-eyebrow text-stone/40 text-2xl md:text-3xl font-light">{step.step}</p>
                <p className="type-display text-3xl md:text-4xl text-ink leading-none">
                  {step.title.toLowerCase()}.
                </p>
                <p className="text-sm text-ink/70 font-light leading-[1.9]">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── What to expect ── */}
      <section className="py-24 md:py-32 bg-mist/50">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <Reveal>
            <div className="max-w-2xl">
              <p className="type-eyebrow text-stone mb-6">What to expect</p>
              <h2 className="type-display text-4xl md:text-5xl text-ink mb-10 leading-none">
                a studio that stays.
              </h2>
              <div className="flex flex-col gap-5">
                <p className="text-sm text-ink/80 font-light leading-[1.9]">
                  We take on a limited number of projects each year. This is deliberate — every commission
                  receives the full weight of the studio&apos;s attention, from the first site visit to the
                  last punch list item.
                </p>
                <p className="text-sm text-ink/80 font-light leading-[1.9]">
                  You will always speak directly with Ar. Meghana Chowdary. There are no account managers,
                  no handoffs. The person who designed your space is the person who sees it through.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-32 border-t border-mist">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 text-center">
          <Reveal>
            <h2 className="type-display text-4xl md:text-6xl text-ink mb-8 leading-none">
              ready to begin?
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

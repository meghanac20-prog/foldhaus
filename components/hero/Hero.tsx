'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const IMAGE_SRC =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2400&q=90&auto=format&fit=crop'

/* ─── animation variants ─── */
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.0, delay, ease: [0.16, 1, 0.3, 1] as const },
})

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.9, delay, ease: 'easeOut' as const },
})

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  /* Headline drifts upward slower than the viewport scroll → parallax depth */
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  /* Gradient overlay deepens slightly on scroll */
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.75])

  return (
    <section
      ref={sectionRef}
      className="relative h-dvh min-h-[640px] overflow-hidden bg-ink"
      aria-label="Hero"
    >
      {/* ── 1. Background — slow zoom ── */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        {...fadeIn(0)}
        /* overlay opacity on scroll is separate; this fades in on load */
      >
        <motion.div
          className="absolute inset-[-4%] will-change-transform"
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{
            duration: 14,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          <Image
            src={IMAGE_SRC}
            alt="A light-filled interior space — Foldhaus"
            fill
            priority
            quality={90}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </motion.div>

      {/* ── 2. Gradient overlays ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/50 pointer-events-none" />
      <motion.div
        className="absolute inset-0 bg-ink pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* ── 3. Center Content ── */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{ y: headlineY }}
      >
        {/* Eyebrow */}
        <motion.p
          className="type-eyebrow text-sand/80 tracking-[0.22em] mb-7"
          {...fadeIn(0.2)}
        >
          Architecture & Interior Design · Hyderabad, India
        </motion.p>

        {/* Headline */}
        <motion.h1
          className="font-[family-name:var(--font-display)] font-normal lowercase tracking-tight leading-[1.04] text-bone"
          style={{ fontSize: 'clamp(40px, 6vw, 96px)' }}
          {...fadeUp(0.35)}
        >
          designed to be
          <br />
          lived in.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="type-eyebrow text-bone/55 mt-8 max-w-sm leading-relaxed"
          {...fadeIn(0.6)}
        >
          Every corner considered. Every space made to hold your life.
        </motion.p>
      </motion.div>

      {/* ── 5. Bottom CTA bar ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 border-t border-bone/10"
        {...fadeIn(0.9)}
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 h-16 md:h-20 flex items-center justify-between">
          <CtaLink href="/contact" arrow>
            Book a Consultation
          </CtaLink>
          <CtaLink href="/projects">
            View Projects
          </CtaLink>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── internal CTA link ─── */
interface CtaLinkProps {
  href: string
  children: React.ReactNode
  arrow?: boolean
}

function CtaLink({ href, children, arrow = false }: CtaLinkProps) {
  return (
    <Link
      href={href}
      className="group relative type-eyebrow text-bone/70 hover:text-bone transition-colors duration-300 flex items-center gap-2"
    >
      {children}
      {arrow && <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>}
      {/* underline reveal */}
      <span className="absolute -bottom-px left-0 h-px w-full bg-bone/50 origin-left scale-x-0 transition-transform duration-400 ease-out group-hover:scale-x-100" />
    </Link>
  )
}

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const navLinks = [
  { label: 'Projects', href: '/projects' },
  { label: 'About Us', href: '/studio' },
  { label: 'Our Approach', href: '/approach' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(20,18,17,0.85)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between px-8 md:px-12 py-6">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Foldhaus — home"
            className="shrink-0 opacity-90 hover:opacity-100 transition-opacity duration-300"
          >
            <Image
              src="/wordmark_logo_light_bg.svg"
              alt="Foldhaus"
              width={512}
              height={120}
              priority
              className="h-[clamp(24px,2.2vw,32px)] w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="relative uppercase text-xs tracking-[0.15em] text-white/80 hover:text-white transition-colors duration-300 group"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full bg-white origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
            ))}

            <Link
              href="/contact"
              className="uppercase text-xs tracking-wide bg-[#EFEAE0] text-[#141211] px-6 py-3 hover:bg-[#D8D3C7] transition-colors duration-300 ml-2"
            >
              Book a Consultation
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className={`block h-px w-6 bg-white transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </motion.header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#141211]/96 backdrop-blur-sm flex flex-col justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col gap-8">
              {[...navLinks, { label: 'Book a Consultation', href: '/contact' }].map(
                ({ label, href }, i) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className="font-[family-name:var(--font-display)] text-3xl lowercase text-[#EFEAE0] hover:text-[#C9BFAE] transition-colors duration-200"
                    >
                      {label.toLowerCase()}.
                    </Link>
                  </motion.div>
                )
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

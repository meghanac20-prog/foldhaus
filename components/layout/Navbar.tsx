'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { getLenis } from '@/components/motion/SmoothScroll'

// "/#…" so the links also work from project pages; on the home page
// SmoothScroll intercepts them and scrolls in place.
const NAV_LINKS = [
  { label: 'Projects',  href: '/#projects'  },
  { label: 'Approach',  href: '/#approach'  },
  { label: 'About',     href: '/#about'     },
  { label: 'Services',  href: '/#services'  },
]

const CTA_HREF = '/#contact'

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the mobile menu is open: freeze the page behind it, close on Esc,
  // and close if the screen grows to desktop width (where the menu is hidden).
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    root.classList.add('menu-open') // fades out the page behind (see globals.css)
    const page = document.querySelectorAll('main, footer')
    page.forEach(el => el.setAttribute('inert', '')) // not focusable while faded out
    getLenis()?.stop()

    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onDesktop = () => { if (desktop.matches) setOpen(false) }
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onDesktop)

    return () => {
      root.style.overflow = prevOverflow
      root.classList.remove('menu-open')
      page.forEach(el => el.removeAttribute('inert'))
      getLenis()?.start() // no-op if a menu link already restarted it
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#F7F7F7] transition-shadow duration-300 ${
          scrolled
            ? 'shadow-[0_1px_0_0_rgba(20,20,19,0.18)]'
            : 'border-b border-[rgba(20,20,19,0.12)]'
        }`}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* site-container keeps logo edge locked to the same grid as hero text */}
        <div className="site-container flex items-center justify-between py-[22px]">

          {/* Logo */}
          <Link
            href="/#hero"
            aria-label="Foldhaus, back to top"
            className="shrink-0 opacity-90 hover:opacity-100 transition-opacity duration-300"
          >
            <Image
              src="/wordmark_logo_light_bg.svg"
              alt="Foldhaus"
              width={512}
              height={120}
              priority
              className="h-[clamp(25px,2.25vw,35px)] w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="relative text-[11px] font-medium tracking-[0.18em] uppercase text-[#3E3E3D] hover:text-[#141413] transition-colors duration-200 group"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full bg-[#141413] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
            ))}

            <Link
              href={CTA_HREF}
              className="text-[11px] font-medium tracking-[0.18em] uppercase bg-[#141413] text-[#F7F7F7] px-5 py-2.5 hover:bg-[#374D55] transition-colors duration-300 ml-2"
            >
              Start a Conversation
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={() => setOpen(v => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className={`block h-px w-6 bg-[#141413] transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block h-px w-6 bg-[#141413] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-[#141413] transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          // No background: the page itself fades out behind it (globals.css).
          // Scrolls itself on very short screens.
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="lg:hidden fixed inset-x-0 top-0 z-40 h-[100lvh] overflow-y-auto overscroll-contain flex flex-col px-[32px] pt-[110px] pb-[calc(48px+env(safe-area-inset-bottom))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <nav className="my-auto flex flex-col gap-[28px]" aria-label="Mobile navigation">
              {[...NAV_LINKS, { label: 'Start a Conversation', href: CTA_HREF }].map(({ label, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className="font-[family-name:var(--font-display)] text-3xl lowercase text-[#141413] hover:text-[#374D55] transition-colors duration-200"
                  >
                    {label.toLowerCase()}.
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const nav = [
  { label: 'Projects', href: '/projects' },
  { label: 'About Us', href: '/studio' },
  { label: 'Our Approach', href: '/approach' },
  { label: 'Book a Consultation', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const isHomepage = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  /*
   * On the homepage, Hero.tsx renders its own Navbar (absolute, over the hero).
   * This header only appears once the user has scrolled past the hero fold.
   */
  if (isHomepage && !scrolled) return null

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bone/96 backdrop-blur-sm border-b border-sand/40 transition-all duration-300">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" aria-label="Foldhaus — home">
          <span className="font-display text-[clamp(24px,2.2vw,32px)] leading-none tracking-[-0.02em] text-ink">
            foldhaus.
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {nav.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`type-eyebrow transition-colors duration-200 ${
                href === '/contact'
                  ? 'border border-ink text-ink px-4 py-2 hover:bg-ink hover:text-bone transition-colors duration-300'
                  : pathname.startsWith(href)
                  ? 'text-ink'
                  : 'text-stone hover:text-ink'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2 -mr-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-px w-6 bg-ink transition-all duration-300 origin-center ${
                i === 0 && menuOpen ? 'rotate-45 translate-y-2' :
                i === 1 && menuOpen ? 'opacity-0' :
                i === 2 && menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          ))}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-6 px-6 pb-8 pt-4 bg-bone border-t border-sand/40">
          {nav.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`type-eyebrow ${pathname.startsWith(href) ? 'text-ink' : 'text-stone'}`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

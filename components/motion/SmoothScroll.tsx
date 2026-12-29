'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

// The running Lenis instance, so the mobile menu can pause scrolling
// (null before mount and after unmount)
let current: Lenis | null = null
export const getLenis = () => current

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const lastPath = useRef(pathname)
  const backForward = useRef(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    current = lenis

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href]')
      const href = anchor?.getAttribute('href')
      if (!anchor || !href || anchor.target === '_blank') return

      // Handle in-page anchor links (#contact, /#projects, …) ourselves so they
      // scroll every time — Next's <Link> ignores clicks when the hash is unchanged.
      // "/#…" links are only handled on the home page; elsewhere Next navigates to "/".
      if (href.startsWith('#') || (href.startsWith('/#') && window.location.pathname === '/')) {
        const hash = href.slice(href.indexOf('#'))
        if (hash === '#') return
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (!target) return

        e.preventDefault() // stops Next's <Link> from handling it
        lenis.start() // in case the mobile menu paused it
        lenis.scrollTo(target, {
          immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        })
        history.replaceState(history.state, '', hash)
        return
      }

      // Link to another page: kill any smooth scroll still gliding, otherwise
      // it carries on over the new page and can leave you at its bottom.
      if (href.startsWith('/')) lenis.scrollTo(window.scrollY, { immediate: true, force: true })
    }
    // Capture phase so this runs before React/Next's own click handler
    document.addEventListener('click', onClick, true)

    const onPop = () => { backForward.current = true }
    window.addEventListener('popstate', onPop)

    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPop)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      current = null
    }
  }, [])

  // After a page change: new pages open at the top. Back/forward keeps the
  // position the browser restores, and "/#section" links keep Next's own
  // scroll to that section.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    const wasBackForward = backForward.current
    backForward.current = false

    const top = !wasBackForward && !window.location.hash
    if (top) window.scrollTo(0, 0)
    // Sync Lenis with where the page now is (also cancels any leftover glide)
    current?.scrollTo(top ? 0 : window.scrollY, { immediate: true, force: true })
  }, [pathname])

  return <>{children}</>
}

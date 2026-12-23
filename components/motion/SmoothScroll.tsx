'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Handle in-page anchor links (#contact, /#projects, …) ourselves so they
    // scroll every time — Next's <Link> ignores clicks when the hash is unchanged.
    // "/#…" links are only handled on the home page; elsewhere Next navigates to "/".
    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return

      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]')
      const href = anchor?.getAttribute('href')
      if (!href) return
      if (href.startsWith('/') && window.location.pathname !== '/') return

      const hash = href.slice(href.indexOf('#'))
      if (hash === '#') return

      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (!target) return

      e.preventDefault() // stops Next's <Link> from handling it
      lenis.scrollTo(target, {
        immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      })
      history.replaceState(history.state, '', hash)
    }
    // Capture phase so this runs before React/Next's own click handler
    document.addEventListener('click', onAnchorClick, true)

    return () => {
      document.removeEventListener('click', onAnchorClick, true)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}

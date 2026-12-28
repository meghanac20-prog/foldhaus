'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

interface Options {
  threshold?: number // viewport visibility % to trigger  (default 0.4)
  speed?:     number // ms per character                  (default 130)
}

/**
 * Scroll-triggered typewriter that:
 *  - plays every time the section enters the viewport
 *  - also replays when the user navigates to the section via a #hash link
 *  - resets on page refresh (no localStorage)
 */
export function useScrollTypewriter(word: string, opts: Options = {}) {
  const { threshold = 0.4, speed = 130 } = opts

  const sectionRef = useRef<HTMLElement>(null)
  const tidRef     = useRef<ReturnType<typeof setInterval> | null>(null)

  const [displayed, setDisplayed] = useState('')
  const [done,      setDone]      = useState(false)
  const [cursorOn,  setCursorOn]  = useState(true)

  // Cursor blink — active only while typing
  useEffect(() => {
    if (done) return
    const id = setInterval(() => setCursorOn(v => !v), 530)
    return () => clearInterval(id)
  }, [done])

  // Clear interval on unmount
  useEffect(() => () => { if (tidRef.current) clearInterval(tidRef.current) }, [])

  // Start (or restart) the animation
  const start = useCallback(() => {
    if (tidRef.current) clearInterval(tidRef.current)
    setDisplayed('')
    setDone(false)
    setCursorOn(true)

    let i = 0
    tidRef.current = setInterval(() => {
      i++
      setDisplayed(word.slice(0, i))
      if (i >= word.length) {
        clearInterval(tidRef.current!)
        tidRef.current = null
        setDone(true)
      }
    }, speed)
  }, [word, speed])

  // IntersectionObserver — replay every time the section enters view.
  // Laptop: when `threshold` of the section is visible. Phones and tablets stack
  // the content, so a section can be so tall that this share never fits on
  // screen; there (and on any screen too short for it) watch the heading instead.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const heading = el.querySelector('h2')
    let observer: IntersectionObserver | null = null
    let watched: Element | null = null

    const observe = () => {
      const useHeading =
        heading !== null &&
        (window.matchMedia('(max-width: 1023.98px)').matches ||
          el.offsetHeight * threshold > window.innerHeight)
      const target = useHeading ? heading : el
      if (target === watched) return // e.g. iOS toolbar resize: don't replay
      watched = target
      observer?.disconnect()
      observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) start() },
        useHeading ? { threshold: 0.5, rootMargin: '0px 0px -10% 0px' } : { threshold },
      )
      observer.observe(target)
    }

    observe()
    window.addEventListener('resize', observe)
    return () => {
      window.removeEventListener('resize', observe)
      observer?.disconnect()
    }
  }, [threshold, start])

  // hashchange — replay when user jumps to this section via nav
  useEffect(() => {
    const id = sectionRef.current?.id
    if (!id) return
    const onHash = () => { if (window.location.hash === `#${id}`) start() }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [start])

  return { sectionRef, displayed, done, cursorOn }
}

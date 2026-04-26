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

  // IntersectionObserver — replay every time section enters view
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) start() },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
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

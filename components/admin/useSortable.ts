'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const START_DISTANCE = 5 // px the pointer must move before a press becomes a drag
const EDGE = 90          // px from the top/bottom of the window where the page scrolls along

/** New array with the item at `from` moved to `to`. */
export function move<T>(list: T[], from: number, to: number): T[] {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

/**
 * Drag to reorder, for grids and lists, with mouse and touch.
 *
 * While dragging, the items only change place visually (CSS `order`); the list itself is
 * changed once, on drop. Moving the elements in the page mid-drag would end the drag on iPhones.
 */
export function useSortable(count: number, onMove: (from: number, to: number) => void) {
  const items = useRef<(HTMLElement | null)[]>([])
  const [drag, setDrag] = useState<{ from: number; to: number } | null>(null)
  const stop = useRef<(() => void) | null>(null)
  const latestMove = useRef(onMove)
  useEffect(() => { latestMove.current = onMove })
  useEffect(() => () => stop.current?.(), [])

  const start = useCallback((index: number, event: React.PointerEvent) => {
    if (event.button !== 0 || !event.isPrimary || stop.current) return
    const el = items.current[index]
    if (!el) return
    const { pointerId, clientX: startX, clientY: startY } = event
    const box = el.getBoundingClientRect()
    let x = startX, y = startY, to = index, frame = 0
    let ghost: HTMLElement | null = null

    const begin = () => {
      ghost = el.cloneNode(true) as HTMLElement
      ghost.setAttribute('aria-hidden', 'true')
      Object.assign(ghost.style, {
        position: 'fixed', left: '0', top: '0', margin: '0', order: '', zIndex: '100', pointerEvents: 'none',
        width: `${box.width}px`, height: `${box.height}px`, opacity: '0.92',
        boxShadow: '0 18px 40px rgba(20,20,19,0.28)',
      })
      document.body.append(ghost)
      document.documentElement.style.cursor = 'grabbing'
      setDrag({ from: index, to })
      frame = requestAnimationFrame(tick)
    }

    // Every frame: follow the pointer, scroll near the edges, find the slot under the pointer
    const tick = () => {
      ghost!.style.transform = `translate(${box.left + x - startX}px, ${box.top + y - startY}px) scale(1.03)`
      const speed = y < EDGE ? y - EDGE : y > innerHeight - EDGE ? y - innerHeight + EDGE : 0
      if (speed) window.scrollBy(0, speed / 5)
      const over = items.current.slice(0, count).findIndex((item, i) => {
        if (!item || i === index) return false
        const r = item.getBoundingClientRect()
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
      })
      if (over !== -1) {
        const slot = Number(items.current[over]!.style.order)
        if (slot !== to) {
          to = slot
          setDrag({ from: index, to })
        }
      }
      frame = requestAnimationFrame(tick)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return
      x = e.clientX
      y = e.clientY
      if (!ghost && Math.hypot(x - startX, y - startY) > START_DISTANCE) begin()
    }
    const finish = (apply: boolean) => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.cursor = ''
      ghost?.remove()
      stop.current = null
      setDrag(null)
      if (ghost) {
        // Letting go over a link would otherwise open it
        const swallow = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation() }
        window.addEventListener('click', swallow, { capture: true, once: true })
        setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 50)
      }
      if (apply && ghost && to !== index) latestMove.current(index, to)
    }
    const onUp = (e: PointerEvent) => { if (e.pointerId === pointerId) finish(true) }
    const onCancel = (e: PointerEvent) => { if (e.pointerId === pointerId) finish(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') finish(false) }
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)
    window.addEventListener('keydown', onKey)
    stop.current = () => finish(false)
  }, [count])

  /** Position shown on screen for the item at `index`. */
  const slotOf = (index: number) => {
    if (!drag) return index
    const { from, to } = drag
    if (index === from) return to
    if (from < index && index <= to) return index - 1
    if (to <= index && index < from) return index + 1
    return index
  }

  return {
    dragging: drag?.from ?? null,
    slotOf,
    itemProps: (index: number) => ({
      ref: (el: HTMLElement | null) => { items.current[index] = el },
      style: { order: slotOf(index) },
      // A mouse can grab the item anywhere except its buttons; touch uses the
      // handle, so that swiping over the items still scrolls the page.
      onPointerDown: (e: React.PointerEvent) => {
        if (e.pointerType === 'mouse' && !(e.target as Element).closest('button, input')) start(index, e)
      },
    }),
    handleProps: (index: number) => ({
      onPointerDown: (e: React.PointerEvent) => { e.stopPropagation(); start(index, e) },
      style: { touchAction: 'none' as const, cursor: 'grab' },
    }),
  }
}

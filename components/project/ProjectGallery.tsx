'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import type { GalleryImage } from '@/lib/types'
import PhotoPlaceholder from './PhotoPlaceholder'
import VideoPlayer from './VideoPlayer'

const THUMBS = 5 // thumbnails under the main image; the last one shows "+N" when more exist

// ─── Gallery: main image + thumbnail strip ────────────────────────────────────
export default function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)

  if (images.length === 0) {
    return (
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '3 / 2' }}>
        <PhotoPlaceholder />
      </div>
    )
  }

  const [main, ...rest] = images
  const thumbs = rest.slice(0, THUMBS)
  const hidden = images.length - 1 - thumbs.length // images not shown at all

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(0)}
        className="group relative block w-full overflow-hidden bg-[#E0DCD6] cursor-zoom-in"
        style={{ aspectRatio: '3 / 2' }}
        aria-label={`Open item 1 of ${images.length}: ${main.alt}`}
      >
        <Still
          item={main}
          alt={main.alt}
          priority
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {main.type === 'video' && <PlayBadge size="lg" />}
        <KindTag kind={main.kind} />
      </button>

      {thumbs.length > 0 && (
        <div className="mt-[8px] sm:mt-[12px] grid grid-cols-5 gap-[8px] sm:gap-[12px]">
          {thumbs.map((img, i) => {
            const index = i + 1
            const showMore = i === thumbs.length - 1 && hidden > 0
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setOpen(index)}
                className="group relative block aspect-square overflow-hidden bg-[#E0DCD6] cursor-zoom-in"
                aria-label={
                  showMore
                    ? `Open gallery at item ${index + 1}, ${hidden} more`
                    : `Open item ${index + 1} of ${images.length}: ${img.alt}`
                }
              >
                <Still
                  item={img}
                  alt=""
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 20vw, 10vw"
                />
                {img.type === 'video' && !showMore && <PlayBadge />}
                {showMore && (
                  <span className="absolute inset-0 flex items-center justify-center bg-[rgba(20,20,19,0.55)] font-[family-name:var(--font-display)] text-[clamp(18px,2.2vw,30px)] text-[#F7F7F7]">
                    +{hidden}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      )}

      {open !== null && (
        <Lightbox images={images} title={title} start={open} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}

/** A still for the gallery: the photo itself, or a video's poster frame. */
function Still({
  item, alt, className, sizes, priority = false,
}: {
  item: GalleryImage; alt: string; className: string; sizes: string; priority?: boolean
}) {
  const src = item.type === 'video' ? item.poster : item.src
  if (!src) return <span className="absolute inset-0 bg-[#3E3E3D]" />
  return <Image src={src} alt={alt} fill priority={priority} quality={85} className={className} sizes={sizes} />
}

function PlayBadge({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims = {
    sm: ['h-[22px] w-[22px]', 'h-[7px] w-[7px]'],
    md: ['h-[32px] w-[32px]', 'h-[9px] w-[9px]'],
    lg: ['h-[64px] w-[64px]', 'h-[17px] w-[17px]'],
  }[size]
  return (
    <span
      aria-hidden
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-[rgba(247,247,247,0.6)] bg-[rgba(20,20,19,0.45)] text-[#F7F7F7] ${dims[0]}`}
    >
      {/* Drawn as SVG, not the ▶ character, which iPhones show as an emoji */}
      <svg viewBox="0 0 10 10" fill="currentColor" className={`translate-x-[1px] ${dims[1]}`}>
        <path d="M1.5 0.6v8.8L9.3 5z" />
      </svg>
    </span>
  )
}

function KindTag({ kind }: { kind?: GalleryImage['kind'] }) {
  if (kind !== 'render') return null
  return (
    <span className="absolute left-[12px] top-[12px] bg-[rgba(247,247,247,0.85)] px-[8px] py-1 text-[10px] tracking-[0.18em] uppercase text-[#141413]">
      Render
    </span>
  )
}

// ─── Lightbox: full-screen viewer with next / previous ───────────────────────
function Lightbox({
  images, title, start, onClose,
}: {
  images: GalleryImage[]; title: string; start: number; onClose: () => void
}) {
  const [index, setIndex] = useState(start)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const count = images.length

  const prev = useCallback(() => setIndex(i => (i - 1 + count) % count), [count])
  const next = useCallback(() => setIndex(i => (i + 1) % count), [count])

  // Keyboard, scroll lock and focus handling while open
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const html = document.documentElement
    const prevOverflow = html.style.overflow
    html.style.overflow = 'hidden'

    type FsDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void }
    const d = document as FsDoc
    const inFullscreen = () => !!(d.fullscreenElement ?? d.webkitFullscreenElement)
    // Some browsers leave full screen on Esc first and then still deliver the key to the page;
    // remember when that happened so the same Esc press doesn't also close the viewer.
    let leftFullscreenAt = 0
    const onFsChange = () => { if (!inFullscreen()) leftFullscreenAt = Date.now() }
    document.addEventListener('fullscreenchange', onFsChange)
    document.addEventListener('webkitfullscreenchange', onFsChange)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // In full screen, Esc only leaves full screen
        if (inFullscreen()) {
          if (d.exitFullscreen) d.exitFullscreen().catch(() => {})
          else d.webkitExitFullscreen?.()
        } else if (Date.now() - leftFullscreenAt > 500) {
          onClose()
        }
        return
      }
      // Arrow keys on a focused slider (video seek / volume) move the slider, not the slides
      if (document.activeElement instanceof HTMLInputElement) return
      // A full-screen video stays put; slide changes resume after leaving full screen
      if (inFullscreen()) return
      if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('fullscreenchange', onFsChange)
      document.removeEventListener('webkitfullscreenchange', onFsChange)
      html.style.overflow = prevOverflow
      opener?.focus()
    }
  }, [onClose, prev, next])

  const img = images[index]
  // Keep neighbouring photos mounted (invisible) so they are already loaded on next/previous
  const neighbours = new Set([index, (index + 1) % count, (index - 1 + count) % count])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex flex-col bg-[#141413] text-[#F7F7F7]"
      onTouchStart={e => {
        // Swipes that start on the video controls (scrubbing, volume) don't change slides
        const onControls = e.target instanceof Element && e.target.closest('[data-no-swipe]')
        touchX.current = onControls ? null : e.touches[0].clientX
      }}
      onTouchEnd={e => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-[20px] sm:px-[32px] py-[14px] sm:py-[16px]">
        <span className="text-[11px] tracking-[0.18em] uppercase tabular-nums text-[rgba(247,247,247,0.7)]">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="text-[11px] tracking-[0.18em] uppercase text-[rgba(247,247,247,0.7)] hover:text-[#F7F7F7] transition-colors"
        >
          Close ✕
        </button>
      </div>

      {/* Image stage */}
      <div className="relative flex-1 min-h-0 mx-[16px] sm:mx-20">
        {img.type === 'video' && (
          <VideoPlayer key={img.src} src={img.src} poster={img.poster} label={img.alt} />
        )}
        {images.map((im, i) =>
          neighbours.has(i) && im.type !== 'video' ? (
            <Image
              key={im.src}
              src={im.src}
              alt={i === index ? im.alt : ''}
              fill
              quality={90}
              // pointer-events-none: the invisible preloaded neighbours sit on top of
              // the stage and would otherwise swallow clicks meant for the video controls
              className="pointer-events-none object-contain transition-opacity duration-300"
              style={{ opacity: i === index ? 1 : 0 }}
              sizes="100vw"
            />
          ) : null,
        )}

        {count > 1 && (
          <>
            <ArrowButton side="left" onClick={prev} />
            <ArrowButton side="right" onClick={next} />
          </>
        )}
      </div>

      {/* Caption */}
      <div className="px-[20px] sm:px-[32px] pt-[12px] pb-[10px] min-h-[42px] flex items-center justify-center gap-[12px] text-center text-[12px] text-[rgba(247,247,247,0.75)]">
        {img.kind === 'render' && (
          <span className="border border-[rgba(247,247,247,0.4)] px-[8px] py-0.5 text-[10px] tracking-[0.18em] uppercase">
            Render
          </span>
        )}
        <span>{img.caption ?? img.alt}</span>
      </div>

      {/* Every item of the project, to jump straight to any of them */}
      {count > 1 && <ThumbStrip images={images} index={index} onSelect={setIndex} />}
    </div>,
    document.body,
  )
}

// ─── Thumbnail strip along the bottom of the viewer ───────────────────────────
// Scrolls sideways by touch, mouse wheel / trackpad, or the arrow buttons, and keeps
// the item being viewed centred.
function ThumbStrip({
  images, index, onSelect,
}: {
  images: GalleryImage[]; index: number; onSelect: (i: number) => void
}) {
  const stripRef = useRef<HTMLDivElement>(null)
  const firstScroll = useRef(true)
  const [edges, setEdges] = useState({ atStart: true, atEnd: true })

  const updateEdges = useCallback(() => {
    const s = stripRef.current
    if (!s) return
    const atStart = s.scrollLeft <= 1
    const atEnd = s.scrollLeft + s.clientWidth >= s.scrollWidth - 1
    setEdges(e => (e.atStart === atStart && e.atEnd === atEnd ? e : { atStart, atEnd }))
  }, [])

  // Re-check the ends whenever the strip changes size (also runs once on mount)
  useEffect(() => {
    const s = stripRef.current
    if (!s) return
    const ro = new ResizeObserver(updateEdges)
    ro.observe(s)
    return () => ro.disconnect()
  }, [updateEdges])

  // Keep the current item centred in the strip
  useEffect(() => {
    const s = stripRef.current
    const thumb = s?.children[index] as HTMLElement | undefined
    if (!s || !thumb) return
    s.scrollTo({
      left: thumb.offsetLeft - (s.clientWidth - thumb.offsetWidth) / 2,
      behavior: firstScroll.current ? 'instant' : 'smooth',
    })
    firstScroll.current = false
  }, [index])

  const page = (dir: -1 | 1) => {
    const s = stripRef.current
    if (s) s.scrollBy({ left: dir * s.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div data-no-swipe className="flex items-center gap-[8px] px-[12px] sm:px-[32px] pb-[14px] sm:pb-[18px]">
      <StripButton side="left" disabled={edges.atStart} onClick={() => page(-1)} />
      <div className="flex min-w-0 flex-1 justify-center">
        <div
          ref={stripRef}
          onScroll={updateEdges}
          onWheel={e => {
            // let an ordinary (vertical) mouse wheel scroll the strip sideways
            const s = stripRef.current
            if (s && Math.abs(e.deltaY) > Math.abs(e.deltaX)) s.scrollLeft += e.deltaY
          }}
          className="relative flex min-w-0 gap-[6px] sm:gap-[8px] overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Show item ${i + 1} of ${images.length}`}
              aria-current={i === index ? 'true' : undefined}
              className={`relative h-[52px] w-[52px] sm:h-[64px] sm:w-[64px] shrink-0 overflow-hidden bg-[#3E3E3D] transition-opacity duration-200 ${
                i === index ? 'opacity-100' : 'opacity-45 hover:opacity-80'
              }`}
            >
              <Still item={im} alt="" className="object-cover" sizes="64px" />
              {im.type === 'video' && <PlayBadge size="sm" />}
              {/* the active outline sits above the picture */}
              {i === index && <span aria-hidden className="absolute inset-0 shadow-[inset_0_0_0_2px_#F7F7F7]" />}
            </button>
          ))}
        </div>
      </div>
      <StripButton side="right" disabled={edges.atEnd} onClick={() => page(1)} />
    </div>
  )
}

function StripButton({ side, disabled, onClick }: { side: 'left' | 'right'; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={side === 'left' ? 'Scroll thumbnails left' : 'Scroll thumbnails right'}
      className="hidden sm:flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full border border-[rgba(247,247,247,0.3)] text-[13px] text-[#F7F7F7] transition-opacity hover:bg-[rgba(247,247,247,0.12)] disabled:pointer-events-none disabled:opacity-25"
    >
      {side === 'left' ? '‹' : '›'}
    </button>
  )
}

function ArrowButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? 'Previous' : 'Next'}
      className={`absolute top-1/2 -translate-y-1/2 ${side === 'left' ? 'left-0 sm:-left-16' : 'right-0 sm:-right-16'} flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(247,247,247,0.3)] bg-[rgba(20,20,19,0.4)] text-[16px] text-[#F7F7F7] hover:bg-[rgba(247,247,247,0.15)] transition-colors`}
    >
      {side === 'left' ? '←' : '→'}
    </button>
  )
}

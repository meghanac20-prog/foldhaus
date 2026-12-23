'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import type { GalleryImage } from '@/lib/types'
import PhotoPlaceholder from './PhotoPlaceholder'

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
        {main.type === 'video' && <PlayBadge large />}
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

function PlayBadge({ large = false }: { large?: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-[rgba(247,247,247,0.6)] bg-[rgba(20,20,19,0.45)] text-[#F7F7F7] ${large ? 'h-16 w-16 text-[18px]' : 'h-8 w-8 text-[10px]'}`}
    >
      <span className="translate-x-[1px]">▶</span>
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

    const onKey = (e: KeyboardEvent) => {
      // Arrow keys on a focused video seek within it; don't also change slides
      if (document.activeElement instanceof HTMLVideoElement && e.key !== 'Escape') return
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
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
        // Swipes that start on a video belong to its controls (scrubbing), not to slide changes
        touchX.current = e.target instanceof HTMLVideoElement ? null : e.touches[0].clientX
      }}
      onTouchEnd={e => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-[20px] sm:px-[32px] py-[20px]">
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
          <div className="absolute inset-0 flex items-center justify-center">
            <video
              key={img.src}
              src={img.src}
              poster={img.poster}
              controls
              autoPlay
              muted
              playsInline
              aria-label={img.alt}
              className="max-h-full max-w-full"
            />
          </div>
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
      <div className="px-[20px] sm:px-[32px] py-[20px] min-h-[64px] flex items-center justify-center gap-[12px] text-center text-[13px] text-[rgba(247,247,247,0.75)]">
        {img.kind === 'render' && (
          <span className="border border-[rgba(247,247,247,0.4)] px-[8px] py-0.5 text-[10px] tracking-[0.18em] uppercase">
            Render
          </span>
        )}
        <span>{img.caption ?? img.alt}</span>
      </div>
    </div>,
    document.body,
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

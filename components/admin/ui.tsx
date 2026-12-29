'use client'

import { useEffect, useRef, useState } from 'react'
import NextImage from 'next/image'
import type { AdminMedia } from '@/lib/admin/types'

const BUTTON = {
  primary: 'bg-[#374D55] text-[#F7F7F7] hover:bg-[#141413]',
  outline: 'border border-[rgba(20,20,19,0.25)] text-[#141413] hover:border-[#141413] bg-[#F7F7F7]',
  danger: 'border border-[#A5453B] text-[#A5453B] hover:bg-[#A5453B] hover:text-[#F7F7F7]',
}
export const buttonClass = (variant: keyof typeof BUTTON = 'primary') =>
  `inline-flex min-h-[44px] items-center justify-center gap-[8px] px-[20px] py-[10px] text-[14px] font-medium leading-[1.2] transition-colors disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer ${BUTTON[variant]}`

export function Button({ variant, className = '', ...props }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof BUTTON }) {
  return <button type="button" {...props} className={`${buttonClass(variant)} ${className}`} />
}

// 16px text: iPhones zoom into the page when a field has smaller text
export const fieldClass =
  'block w-full border border-[rgba(20,20,19,0.25)] bg-white px-[14px] py-[11px] text-[16px] font-normal leading-[1.6] text-[#141413] placeholder:text-[rgba(62,62,61,0.5)]'

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'warning' | 'error'; children: React.ReactNode }) {
  const color = {
    info: 'border-[#374D55] bg-[#E9EEF0]',
    warning: 'border-[#B98A2F] bg-[#FBF3E0]',
    error: 'border-[#A5453B] bg-[#F9E9E6]',
  }[tone]
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`border-l-[3px] px-[16px] py-[12px] text-[14px] font-normal leading-[1.6] text-[#141413] ${color}`}>
      {children}
    </div>
  )
}

export function Spinner({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-[18px] w-[18px] shrink-0 animate-spin rounded-full border-2 ${light ? 'border-[rgba(247,247,247,0.35)] border-t-[#F7F7F7]' : 'border-[rgba(20,20,19,0.2)] border-t-[#374D55]'}`}
    />
  )
}

const ICONS = {
  left: 'M10 3 5 8l5 5',
  right: 'M6 3l5 5-5 5',
  up: 'M3 10l5-5 5 5',
  down: 'M3 6l5 5 5-5',
  close: 'M4 4l8 8M12 4l-8 8',
  plus: 'M8 3v10M3 8h10',
}
export function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[16px] w-[16px] shrink-0">
      <path d={ICONS[name]} />
    </svg>
  )
}
export function GripIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="h-[18px] w-[18px]">
      {[4, 8, 12].flatMap(y => [5.5, 10.5].map(x => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" />))}
    </svg>
  )
}

/** Dialog on top of the page. Closes with Escape or a click beside it. */
export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={e => { e.preventDefault(); onClose() }}
      onPointerDown={e => { if (e.target === e.currentTarget) onClose() }}
      className="m-auto max-h-[85dvh] w-[min(520px,calc(100vw-32px))] overflow-y-auto bg-[#F7F7F7] text-[#141413] backdrop:bg-[rgba(20,20,19,0.55)]"
    >
      <div className="p-[24px]">
        <h2 className="mb-[12px] font-[family-name:var(--font-display)] text-[28px] font-medium leading-[1.15]">{title}</h2>
        {children}
      </div>
    </dialog>
  )
}

/** Small picture of a photo or video, wherever that file currently is. */
export function Thumb({ item, preview, sizes = '240px' }: { item: AdminMedia; preview?: string; sizes?: string }) {
  const still = item.type === 'video' ? item.poster : item.src
  // Published moments ago: not on this copy of the website yet, so ask GitHub
  const [missing, setMissing] = useState(false)
  const src = preview
    ?? (item.upload ? `/api/admin/media?upload=${item.upload}` : null)
    ?? (missing && still ? `/api/admin/media?src=${encodeURIComponent(still)}` : null)
  const className = 'absolute inset-0 h-full w-full object-cover'
  return (
    <>
      {src
        // eslint-disable-next-line @next/next/no-img-element -- not a file of the website
        ? <img src={src} alt="" draggable={false} className={className} />
        : still && <NextImage src={still} alt="" fill sizes={sizes} draggable={false} className={className} onError={() => setMissing(true)} />}
      {item.type === 'video' && (
        <span className="absolute left-[8px] top-[8px] bg-[rgba(20,20,19,0.75)] px-[8px] py-[3px] text-[11px] font-medium leading-[1.4] text-[#F7F7F7]">
          Video
        </span>
      )}
    </>
  )
}

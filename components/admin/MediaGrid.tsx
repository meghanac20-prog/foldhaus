'use client'

import { useRef, useState } from 'react'
import type { AdminMedia } from '@/lib/admin/types'
import { isPending } from './draft'
import { Button, GripIcon, Icon, Spinner, Thumb } from './ui'
import { useSortable } from './useSortable'

const TOOL =
  'flex h-[44px] flex-1 cursor-pointer items-center justify-center text-[#3E3E3D] hover:bg-[#E0DCD6] hover:text-[#141413] disabled:cursor-default disabled:opacity-25 disabled:hover:bg-transparent'

export default function MediaGrid({ media, previews, errors, onMove, onRemove, onAdd, onRetry }: {
  media: AdminMedia[]
  previews: Record<string, string>
  /** Why an added photo could not be stored, by key. */
  errors: Record<string, string>
  onMove: (from: number, to: number) => void
  onRemove: (key: string) => void
  onAdd: (files: File[]) => void
  onRetry: (key: string) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [dropping, setDropping] = useState(false)
  const { itemProps, handleProps, dragging, slotOf } = useSortable(media.length, onMove)

  return (
    <div
      onDragOver={e => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setDropping(true) } }}
      onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropping(false) }}
      onDrop={e => {
        if (!e.dataTransfer.files.length) return
        e.preventDefault()
        setDropping(false)
        onAdd([...e.dataTransfer.files])
      }}
      className={dropping ? 'outline-2 outline-dashed outline-offset-[8px] outline-[#374D55]' : ''}
    >
      <div className="grid grid-cols-2 gap-[12px] sm:grid-cols-3 lg:grid-cols-4">
        {media.map((item, i) => {
          const slot = slotOf(i), label = `${item.type === 'video' ? 'video' : 'photo'} ${i + 1}`
          return (
            <figure
              key={item.key}
              {...itemProps(i)}
              data-media={item.src ?? item.upload ?? 'pending'}
              className={`select-none border bg-white [-webkit-touch-callout:none] ${slot === 0 ? 'border-[#374D55]' : 'border-[rgba(20,20,19,0.14)]'} ${dragging === i ? 'opacity-30' : 'sm:cursor-grab'}`}
            >
              <div className="relative overflow-hidden bg-[#E0DCD6]" style={{ aspectRatio: '4 / 3' }}>
                <Thumb item={item} preview={previews[item.key]} />
                {slot === 0 && (
                  <span className="absolute bottom-0 left-0 bg-[#374D55] px-[10px] py-[4px] text-[12px] font-medium leading-[1.4] text-[#F7F7F7]">Cover</span>
                )}
                <button
                  type="button"
                  aria-label={`Remove ${label}`}
                  title="Remove"
                  onClick={() => onRemove(item.key)}
                  className="absolute right-[6px] top-[6px] flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full bg-[rgba(20,20,19,0.7)] text-[#F7F7F7] hover:bg-[#A5453B]"
                >
                  <Icon name="close" />
                </button>
                {isPending(item) && (errors[item.key] ? (
                  <div className="absolute inset-x-0 bottom-0 bg-[#F9E9E6] p-[8px] text-[12px] font-normal leading-[1.4]">
                    {errors[item.key]}{' '}
                    <button type="button" onClick={() => onRetry(item.key)} className="cursor-pointer font-medium underline">Try again</button>
                  </div>
                ) : (
                  <div className="absolute inset-x-0 bottom-0 flex items-center gap-[8px] bg-[rgba(247,247,247,0.92)] px-[10px] py-[6px] text-[12px] font-medium">
                    <Spinner /> Uploading…
                  </div>
                ))}
              </div>
              <div className="flex">
                <button type="button" aria-label={`Move ${label} earlier`} title="Move earlier" disabled={i === 0} onClick={() => onMove(i, i - 1)} className={TOOL}><Icon name="left" /></button>
                <button type="button" aria-label={`Drag ${label} to another place`} title="Drag to move" {...handleProps(i)} className={TOOL}><GripIcon /></button>
                <button type="button" aria-label={`Move ${label} later`} title="Move later" disabled={i === media.length - 1} onClick={() => onMove(i, i + 1)} className={TOOL}><Icon name="right" /></button>
              </div>
              <button
                type="button"
                disabled={slot === 0}
                aria-label={slot === 0 ? undefined : `Make ${label} the cover`}
                onClick={() => onMove(i, 0)}
                className="block min-h-[40px] w-full cursor-pointer border-t border-[rgba(20,20,19,0.1)] text-[13px] font-medium text-[#374D55] hover:bg-[#E9EEF0] disabled:cursor-default disabled:text-[#3E3E3D] disabled:hover:bg-transparent"
              >
                {slot === 0 ? 'This is the cover' : 'Make cover'}
              </button>
            </figure>
          )
        })}
      </div>
      <input
        ref={input}
        type="file"
        multiple
        // HEIC is left out on purpose: iPhones then hand over a JPG by themselves
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        aria-label="Choose photos"
        onChange={e => {
          const files = [...(e.target.files ?? [])]
          e.target.value = '' // so the same photo can be chosen again
          if (files.length) onAdd(files)
        }}
      />
      <div className="mt-[16px] flex flex-wrap items-center gap-x-[16px] gap-y-[8px]">
        <Button variant="outline" onClick={() => input.current?.click()}><Icon name="plus" /> Add photos</Button>
        <span className="hidden text-[14px] font-normal text-[#3E3E3D] lg:inline">or drop them here from a folder</span>
      </div>
    </div>
  )
}

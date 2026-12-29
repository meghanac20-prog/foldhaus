'use client'

import type { AdminProject } from '@/lib/admin/types'
import { Button, GripIcon, Icon, Thumb } from './ui'
import { useSortable } from './useSortable'

const ICON_BUTTON =
  'flex h-[40px] w-[40px] cursor-pointer items-center justify-center text-[#3E3E3D] hover:bg-[#E0DCD6] hover:text-[#141413] disabled:cursor-default disabled:opacity-25 disabled:hover:bg-transparent'

export default function ProjectList({ projects, changed, previews, onMove, onAdd }: {
  projects: AdminProject[]
  /** Ids of projects with unpublished changes. */
  changed: Set<string>
  previews: Record<string, string>
  onMove: (from: number, to: number) => void
  onAdd: () => void
}) {
  const { itemProps, handleProps, dragging, slotOf } = useSortable(projects.length, onMove)
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-[16px]">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[40px] font-medium leading-[1.05]">Projects</h1>
          <p className="mt-[6px] max-w-[52ch] text-[15px] font-normal text-[#3E3E3D]">
            Open a project to change its text and photos. The website shows the projects in this order;
            drag a project, or use its arrows, to move it.
          </p>
        </div>
        <Button onClick={onAdd}><Icon name="plus" /> Add a project</Button>
      </div>

      <div role="list" className="mt-[28px] flex flex-col gap-[10px]">
        {projects.map((p, i) => {
          const cover = p.media.find(m => m.type === 'image') ?? p.media.find(m => m.poster)
          const photos = p.media.filter(m => m.type === 'image').length
          const videos = p.media.length - photos
          const name = p.title.trim() || 'Project without a name'
          return (
            <div
              key={p.id}
              role="listitem"
              {...itemProps(i)}
              className={`flex select-none items-center gap-[4px] border border-[rgba(20,20,19,0.14)] bg-white pr-[4px] sm:pr-[10px] ${dragging === i ? 'opacity-30' : ''}`}
            >
              <button type="button" aria-label={`Drag ${name} to another place`} {...handleProps(i)} className="flex h-[72px] w-[36px] shrink-0 items-center justify-center text-[#3E3E3D] sm:w-[44px]">
                <GripIcon />
              </button>
              <a href={`#${p.id}`} draggable={false} className="group flex min-w-0 flex-1 items-center gap-[14px] py-[10px]">
                <span className="relative h-[60px] w-[80px] shrink-0 overflow-hidden bg-[#E0DCD6] sm:h-[72px] sm:w-[96px]">
                  {cover && <Thumb key={cover.key} item={{ ...cover, type: 'image', src: cover.type === 'video' ? cover.poster : cover.src }} preview={previews[cover.key]} sizes="96px" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-[family-name:var(--font-display)] text-[21px] font-medium leading-[1.2] group-hover:text-[#374D55]">
                    {slotOf(i) + 1}. {name}
                  </span>
                  <span className="mt-[2px] block text-[13px] font-normal leading-[1.5] text-[#3E3E3D]">
                    {[p.location.trim(), `${photos} photo${photos === 1 ? '' : 's'}`, videos && `${videos} video${videos === 1 ? '' : 's'}`].filter(Boolean).join(' · ')}
                  </span>
                  <span className="flex flex-wrap gap-x-[12px] text-[13px] font-medium leading-[1.5]">
                    {!p.why.trim() && <span className="text-[#8A6414]">No “Why” text yet</span>}
                    {changed.has(p.id) && <span className="text-[#374D55]">Not published yet</span>}
                  </span>
                </span>
              </a>
              <span className="flex shrink-0 flex-col sm:flex-row">
                <button type="button" aria-label={`Move ${name} up`} disabled={i === 0} onClick={() => onMove(i, i - 1)} className={ICON_BUTTON}><Icon name="up" /></button>
                <button type="button" aria-label={`Move ${name} down`} disabled={i === projects.length - 1} onClick={() => onMove(i, i + 1)} className={ICON_BUTTON}><Icon name="down" /></button>
              </span>
            </div>
          )
        })}
      </div>
    </>
  )
}

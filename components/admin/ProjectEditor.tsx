'use client'

import { useState } from 'react'
import { CATEGORIES, isNewId, type AdminProject } from '@/lib/admin/types'
import { missingFields } from './draft'
import MediaGrid from './MediaGrid'
import { Button, Dialog, fieldClass, Notice } from './ui'

const H2 = 'font-[family-name:var(--font-display)] text-[28px] font-medium leading-[1.1]'
const HINT = 'text-[14px] font-normal leading-[1.6] text-[#3E3E3D]'
const LABEL = 'mb-[6px] block text-[14px] font-medium'

const TEXTS = [
  { key: 'what', label: 'What', hint: 'What the project is: the brief, the size and who it is for.' },
  { key: 'why', label: 'Why', hint: 'The idea and the story behind it. While this is empty, the website shows “Coming soon.”' },
  { key: 'how', label: 'How', hint: 'How it was designed and built. Can stay empty.' },
] as const

const DETAILS = [
  { key: 'area', label: 'Area', placeholder: 'e.g. 2,000 sq ft' },
  { key: 'scope', label: 'Scope', placeholder: 'e.g. Interior turnkey' },
  { key: 'year', label: 'Year', placeholder: 'e.g. 2026' },
] as const

export default function ProjectEditor({ project, onChange, onDelete, ...media }: {
  project: AdminProject
  onChange: (patch: Partial<AdminProject>) => void
  onDelete: () => void
} & Omit<React.ComponentProps<typeof MediaGrid>, 'media'>) {
  const [deleting, setDeleting] = useState(false)
  const isNew = isNewId(project.id)
  const missing = missingFields(project)
  const name = project.title.trim() || (isNew ? 'New project' : 'Project without a name')

  return (
    <>
      <a href="#" className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[#374D55] hover:text-[#141413]">← All projects</a>
      <div className="flex flex-wrap items-end justify-between gap-x-[24px] gap-y-[8px]">
        <h1 className="font-[family-name:var(--font-display)] text-[40px] font-medium leading-[1.05]">{name}</h1>
        {!isNew && (
          <a href={`/projects/${project.id}`} target="_blank" rel="noreferrer" className="text-[14px] font-medium text-[#374D55] underline underline-offset-4 hover:text-[#141413]">
            See it on the website
          </a>
        )}
      </div>
      {isNew && missing.length > 0 && (
        <div className="mt-[16px]"><Notice>Still needed before you can publish: {missing.join(', ')}. Everything else can be added later.</Notice></div>
      )}

      <section className="mt-[32px] grid gap-[20px] sm:grid-cols-2">
        <div>
          <label htmlFor="title" className={LABEL}>Project name</label>
          <input id="title" maxLength={120} value={project.title} onChange={e => onChange({ title: e.target.value })} placeholder="e.g. Ram Gade's Residence" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="location" className={LABEL}>Location</label>
          <input id="location" maxLength={160} value={project.location} onChange={e => onChange({ location: e.target.value })} placeholder="e.g. Madhapur, Hyderabad" className={fieldClass} />
        </div>
      </section>

      <section className="mt-[48px]">
        <h2 className={H2}>Photos and videos</h2>
        <p className={`${HINT} mb-[16px] mt-[6px] max-w-[60ch]`}>
          The website shows them in this order. The first one is the cover, which is also the picture
          on the home page. Drag to move, or use the arrows.
        </p>
        <MediaGrid media={project.media} {...media} />
      </section>

      <section className="mt-[48px]">
        <h2 className={H2}>Text</h2>
        <p className={`${HINT} mt-[6px]`}>Press Enter to start a new paragraph.</p>
        {TEXTS.map(({ key, label, hint }) => (
          <div key={key} className="mt-[24px]">
            <label htmlFor={key} className="block font-[family-name:var(--font-display)] text-[24px] font-medium leading-[1.2]">{label}?</label>
            <p id={`${key}-hint`} className={`${HINT} mb-[8px]`}>{hint}</p>
            <textarea
              id={key}
              aria-describedby={`${key}-hint`}
              maxLength={20000}
              value={project[key]}
              onChange={e => onChange({ [key]: e.target.value })}
              className={`${fieldClass} min-h-[180px] resize-y [field-sizing:content]`}
            />
          </div>
        ))}
      </section>

      <section className="mt-[48px]">
        <h2 className={H2}>Details</h2>
        <p className={`${HINT} mt-[6px]`}>Empty details are not shown on the website.</p>
        <div className="mt-[16px] grid gap-[20px] sm:grid-cols-2">
          <div>
            <label htmlFor="category" className={LABEL}>Category</label>
            <select id="category" value={project.category} onChange={e => onChange({ category: e.target.value as AdminProject['category'] })} className={`${fieldClass} min-h-[49px]`}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          {DETAILS.map(({ key, label, placeholder }) => (
            <div key={key}>
              <label htmlFor={key} className={LABEL}>{label}</label>
              <input
                id={key}
                value={project[key]}
                placeholder={placeholder}
                maxLength={key === 'year' ? 4 : 160}
                inputMode={key === 'year' ? 'numeric' : undefined}
                onChange={e => onChange({ [key]: key === 'year' ? e.target.value.replace(/\D/g, '') : e.target.value })}
                className={fieldClass}
              />
            </div>
          ))}
        </div>

        <fieldset className="mt-[24px] border border-[rgba(20,20,19,0.14)] bg-white p-[16px]">
          <legend className="px-[6px] text-[14px] font-medium">Progress bar</legend>
          <label className="flex min-h-[32px] items-center gap-[10px] text-[15px] font-normal">
            <input
              type="checkbox"
              checked={project.progress !== null}
              onChange={e => onChange({ progress: e.target.checked ? 0 : null })}
              className="h-[20px] w-[20px] accent-[#374D55]"
            />
            Show a progress bar on the project page
          </label>
          {project.progress !== null && (
            <div className="mt-[12px] flex items-center gap-[16px]">
              <input
                type="range" min={0} max={100} step={5}
                aria-label="Progress in percent"
                value={project.progress}
                onChange={e => onChange({ progress: Number(e.target.value) })}
                className="h-[32px] min-w-0 flex-1 cursor-pointer accent-[#374D55]"
              />
              <output className="w-[88px] shrink-0 text-right text-[15px] font-medium">
                {project.progress}%{project.progress === 100 && <span className="block text-[12px] leading-[1.3]">Completed</span>}
              </output>
            </div>
          )}
        </fieldset>
      </section>

      <section className="mt-[56px] border-t border-[rgba(20,20,19,0.14)] pt-[24px]">
        <Button variant="danger" onClick={() => setDeleting(true)}>Delete this project</Button>
      </section>
      {deleting && (
        <Dialog title={`Delete ${name}?`} onClose={() => setDeleting(false)}>
          <p className={HINT}>
            {isNew
              ? 'This project is not on the website yet. Its text and photos will be thrown away.'
              : 'The project, its text and its photos will be taken off the website the next time you publish.'}
          </p>
          <div className="mt-[20px] flex flex-wrap gap-[12px]">
            <Button variant="danger" onClick={() => { setDeleting(false); onDelete() }}>Delete</Button>
            <Button variant="outline" onClick={() => setDeleting(false)}>Keep it</Button>
          </div>
        </Dialog>
      )}
    </>
  )
}

import type { Project } from '@/lib/types'

interface SpecsPanelProps {
  project: Project
}

export default function SpecsPanel({ project }: SpecsPanelProps) {
  const specs = [
    { label: 'Typology', value: project.category },
    { label: 'Location', value: project.location },
    { label: 'Area', value: project.area },
    { label: 'Year', value: project.year.toString() },
    { label: 'Status', value: project.status },
    ...(project.client ? [{ label: 'Client', value: project.client }] : []),
    ...(project.photographer ? [{ label: 'Photography', value: project.photographer }] : []),
  ]

  return (
    <aside className="sticky top-28 flex flex-col gap-6">
      <p className="type-eyebrow text-stone">Project details</p>
      <dl className="flex flex-col gap-5">
        {specs.map(({ label, value }) => (
          <div key={label}>
            <dt className="type-eyebrow text-stone/70 text-[0.625rem] mb-1">{label}</dt>
            <dd className="text-sm text-ink font-light">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

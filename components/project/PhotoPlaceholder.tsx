/** Stand-in for a project photo that hasn't been uploaded yet. Fills its parent. */
export default function PhotoPlaceholder({ label = 'Photographs coming soon' }: { label?: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#E0DCD6]">
      <span className="text-[10px] tracking-[0.22em] uppercase text-[rgba(62,62,61,0.7)]">
        {label}
      </span>
    </div>
  )
}

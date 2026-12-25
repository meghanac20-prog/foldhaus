import { Fragment } from 'react'
import Reveal from '@/components/motion/Reveal'

// ─── Architectural icon system ────────────────────────────────────────────
// Constraints: strokeWidth 1.2, no fills, geometric / grid-aligned, 24×24 vb

// Floor plan — 3 spatial zones divided by interior walls
const IconListen = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="square">
    {/* Perimeter */}
    <rect x="3" y="3" width="18" height="18"/>
    {/* Vertical interior wall — left third */}
    <line x1="10" y1="3" x2="10" y2="13"/>
    {/* Horizontal interior wall — mid height */}
    <line x1="3" y1="13" x2="10" y2="13"/>
  </svg>
)

// Drafting compass — pivot, two splayed legs, crossbar
const IconDraw = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    {/* Pivot point */}
    <circle cx="12" cy="4.5" r="1.2" strokeWidth="1"/>
    {/* Left leg */}
    <line x1="11.1" y1="5.6" x2="6.5" y2="19.5"/>
    {/* Right leg */}
    <line x1="12.9" y1="5.6" x2="17.5" y2="19.5"/>
    {/* Crossbar */}
    <line x1="8.8" y1="13" x2="15.2" y2="13"/>
    {/* Pencil tip — right leg end */}
    <line x1="16.5" y1="18" x2="17.5" y2="19.5"/>
    <line x1="17.5" y1="19.5" x2="18.5" y2="18"/>
  </svg>
)

// Dimension annotation — element + extension lines + 45° architectural ticks
const IconDetail = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    {/* Measured element (wall section block) */}
    <rect x="5" y="11" width="14" height="7" strokeLinejoin="miter"/>
    {/* Dimension line above */}
    <line x1="5" y1="6" x2="19" y2="6"/>
    {/* Extension lines */}
    <line x1="5" y1="9" x2="5" y2="7"/>
    <line x1="19" y1="9" x2="19" y2="7"/>
    {/* 45° architectural tick marks (not arrowheads) */}
    <line x1="4" y1="5" x2="6" y2="7"/>
    <line x1="18" y1="5" x2="20" y2="7"/>
  </svg>
)

// Node triangle — 3 circles in triangle, interconnected
const IconTeam = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    {/* Three nodes */}
    <circle cx="12" cy="4"  r="1.8"/>
    <circle cx="4.5" cy="18" r="1.8"/>
    <circle cx="19.5" cy="18" r="1.8"/>
    {/* Connecting lines (stop at node perimeter) */}
    <line x1="12"  y1="5.8"  x2="5.9"  y2="16.5"/>
    <line x1="12"  y1="5.8"  x2="18.1" y2="16.5"/>
    <line x1="6.3" y1="18"   x2="17.7" y2="18"/>
  </svg>
)

// Structural frame — 3 columns × 2 bays, 2 floor plates
const IconBuild = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="square">
    {/* Ground line */}
    <line x1="2"  y1="21" x2="22" y2="21"/>
    {/* Columns */}
    <line x1="5"  y1="21" x2="5"  y2="6"/>
    <line x1="12" y1="21" x2="12" y2="6"/>
    <line x1="19" y1="21" x2="19" y2="6"/>
    {/* Top beam */}
    <line x1="5"  y1="6"  x2="19" y2="6"/>
    {/* Mid-floor beam */}
    <line x1="5"  y1="13" x2="19" y2="13"/>
  </svg>
)

// Arrow divider between steps (desktop only)
const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

// ─── Step data ────────────────────────────────────────────────────────────
const steps = [
  {
    num: '01',
    label: 'Listen',
    title: 'Brief & Site',
    body: 'We talk, we understand. We do not draw until we know how the space will be lived in.',
    Icon: IconListen,
  },
  {
    num: '02',
    label: 'Draw',
    title: 'Spatial Study',
    body: 'Plans, presentations, concept drawings, 3D and ideation. The space takes shape on paper first.',
    Icon: IconDraw,
  },
  {
    num: '03',
    label: 'Detail',
    title: 'Drawings & Specs',
    body: 'A full set of documents, details, and specifications, with everything needed to begin execution.',
    Icon: IconDetail,
  },
  {
    num: '04',
    label: 'Team',
    title: 'Vendor Onboarding',
    body: 'We select and onboard vendors who match the design intent and can deliver the required quality.',
    Icon: IconTeam,
  },
  {
    num: '05',
    label: 'Build',
    title: 'On Site',
    body: 'Regular site visits to ensure execution quality, detail checks, and alignment, right through to handover.',
    Icon: IconBuild,
  },
]

export default function Approach() {
  return (
    <section id="approach" className="bg-[#141413] py-[140px]" aria-label="Approach">
      <div className="site-container">

        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 mb-[72px]">
          <div className="text-[11px] tracking-[0.22em] uppercase text-[#EADCD8]">— Approach</div>
          <Reveal>
            <h2
              className="font-[family-name:var(--font-display)] font-medium leading-[0.98] tracking-[-0.02em] text-[#F7F7F7]"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
            >
              We don&apos;t rush.{' '}
              <em className="italic text-[#EADCD8]">We refine.</em>
            </h2>
          </Reveal>
        </div>

        {/* Steps — horizontal on desktop, stacked on mobile */}
        <div className="border-t border-white/[0.12] pt-[60px]">
          <div className="flex flex-col lg:flex-row lg:items-start gap-0">
            {steps.map((step, i) => (
              <Fragment key={step.num}>

                {/* Step card */}
                <Reveal delay={i * 0.08} className="flex-1">
                  <div className={`
                    py-[36px] lg:py-0
                    lg:pr-6
                    ${i < steps.length - 1 ? 'border-b border-white/[0.08] lg:border-b-0' : ''}
                  `}>
                    {/* Icon */}
                    <div className="text-[#EADCD8] mb-5">
                      <step.Icon />
                    </div>

                    {/* Step number + label */}
                    <div className="text-[10px] tracking-[0.22em] uppercase text-[#EADCD8]/50 mb-3">
                      {step.num} · {step.label}
                    </div>

                    {/* Title */}
                    <h3 className="font-[family-name:var(--font-display)] font-medium text-[20px] text-[#F7F7F7] mb-3 leading-[1.15]">
                      {step.title}
                    </h3>

                    {/* Body */}
                    <p className="text-[13px] text-white/50 leading-[1.75]">
                      {step.body}
                    </p>
                  </div>
                </Reveal>

                {/* Arrow — desktop only, between steps */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex items-start pt-[2px] px-1 text-white/20 shrink-0">
                    <ArrowRight />
                  </div>
                )}

              </Fragment>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

import Reveal from '@/components/motion/Reveal'

// ─── Architectural icon system ─────────────────────────────────────────────
// strokeWidth 1.2, no fill, grid-aligned — matches Approach section

const IconArchitectural = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="square">
    <rect x="3" y="5" width="18" height="16"/>
    <line x1="3"  y1="11" x2="21" y2="11"/>
    <line x1="3"  y1="17" x2="21" y2="17"/>
    <line x1="9"  y1="5"  x2="9"  y2="11"/>
    <line x1="15" y1="5"  x2="15" y2="11"/>
  </svg>
)

const IconInterior = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <rect x="3"  y="3"  width="18" height="18"/>
    <rect x="8"  y="8"  width="8"  height="8"/>
    <line x1="3"  y1="3"  x2="8"  y2="8"/>
    <line x1="21" y1="3"  x2="16" y2="8"/>
    <line x1="21" y1="21" x2="16" y2="16"/>
    <line x1="3"  y1="21" x2="8"  y2="16"/>
  </svg>
)

const IconConsultation = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <circle cx="12" cy="12" r="8.5"/>
    <line x1="12" y1="3"  x2="12" y2="21"/>
    <line x1="3"  y1="12" x2="21" y2="12"/>
    <circle cx="12" cy="12" r="1.8" strokeWidth="1"/>
  </svg>
)

const IconRenovation = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="square">
    <line x1="2"  y1="21" x2="22" y2="21"/>
    <rect x="3"   y="12" width="8"  height="9"/>
    <rect x="13"  y="5"  width="8"  height="16"/>
    <line x1="11" y1="21" x2="13" y2="21"/>
  </svg>
)

const IconFurniture = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <line x1="6"  y1="4"  x2="6"  y2="13"/>
    <line x1="6"  y1="4"  x2="14" y2="4"/>
    <line x1="14" y1="4"  x2="14" y2="9"/>
    <line x1="5"  y1="13" x2="18" y2="13"/>
    <line x1="7"  y1="13" x2="5"  y2="21"/>
    <line x1="16" y1="13" x2="18" y2="21"/>
    <line x1="6"  y1="17" x2="17" y2="17"/>
  </svg>
)

const IconCreative = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <line x1="3"  y1="9"  x2="21" y2="9"  strokeDasharray="1.5 2"/>
    <line x1="3"  y1="15" x2="21" y2="15" strokeDasharray="1.5 2"/>
    <line x1="12" y1="3"  x2="12" y2="21" strokeDasharray="1.5 2"/>
    <rect x="3" y="3" width="7" height="5"/>
    <line x1="3"  y1="18" x2="18" y2="18"/>
    <line x1="3"  y1="21" x2="14" y2="21"/>
  </svg>
)

// ─── Data ──────────────────────────────────────────────────────────────────
const services = [
  {
    n:    '01',
    name: 'Architectural Solutions',
    desc: 'Full-scope architectural delivery, from spatial planning and concept design to working drawings and on-site execution.',
    Icon: IconArchitectural,
  },
  {
    n:    '02',
    name: 'Interior Solutions',
    desc: 'End-to-end interior architecture, covering planning, design development, drawings, and execution.',
    Icon: IconInterior,
  },
  {
    n:    '03',
    name: 'Design Consultation',
    desc: 'Strategic design without execution. Spatial planning, design direction, drawings, and site input.',
    Icon: IconConsultation,
  },
  {
    n:    '04',
    name: 'Renovation & Restoration',
    desc: 'Sensitive upgrades to existing spaces that preserve proportion, light, and material integrity.',
    Icon: IconRenovation,
  },
  {
    n:    '05',
    name: 'Furniture Design & Styling',
    desc: 'Bespoke furniture and curated sourcing from global and vintage markets.',
    Icon: IconFurniture,
  },
  {
    n:    '06',
    name: 'Creative Direction',
    desc: 'Brand-aligned spatial identity through materiality, typography, and wayfinding systems.',
    Icon: IconCreative,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-[120px] bg-[#F7F7F7]" aria-label="Services">
      <div className="site-container">

        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 mb-[72px]">
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D] mb-4">— Services</div>
            <Reveal>
              <h2
                className="font-[family-name:var(--font-display)] font-medium leading-[0.98] tracking-[-0.02em] text-[#141413] mt-4"
                style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
              >
                What we do,{' '}
                <em className="italic text-[#374D55]">precisely.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-[15px] text-[#3E3E3D] leading-[1.7] max-w-[54ch] lg:pt-12">
              From spatial planning and architectural delivery through to bespoke furniture
              and creative direction. Every service is led from brief to completion with
              precision and care.
            </p>
          </Reveal>
        </div>

        {/* Cards — 3×2 grid, 3D lift on hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06} className="flex">
              <div
                className="group flex flex-col w-full p-[28px] lg:p-6 bg-white cursor-default
                  rounded-[4px]
                  shadow-[0_1px_3px_rgba(20,20,19,0.06),0_4px_14px_rgba(20,20,19,0.07)]
                  hover:shadow-[0_6px_20px_rgba(20,20,19,0.12),0_16px_40px_rgba(20,20,19,0.10)]
                  hover:-translate-y-1.5
                  transition-all duration-300 ease-out"
              >
                {/* Icon + number */}
                <div className="flex items-start justify-between mb-[28px] lg:mb-6">
                  <span className="text-[#141413]/25 group-hover:text-[#374D55] transition-colors duration-300">
                    <s.Icon />
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-[12px] text-[#374D55]/60">
                    {s.n}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-[family-name:var(--font-display)] font-medium leading-[1.15] tracking-[-0.02em] text-[#141413] mb-3"
                  style={{ fontSize: 'clamp(17px, 1.5vw, 21px)' }}
                >
                  {s.name}
                </h3>

                {/* Description */}
                <p className="text-[12.5px] text-[#3E3E3D]/55 leading-[1.75] group-hover:text-[#3E3E3D]/80 transition-colors duration-300">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}

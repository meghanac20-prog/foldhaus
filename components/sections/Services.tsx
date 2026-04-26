'use client'

import { useState } from 'react'
import Reveal from '@/components/motion/Reveal'

const rows = [
  {
    n: '01',
    name: 'Interior Architecture',
    desc: 'Full-service spatial design from concept through to handover, including working drawings and on-site supervision.',
  },
  {
    n: '02',
    name: 'Renovation & Restoration',
    desc: 'Sensitive interventions in existing properties — restoring proportion, light, and material integrity without erasing history.',
  },
  {
    n: '03',
    name: 'Bespoke Joinery & Furniture',
    desc: 'Built-in millwork, freestanding pieces, and hardware designed in-house and fabricated with trusted local makers.',
  },
  {
    n: '04',
    name: 'Art & Object Curation',
    desc: 'Curation of commissioned art, vintage furniture, and ceramics for private clients and hospitality interiors.',
  },
  {
    n: '05',
    name: 'Creative Direction',
    desc: 'Brand-aligned spatial identity for retail, hospitality, and cultural institutions — materiality, typography, and wayfinding in concert.',
  },
]

export default function Services() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="services" className="py-[120px] bg-[#F7F7F7]" aria-label="Services">
      <div className="mx-auto max-w-[1440px] px-8 md:px-14">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 mb-[72px]">
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D] mb-4">— Services</div>
            <Reveal>
              <h2
                className="font-[family-name:var(--font-display)] font-normal leading-[0.98] tracking-[-0.02em] text-[#141413] mt-4"
                style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
              >
                What we do,{' '}
                <em className="italic text-[#374D55]">precisely.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-[15px] text-[#3E3E3D] leading-[1.7] max-w-[54ch] lg:pt-12">
              From spatial planning and interior architecture through to bespoke joinery and
              creative direction — delivered concept-to-execution with a focus on build
              quality and material precision.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-[#141413]">
          {rows.map((r) => (
            <div
              key={r.n}
              className={`grid grid-cols-[64px_1.2fr_2fr_40px] gap-8 items-center py-8 border-b border-[rgba(20,20,19,0.14)] cursor-pointer transition-all duration-300 ${
                hovered === r.n ? 'bg-[#E0DCD6] px-6' : 'px-0'
              }`}
              onMouseEnter={() => setHovered(r.n)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="font-[family-name:var(--font-display)] text-[18px] text-[#374D55]">{r.n}</span>
              <h3 className="font-[family-name:var(--font-display)] font-normal text-[28px] md:text-[32px] text-[#141413]">{r.name}</h3>
              <p className="hidden md:block text-[13px] text-[#3E3E3D] leading-[1.6] max-w-[46ch]">{r.desc}</p>
              <span className={`text-[22px] text-[#3E3E3D] justify-self-end transition-transform duration-300 ${hovered === r.n ? 'translate-x-2 text-[#141413]' : ''}`}>
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

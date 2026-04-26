import Reveal from '@/components/motion/Reveal'

const steps = [
  {
    k: '01 · Listen',
    title: 'Brief & site',
    body: 'Two visits, three conversations, one memo. We do not draw until we understand how the room will be lived in.',
  },
  {
    k: '02 · Draw',
    title: 'Spatial study',
    body: 'Plans, sections, physical models. Material samples ordered before finishes are specified.',
  },
  {
    k: '03 · Detail',
    title: 'Drawings & joinery',
    body: 'Full-package documentation: millwork, lighting, hardware, bespoke furniture — every element resolved before the contractor arrives.',
  },
  {
    k: '04 · Build',
    title: 'On-site with trades',
    body: 'Weekly site visits through to completion. Hand-off includes a care manual and a check-in schedule.',
  },
]

export default function Approach() {
  return (
    <section id="approach" className="bg-[#141413] py-[140px]" aria-label="Method">
      <div className="mx-auto max-w-[1440px] px-8 md:px-14">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 mb-[72px]">
          <div className="text-[11px] tracking-[0.22em] uppercase text-[#EADCD8]">— Method</div>
          <Reveal>
            <h2
              className="font-[family-name:var(--font-display)] font-normal leading-[0.98] tracking-[-0.02em] text-[#F7F7F7]"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
            >
              A slow,{' '}
              <em className="italic text-[#EADCD8]">deliberate</em>{' '}
              way of working.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[rgba(247,247,247,0.2)]">
          {steps.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.08}>
              <div className="py-10 pr-6 border-r border-[rgba(247,247,247,0.2)] last:border-r-0">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[#EADCD8] mb-7">{s.k}</div>
                <h3 className="font-[family-name:var(--font-display)] font-normal text-[26px] text-[#F7F7F7] mb-3">{s.title}</h3>
                <p className="text-[13px] text-[rgba(247,247,247,0.6)] leading-[1.7]">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

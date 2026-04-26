'use client'

import Reveal from '@/components/motion/Reveal'
import { useScrollTypewriter } from '@/lib/hooks/useScrollTypewriter'

const pillars = [
  {
    n: '01',
    title: 'Material honesty',
    body: 'We work with materials the way they are — left legible, allowed to age, never dressed up to mimic something else.',
  },
  {
    n: '02',
    title: 'Architectural scale',
    body: 'Before designing exteriors, we start from inside and go outwards, starting from you, your activity and lifestyle; everything else follows.',
  },
  {
    n: '03',
    title: 'Made to last',
    body: 'Every joinery drawing, every handle, every threshold is built to outlive the trend cycle. Projects are designed to stay timeless.',
  },
]

const TYPED_WORD = 'restraint, proportion, and light.'

export default function Philosophy() {
  const { sectionRef, displayed, done, cursorOn } = useScrollTypewriter(TYPED_WORD, { speed: 130 })

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="bg-[#E0DCD6] py-[140px]"
      aria-label="Philosophy"
    >
      <div className="mx-auto max-w-[1440px] px-8 md:px-14">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 mb-[72px]">
          <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D]">— Philosophy</div>
          <Reveal y={0}>
            <h2
              className="font-[family-name:var(--font-display)] font-normal leading-[0.98] tracking-[-0.02em] text-[#141413]"
              style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
            >
              Spaces shaped by{' '}
              <em className="italic text-[#374D55]">
                <span className="relative inline-block">
                  <span aria-hidden className="invisible">{TYPED_WORD}</span>
                  <span className="absolute left-0 top-0 whitespace-nowrap" aria-live="polite">
                    {displayed}
                    {!done && (
                      <span
                        aria-hidden
                        style={{
                          display: 'inline-block', width: '2px', height: '0.72em',
                          background: '#374D55', marginLeft: '2px',
                          verticalAlign: 'middle',
                          opacity: cursorOn ? 1 : 0, transition: 'opacity 60ms',
                        }}
                      />
                    )}
                  </span>
                </span>
              </em>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map(({ n, title, body }, i) => (
            <Reveal key={n} delay={i * 0.1}>
              <div>
                <div className="font-[family-name:var(--font-display)] text-[40px] text-[#374D55] leading-none mb-5">{n}</div>
                <h3 className="font-[family-name:var(--font-display)] font-normal text-[28px] text-[#141413] mb-4">{title}</h3>
                <p className="text-sm text-[#3E3E3D] leading-[1.7] max-w-[32ch]">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

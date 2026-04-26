'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'

// ─── Carousel ────────────────────────────────────────────────────────────────
// Upload dimensions: 1920 × 800 px, JPG at 85% quality
// Place files in:   public/images/hero/
const SLIDES = [
  {
    // ── Pic 1 ── replace src with '/images/hero/pic-1.jpg' after upload
    src:     'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777203041/ChatGPT_Image_Apr_24_2026_08_16_44_PM_bbliuc.webp',
    alt:     'A light-filled interior — Foldhaus',
  },
  {
    // ── Pic 2 ── replace src with '/images/hero/pic-2.jpg' after upload
    src:     'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777203041/ChatGPT_Image_Apr_24_2026_08_14_13_PM_fdc9o5.webp',
    alt:     'A curated living space — Foldhaus',
  },
  {
    // ── Pic 3 ── replace src with '/images/hero/pic-3.jpg' after upload
    src:     'https://res.cloudinary.com/dqzb9rz3v/image/upload/v1777203039/ChatGPT_Image_Apr_24_2026_07_33_01_PM_zr7qlv.webp',
    alt:     'A refined hospitality environment — Foldhaus',
  },
] as const

const SLIDE_MS = 3000

// ─── Typewriter ──────────────────────────────────────────────────────────────
const WORDS     = ['corner', 'room', 'inch'] as const
const TYPE_MS   = 50
const DELETE_MS = 30
const PAUSE_MS  = 900
const BLINK_MS  = 530

function useTypewriter(words: readonly string[]) {
  const [display,  setDisplay]  = useState('')
  const [cursorOn, setCursorOn] = useState(true)

  useEffect(() => {
    const s = { idx: 0, text: '', deleting: false }
    let tid: ReturnType<typeof setTimeout>

    const tick = () => {
      const target = words[s.idx]
      if (!s.deleting) {
        if (s.text.length < target.length) {
          s.text = target.slice(0, s.text.length + 1)
          setDisplay(s.text)
          tid = setTimeout(tick, TYPE_MS)
        } else {
          tid = setTimeout(() => { s.deleting = true; tick() }, PAUSE_MS)
        }
      } else {
        if (s.text.length > 0) {
          s.text = s.text.slice(0, -1)
          setDisplay(s.text)
          tid = setTimeout(tick, DELETE_MS)
        } else {
          s.idx = (s.idx + 1) % words.length
          s.deleting = false
          tid = setTimeout(tick, TYPE_MS)
        }
      }
    }

    tid = setTimeout(tick, 500)
    const blinkId = setInterval(() => setCursorOn(v => !v), BLINK_MS)
    return () => { clearTimeout(tid); clearInterval(blinkId) }
  }, [words])

  return { display, cursorOn }
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Hero() {
  const { display, cursorOn } = useTypewriter(WORDS)
  const [active, setActive]   = useState(0)

  useEffect(() => {
    const tid = setTimeout(
      () => setActive(i => (i + 1) % SLIDES.length),
      SLIDE_MS,
    )
    return () => clearTimeout(tid)
  }, [active])

  return (
    <section id="hero" className="bg-[#F7F7F7]" aria-label="Hero">
      <div className="px-8 md:px-14 pt-[168px] pb-24">

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-start gap-16">

          {/* LEFT */}
          <div>
            <motion.p
              className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            >
              Architecture &amp; Interior Design · Hyderabad, India
            </motion.p>

            <motion.h1
              className="mt-4 font-[family-name:var(--font-display)] font-light leading-[1.05] tracking-[-0.025em] text-[#141413]"
              style={{ fontSize: 'clamp(40px, 5.5vw, 88px)' }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Sculpting every<br />
              <em className="text-[#4A6070]">
                {display || ' '}
                <span
                  aria-hidden
                  style={{
                    display: 'inline-block', width: '2px', height: '0.72em',
                    background: '#4A6070', marginLeft: '2px',
                    verticalAlign: 'middle',
                    opacity: cursorOn ? 1 : 0, transition: 'opacity 60ms',
                  }}
                />
              </em>
            </motion.h1>
          </div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.38, ease: 'easeOut' }}
          >
            <p className="mt-8 lg:mt-0 text-[15px] text-[#3E3E3D] leading-[1.72]">
              <strong className="font-black">Foldhaus</strong> is a Hyderabad-based architecture and interior design studio
              specializing in high-end residential, hospitality, and commercial
              environments. The studio delivers concept-to-execution solutions with
              a strong focus on spatial clarity, material precision, and build
              quality—creating spaces that are both functionally efficient and
              visually enduring.
            </p>

            <div className="mt-10 flex items-start gap-10">
              {([
                { label: 'Projects', value: '15+' },
                { label: 'Est.',     value: '2024' },
                { label: 'Cities',   value: '04'   },
              ] as const).map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-2">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#3E3E3D]">{label}</span>
                  <span
                    className="font-[family-name:var(--font-display)] text-[#141413] tracking-[-0.01em] leading-none"
                    style={{ fontSize: 'clamp(28px, 2.5vw, 40px)' }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Carousel */}
        <motion.div
          className="mt-16 relative overflow-hidden bg-[#E0DCD6]"
          style={{ height: 'clamp(400px, 42vw, 600px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.65, ease: 'easeOut' }}
        >
          {SLIDES.map((slide, i) => (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              quality={90}
              className="object-cover transition-opacity duration-700"
              style={{ opacity: i === active ? 1 : 0 }}
              sizes="100vw"
            />
          ))}

          <div className="absolute bottom-0 left-0 right-0 h-14 flex items-center justify-between px-6 border-t border-white/15">
            <span className="flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase text-white/70">
              <span className="font-[family-name:var(--font-display)] text-[13px]">
                {SLIDES[active].label}
              </span>
              {SLIDES[active].caption}
            </span>
            <div className="flex items-center gap-3">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActive(i)}
                  className="block transition-all duration-300"
                  style={{
                    width:      i === active ? '20px' : '6px',
                    height:     '2px',
                    background: i === active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)',
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

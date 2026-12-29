'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const testimonials = [
  {
    q: "They held the brief until it became exactly the home we hadn't yet learned to describe.",
    by: 'Twin Courtyard House, Hyderabad',
  },
  {
    q: "Thank you so much Meghana, for the amazing work on our interiors. Every corner looks so thoughtful and cohesive. It's even better than we imagined. Truly grateful for your creativity and effort!",
    by: "Ram Gade's Residence, BNR Hills",
  },
  {
    q: "The restraint is what you notice first, and then what you stop noticing entirely. It just feels right.",
    by: "Surya's Residence, Hyderabad",
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % testimonials.length), 7000)
    return () => clearInterval(t)
  }, [])

  const current = testimonials[i]

  return (
    <section className="py-[140px] px-[24px] md:px-14 bg-[#F7F7F7]" aria-label="Testimonials">
      <div className="mx-auto max-w-[1000px] text-center">

        <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D] mb-[24px] lg:mb-7">
          — From clients
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote
              className="font-[family-name:var(--font-display)] font-light leading-[1.15] tracking-[-0.01em] text-[#141413] mb-10"
              style={{ fontSize: 'clamp(28px, 4.5vw, 52px)' }}
            >
              &ldquo;
              {current.q.includes('.') ? (
                <>
                  {current.q.split('.')[0]}
                  <em className="italic text-[#374D55]">
                    .{current.q.split('.').slice(1).join('.')}
                  </em>
                </>
              ) : (
                current.q
              )}
              &rdquo;
            </blockquote>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D]">{current.by}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2 justify-center mt-[32px] lg:mt-8">
          {testimonials.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Testimonial ${k + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                k === i
                  ? 'w-6 bg-[#141413]'
                  : 'w-1.5 bg-[rgba(20,20,19,0.2)] hover:bg-[rgba(20,20,19,0.4)]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

// Project progress bar: teal fill with drifting light dots and a soft glow sweeping across it.
// Fills from 0 to `value` (and counts up) the first time it scrolls into view.
export default function ProjectProgress({ value }: { value: number }) {
  const target = Math.max(0, Math.min(100, value))
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduceMotion = useReducedMotion()
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => setAnimated(v),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, target])

  const shown = reduceMotion ? target : animated

  return (
    <div ref={ref} className="flex w-full items-center justify-center gap-[16px]">
      <div
        role="progressbar"
        aria-label="Project progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={target}
        className="relative h-[12px] w-[min(420px,55vw)] overflow-hidden rounded-full border border-[rgba(20,20,19,0.22)]"
        style={{
          // remaining work: fine diagonal hatching on the page colour
          background:
            'repeating-linear-gradient(-45deg, rgba(62,62,61,0.22) 0 1px, transparent 1px 5px), #F7F7F7',
        }}
      >
        <div
          className="absolute inset-y-0 left-0 overflow-hidden rounded-full"
          style={{
            width: `${shown}%`,
            background: 'linear-gradient(90deg, #2B3D44 0%, #374D55 55%, #4A6070 100%)',
          }}
        >
          <span aria-hidden className="pp-dots pp-dots-a absolute inset-0" />
          <span aria-hidden className="pp-dots pp-dots-b absolute inset-0" />
          <span aria-hidden className="pp-glow absolute inset-y-0 w-[28%]" />
        </div>
      </div>

      <div className="shrink-0 whitespace-nowrap text-left leading-none">
        <div className="text-[13px] font-semibold tabular-nums text-[#141413]">{Math.round(shown)}%</div>
        <div className="mt-[4px] text-[9px] tracking-[0.2em] uppercase text-[#3E3E3D]">Project progress</div>
      </div>

      <style>{`
        .pp-dots { background-repeat: repeat-x; background-position: 0 50%; }
        .pp-dots-a {
          background-image: radial-gradient(circle, rgba(234,220,216,0.9) 0 1px, transparent 1.6px);
          background-size: 12px 100%;
          animation: pp-drift-a 1.4s linear infinite;
        }
        .pp-dots-b {
          background-image: radial-gradient(circle, rgba(234,220,216,0.55) 0 1.5px, transparent 2.2px);
          background-size: 31px 100%;
          animation: pp-drift-b 2.6s linear infinite;
          opacity: 0.8;
        }
        .pp-glow {
          left: -28%;
          background: radial-gradient(ellipse at center, rgba(234,220,216,0.55) 0%, rgba(234,220,216,0) 70%);
          animation: pp-sweep 2.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }
        @keyframes pp-drift-a { from { background-position-x: 0; } to { background-position-x: 12px; } }
        @keyframes pp-drift-b { from { background-position-x: 0; } to { background-position-x: 31px; } }
        @keyframes pp-sweep { from { left: -28%; } to { left: 100%; } }
        @media (prefers-reduced-motion: reduce) {
          .pp-dots-a, .pp-dots-b, .pp-glow { animation: none; }
          .pp-glow { display: none; }
        }
      `}</style>
    </div>
  )
}

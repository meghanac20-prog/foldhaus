'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

// Project progress bar.
//  - Ongoing:   teal fill, light dots drifting left to right, a glow sweeping across.
//  - Completed: (100) bronze fill, dots bobbing up and down, a glow breathing in place.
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
  const completed = target >= 100
  const label = completed ? 'Project completed' : 'Project progress'

  return (
    // The bar itself is centred on the page. Wide screens: equal side columns with
    // the label in the right one. Narrow screens: label centred under the bar.
    <div
      ref={ref}
      className="grid w-full justify-items-center gap-[14px] min-[900px]:grid-cols-[1fr_auto_1fr] min-[900px]:items-center min-[900px]:gap-[16px]"
    >
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={target}
        className="relative h-[12px] w-[min(420px,72vw)] overflow-hidden min-[900px]:col-start-2 rounded-full border border-[rgba(20,20,19,0.22)]"
        style={{
          // remaining work: plain page colour
          background: '#F7F7F7',
        }}
      >
        <div
          className="absolute inset-y-0 left-0 overflow-hidden rounded-full"
          style={{
            width: `${shown}%`,
            background: completed
              ? 'linear-gradient(90deg, #6B4F38 0%, #8A6848 55%, #A58260 100%)'
              : 'linear-gradient(90deg, #2B3D44 0%, #374D55 55%, #4A6070 100%)',
          }}
        >
          {completed ? (
            <>
              <span aria-hidden className="pp-dots pp-bob-a absolute inset-0" />
              <span aria-hidden className="pp-dots pp-bob-b absolute inset-0" />
              <span aria-hidden className="pp-dots pp-bob-c absolute inset-0" />
              <span aria-hidden className="pp-breathe absolute inset-y-0 left-[20%] w-[60%]" />
            </>
          ) : (
            <>
              <span aria-hidden className="pp-dots pp-dots-a absolute inset-0" />
              <span aria-hidden className="pp-dots pp-dots-b absolute inset-0" />
              <span aria-hidden className="pp-glow absolute inset-y-0 w-[28%]" />
            </>
          )}
        </div>
      </div>

      <div className="whitespace-nowrap text-center leading-none min-[900px]:justify-self-start min-[900px]:text-left">
        <div className="text-[13px] font-semibold tabular-nums text-[#141413]">{Math.round(shown)}%</div>
        <div className="mt-[4px] text-[9px] tracking-[0.2em] uppercase text-[#3E3E3D]">{label}</div>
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
        /* Completed: neighbouring dots (a, b) bob in opposite directions */
        .pp-bob-a, .pp-bob-b {
          background-image: radial-gradient(circle, rgba(247,240,236,0.95) 0 1px, transparent 1.6px);
          background-size: 24px 100%;
          animation: pp-bob 1.1s ease-in-out infinite alternate;
        }
        .pp-bob-b { background-position-x: 12px; animation-direction: alternate-reverse; }
        .pp-bob-c {
          background-image: radial-gradient(circle, rgba(247,240,236,0.5) 0 1.5px, transparent 2.2px);
          background-size: 31px 100%;
          animation: pp-bob-soft 1.7s ease-in-out infinite alternate;
        }
        .pp-breathe {
          background: radial-gradient(ellipse at center, rgba(247,240,236,0.4) 0%, rgba(247,240,236,0) 70%);
          animation: pp-breathe 2.4s ease-in-out infinite alternate;
        }
        @keyframes pp-bob { from { transform: translateY(-3px); } to { transform: translateY(3px); } }
        @keyframes pp-bob-soft { from { transform: translateY(2.4px); } to { transform: translateY(-2.4px); } }
        @keyframes pp-breathe { from { opacity: 0.25; } to { opacity: 1; } }
        @keyframes pp-drift-a { from { background-position-x: 0; } to { background-position-x: 12px; } }
        @keyframes pp-drift-b { from { background-position-x: 0; } to { background-position-x: 31px; } }
        @keyframes pp-sweep { from { left: -28%; } to { left: 100%; } }
        @media (prefers-reduced-motion: reduce) {
          .pp-dots, .pp-glow, .pp-breathe { animation: none; }
          .pp-glow { display: none; }
        }
      `}</style>
    </div>
  )
}

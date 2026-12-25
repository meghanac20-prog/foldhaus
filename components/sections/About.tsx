import Image from 'next/image'
import { studioMeta } from '@/lib/data/studio'
import Reveal from '@/components/motion/Reveal'

export default function About() {
  return (
    <section id="about" className="py-[120px] bg-[#F7F7F7]" aria-label="About">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-center">

          <Reveal>
            <div className="aspect-[4/5] relative overflow-hidden bg-[#E0DCD6]">
              <Image
                src={studioMeta.founderImage}
                alt={`${studioMeta.founderName}, founder of Foldhaus`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div>
              <div className="text-[11px] tracking-[0.22em] uppercase text-[#3E3E3D] mb-[20px] lg:mb-6">— About</div>
              <h2
                className="font-[family-name:var(--font-display)] font-medium leading-[0.98] tracking-[-0.02em] text-[#141413] mb-[28px] lg:mb-7"
                style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
              >
                One principal.{' '}
                <em className="italic text-[#374D55]">One vision.</em>{' '}
                Every corner.
              </h2>
              <p className="text-[15px] text-[#3E3E3D] leading-[1.75] max-w-[52ch]">
                {studioMeta.founderBio[0]}
              </p>
              <div className="mt-10 font-[family-name:var(--font-display)] italic text-[26px] text-[#141413]">
                {studioMeta.founderName}
              </div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-[#3E3E3D] mt-1.5">
                {studioMeta.founderTitle}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

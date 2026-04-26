import Reveal from '@/components/motion/Reveal'

export default function Contact() {
  return (
    <section id="contact" className="bg-[#374D55] py-[140px] px-8 md:px-14" aria-label="Contact">
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-[72px] items-end">

        <Reveal>
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#EADCD8] mb-7">— Enquiries</div>
            <h2
              className="font-[family-name:var(--font-display)] font-light leading-[0.98] tracking-[-0.02em] text-[#F7F7F7]"
              style={{ fontSize: 'clamp(44px, 6vw, 96px)' }}
            >
              Start a{' '}
              <em className="italic text-[#EADCD8]">conversation.</em>
            </h2>
            <p className="mt-8 text-[15px] text-[rgba(247,247,247,0.7)] leading-[1.7] max-w-[42ch]">
              We work across high-end residential, hospitality, and commercial
              environments — delivering concept-to-execution with a focus on spatial
              clarity, material precision, and build quality.
            </p>

            <div
              className="mt-14 pt-8 border-t border-[rgba(247,247,247,0.2)] grid grid-cols-2 gap-8"
              style={{ maxWidth: 420 }}
            >
              <div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-[#EADCD8] mb-2">Studio</div>
                <div className="text-sm text-[#F7F7F7] leading-[1.7]">
                  Hyderabad, Telangana<br />India — 500 034
                </div>
              </div>
              <div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-[#EADCD8] mb-2">Contact</div>
                <div className="text-sm text-[#F7F7F7] leading-[1.7]">
                  foldhausdesign@gmail.com<br />+91 63022 16373<br />Mon — Sat, 10—18
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href="mailto:foldhausdesign@gmail.com"
            className="group flex items-center justify-between bg-[#F7F7F7] text-[#141413] px-7 py-5 hover:bg-[#EADCD8] transition-colors duration-300 text-[11px] tracking-[0.22em] uppercase"
          >
            <span>Book a consultation</span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

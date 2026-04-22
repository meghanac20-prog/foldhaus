import type { Metadata } from 'next'
import Reveal from '@/components/motion/Reveal'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Book a Consultation',
  description:
    'Book a consultation with Foldhaus. Tell us about your project and we will be in touch within two working days.',
}

export default function ContactPage() {
  return (
    <div className="pt-32 md:pt-48 pb-24 md:pb-32 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-16 lg:gap-24">
        {/* Left — intro */}
        <Reveal>
          <div className="flex flex-col gap-10">
            <div>
              <p className="type-eyebrow text-stone mb-4">Get in touch</p>
              <h1 className="type-display text-5xl md:text-7xl text-ink leading-none">
                book a
                <br />
                consultation.
              </h1>
            </div>

            <p className="text-sm text-ink/70 font-light leading-[1.9] max-w-md">
              We take on a limited number of projects each year to ensure every commission receives
              the focus it deserves. Tell us about your brief — we&apos;ll respond within two
              working days.
            </p>

            <div className="flex flex-col gap-4 pt-6 border-t border-mist">
              <p className="type-eyebrow text-stone/70">Direct contact</p>
              <a
                href="tel:+916302216373"
                className="text-sm text-ink hover:text-stone transition-colors duration-200 font-light"
              >
                +91 63022 16373
              </a>
              <a
                href="mailto:foldhausdesign@gmail.com"
                className="text-sm text-ink hover:text-stone transition-colors duration-200 font-light"
              >
                foldhausdesign@gmail.com
              </a>
              <p className="text-sm text-stone/60 font-light">Hyderabad, Telangana, India</p>
            </div>
          </div>
        </Reveal>

        {/* Right — form */}
        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  )
}

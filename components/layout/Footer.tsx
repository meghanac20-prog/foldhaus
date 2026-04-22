import Link from 'next/link'
import Image from 'next/image'

const links = [
  { label: 'Projects', href: '/projects' },
  { label: 'About Us', href: '/studio' },
  { label: 'Our Approach', href: '/approach' },
  { label: 'Book a Consultation', href: '/contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16 md:mb-24">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" aria-label="Foldhaus — home" className="inline-block mb-4">
              <Image
                src="/logo.svg"
                alt="Foldhaus"
                width={220}
                height={60}
                className="h-5 md:h-6 w-auto brightness-0 invert"
              />
            </Link>
            <p className="type-eyebrow text-stone mb-8">sculpting every corner.</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 type-eyebrow text-bone border border-bone/30 px-6 py-3 hover:bg-bone hover:text-ink transition-colors duration-300"
            >
              Book a consultation
              <span aria-hidden>→</span>
            </Link>
          </div>

          {/* Contact details */}
          <div className="flex flex-col gap-4">
            <p className="type-eyebrow text-stone mb-2">Get in touch</p>
            <a
              href="tel:+916302216373"
              className="text-sm text-bone/80 hover:text-bone transition-colors duration-200"
            >
              +91 63022 16373
            </a>
            <a
              href="mailto:foldhausdesign@gmail.com"
              className="text-sm text-bone/80 hover:text-bone transition-colors duration-200"
            >
              foldhausdesign@gmail.com
            </a>
            <p className="text-sm text-bone/50">Hyderabad, Telangana, India</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-bone/10">
          <nav className="flex flex-wrap items-center gap-6 md:gap-8" aria-label="Footer navigation">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="type-eyebrow text-stone hover:text-bone transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-stone/60 shrink-0">
            © {year} Foldhaus Design Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

import Link from 'next/link'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#141413] text-[#F7F7F7]">
      <div className="mx-auto max-w-[1440px] px-8 md:px-14 pt-20 pb-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-14 pb-14 border-b border-[rgba(247,247,247,0.15)]">

          {/* Brand */}
          <div>
            <div className="font-[family-name:var(--font-display)] text-[44px] leading-none tracking-[-0.02em]">
              foldhaus<span className="text-[#EADCD8]">.</span>
            </div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-[rgba(247,247,247,0.5)] mt-2">
              Sculpting every corner.
            </div>
            <p className="mt-8 text-[13px] leading-[1.7] text-[rgba(247,247,247,0.6)] max-w-[36ch]">
              Interior architecture and spatial design for high-end residential,
              hospitality, and commercial environments. Hyderabad, India.
            </p>
          </div>

          {/* Studio */}
          <div>
            <h4 className="text-[11px] tracking-[0.22em] uppercase font-medium text-[rgba(247,247,247,0.5)] mb-5">
              Studio
            </h4>
            <nav className="flex flex-col gap-0.5">
              {[
                { label: 'About Us',            href: '#about'    },
                { label: 'Our Approach',         href: '#approach' },
                { label: 'Start a Conversation', href: '#contact'  },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[13px] leading-[2] text-[#F7F7F7] hover:text-[#EADCD8] transition-colors duration-200"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Practice */}
          <div>
            <h4 className="text-[11px] tracking-[0.22em] uppercase font-medium text-[rgba(247,247,247,0.5)] mb-5">
              Practice
            </h4>
            <nav className="flex flex-col gap-0.5">
              {[
                { label: 'Projects',    href: '#projects'  },
                { label: 'Services',    href: '#services'  },
                { label: 'Philosophy',  href: '#philosophy'},
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[13px] leading-[2] text-[#F7F7F7] hover:text-[#EADCD8] transition-colors duration-200"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] tracking-[0.22em] uppercase font-medium text-[rgba(247,247,247,0.5)] mb-5">
              Get in touch
            </h4>
            <div className="flex flex-col gap-0.5">
              <a
                href="tel:+916302216373"
                className="text-[13px] leading-[2] text-[#F7F7F7] hover:text-[#EADCD8] transition-colors duration-200"
              >
                +91 63022 16373
              </a>
              <a
                href="mailto:foldhausdesign@gmail.com"
                className="text-[13px] leading-[2] text-[#F7F7F7] hover:text-[#EADCD8] transition-colors duration-200"
              >
                foldhausdesign@gmail.com
              </a>
              <p className="text-[13px] leading-[2] text-[rgba(247,247,247,0.5)]">
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 text-[11px] tracking-[0.15em] uppercase text-[rgba(247,247,247,0.5)]">
          <span>© {year} Foldhaus Design Studio. All rights reserved.</span>
          <span>Hyderabad, India</span>
        </div>
      </div>
    </footer>
  )
}

import Link from 'next/link'
import Image from 'next/image'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#141413] text-[#F7F7F7]">
      <div className="mx-auto max-w-[1440px] px-[24px] md:px-14 pt-[64px] md:pt-20 pb-10">

        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-[24px] gap-y-[44px] md:gap-14 pb-[44px] md:pb-14 border-b border-[rgba(247,247,247,0.15)]">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Image
              src="/footer_logo.svg"
              alt="Foldhaus"
              width={400}
              height={400}
              className="h-[150px] w-[150px] md:h-56 md:w-56 object-contain"
            />
            <p className="mt-[20px] lg:mt-8 text-[13px] leading-[1.7] text-[rgba(247,247,247,0.6)] max-w-[36ch]">
              Interior architecture and spatial design for high-end residential,
              hospitality, and commercial environments. Hyderabad, India.
            </p>
          </div>

          {/* Studio */}
          <div>
            <h4 className="text-[11px] tracking-[0.22em] uppercase font-medium text-[rgba(247,247,247,0.5)] mb-[16px] lg:mb-5">
              Studio
            </h4>
            <nav className="flex flex-col gap-0.5">
              {[
                { label: 'About Us',            href: '/#about'    },
                { label: 'Our Approach',         href: '/#approach' },
                { label: 'Start a Conversation', href: '/#contact'  },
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
            <h4 className="text-[11px] tracking-[0.22em] uppercase font-medium text-[rgba(247,247,247,0.5)] mb-[16px] lg:mb-5">
              Practice
            </h4>
            <nav className="flex flex-col gap-0.5">
              {[
                { label: 'Projects',    href: '/#projects'  },
                { label: 'Services',    href: '/#services'  },
                { label: 'Philosophy',  href: '/#philosophy'},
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
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-[11px] tracking-[0.22em] uppercase font-medium text-[rgba(247,247,247,0.5)] mb-[16px] lg:mb-5">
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

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[10px] md:gap-4 pt-[24px] lg:pt-8 text-[11px] tracking-[0.15em] uppercase text-[rgba(247,247,247,0.5)]">
          <span>© {year} Foldhaus Design Studio. All rights reserved.</span>
          <span>Hyderabad, India</span>
        </div>
      </div>
    </footer>
  )
}

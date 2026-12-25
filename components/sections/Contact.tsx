'use client'

import { useState } from 'react'
import Reveal from '@/components/motion/Reveal'
import { isValidPhone } from '@/lib/utils'

type Status = 'idle' | 'loading' | 'success' | 'error'

// Enquiries are emailed via Web3Forms to the address this key was created for.
// The key is public by design — it can only ever send to that one address.
// To change the recipient, create a new key at web3forms.com and replace it here.
const WEB3FORMS_ACCESS_KEY = '7c7601e9-3bc7-4f64-8b86-16e5bba594d2'

// Fallback contact shown if sending fails
const STUDIO_PHONE = '+916302216373'

// Shared input class — base styles applied to all fields
const inputBase = [
  'w-full bg-white/[0.06] border border-white/20',
  'px-[18px] lg:px-5 text-[15px] text-[#F7F7F7] placeholder:text-white/35',
  'rounded-[6px] outline-none',
  'transition-colors duration-200',
  'focus:bg-white/[0.09] focus:border-white/50',
].join(' ')

export default function Contact() {
  const [name,        setName]        = useState('')
  const [phone,       setPhone]       = useState('')
  const [requirement, setRequirement] = useState('')
  const [honey,       setHoney]       = useState('')
  const [errors,      setErrors]      = useState<{ name?: string; phone?: string }>({})
  const [status,      setStatus]      = useState<Status>('idle')

  const validate = () => {
    const errs: typeof errors = {}
    if (name.trim().length < 2)  errs.name  = 'Please enter your name'
    if (!phone.trim())              errs.phone = 'Please enter your phone number'
    else if (!isValidPhone(phone))  errs.phone = 'Please enter a valid phone number'
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})

    // Honeypot filled → it's a bot. Pretend it worked, send nothing.
    if (honey) { setStatus('success'); return }

    setStatus('loading')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body:    JSON.stringify({
          access_key:  WEB3FORMS_ACCESS_KEY,
          subject:     'New Lead — Foldhaus Website',
          from_name:   'Foldhaus Website',
          Name:        name.trim(),
          Phone:       phone.trim(),
          Requirement: requirement.trim() || '—',
        }),
      })
      const data = await res.json().catch(() => null)
      // Only show success when Web3Forms confirms the email was sent
      if (!res.ok || !data?.success) throw new Error(data?.message ?? `HTTP ${res.status}`)
      setStatus('success')
    } catch (err) {
      console.error('Enquiry failed to send:', err)
      setStatus('error')
    }
  }

  // Pre-filled WhatsApp message, offered if sending fails
  const whatsappHref = `https://wa.me/${STUDIO_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(
    [
      "Hi Foldhaus, I'd like to book a consultation.",
      name.trim()        && `Name: ${name.trim()}`,
      phone.trim()       && `Phone: ${phone.trim()}`,
      requirement.trim() && `Requirement: ${requirement.trim()}`,
    ].filter(Boolean).join('\n'),
  )}`

  return (
    <section id="contact" className="bg-[#374D55] py-[140px]" aria-label="Contact">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-[56px] lg:gap-[80px] items-start">

          {/* ── Left — heading + studio info ── */}
          <Reveal>
            <div>
              <div className="text-[11px] tracking-[0.22em] uppercase text-[#EADCD8] mb-[24px] lg:mb-7">
                — Enquiries
              </div>

              <h2
                className="font-[family-name:var(--font-display)] font-medium leading-[0.98] tracking-[-0.02em] text-[#F7F7F7]"
                style={{ fontSize: 'clamp(44px, 6vw, 96px)' }}
              >
                Start a{' '}
                <em className="italic text-[#EADCD8]">conversation.</em>
              </h2>

              <p className="mt-[20px] lg:mt-8 text-[15px] text-white/60 leading-[1.72] max-w-[38ch]">
                Drop in your details and our founder will reach out to you for a
                1-on-1 consultation.
              </p>

              {/* Laptop: studio info sits under the heading */}
              <StudioInfo className="hidden lg:grid lg:mt-14 lg:pt-8 lg:grid-cols-2 lg:gap-8" />
            </div>
          </Reveal>

          {/* ── Right — form or success state ── */}
          <Reveal delay={0.15}>
            {status === 'success' ? (
              // Success state
              <div className="flex flex-col justify-center min-h-[320px]">
                <p
                  className="font-[family-name:var(--font-display)] font-medium text-[#F7F7F7] leading-[1.1] tracking-[-0.01em]"
                  style={{ fontSize: 'clamp(28px, 3vw, 42px)' }}
                >
                  We&apos;ll reach out shortly.
                </p>
                <p className="mt-4 text-sm text-white/50">
                  Thank you for getting in touch.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

                {/* Honeypot — invisible to humans, filled by bots */}
                <input
                  type="text"
                  name="_honey"
                  value={honey}
                  onChange={e => setHoney(e.target.value)}
                  tabIndex={-1}
                  aria-hidden="true"
                  style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', height: 0 }}
                />

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-[13px] font-semibold text-[#F7F7F7]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: undefined })) }}
                    className={`h-14 ${inputBase} ${errors.name ? 'border-[#EADCD8]/60' : ''}`}
                  />
                  {errors.name && (
                    <span className="text-[11px] tracking-[0.06em] text-[#EADCD8]/75 pl-1">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-phone" className="text-[13px] font-semibold text-[#F7F7F7]">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={e => { setPhone(e.target.value); setErrors(p => ({ ...p, phone: undefined })) }}
                    className={`h-14 ${inputBase} ${errors.phone ? 'border-[#EADCD8]/60' : ''}`}
                  />
                  {errors.phone && (
                    <span className="text-[11px] tracking-[0.06em] text-[#EADCD8]/75 pl-1">
                      {errors.phone}
                    </span>
                  )}
                </div>

                {/* Requirement — optional */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-requirement" className="text-[13px] font-semibold text-[#F7F7F7]">
                    Your Requirement{' '}
                    <span className="font-normal text-white/40">(optional)</span>
                  </label>
                  <textarea
                    id="contact-requirement"
                    placeholder="Describe your project, space, or vision…"
                    value={requirement}
                    onChange={e => setRequirement(e.target.value)}
                    rows={4}
                    className={`${inputBase} py-4 resize-none`}
                  />
                </div>

                {/* API error */}
                {status === 'error' && (
                  <div role="alert" className="flex flex-col gap-3">
                    <p className="text-[12px] tracking-[0.06em] text-[#EADCD8]/75">
                      Something went wrong sending your enquiry. Please try again, or reach us directly:
                    </p>
                    <div className="flex gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-11 px-5 flex items-center border border-white/30 rounded-[6px] text-[11px] font-medium tracking-[0.18em] uppercase text-[#F7F7F7] hover:bg-white/10 transition-colors duration-200"
                      >
                        WhatsApp us
                      </a>
                      <a
                        href={`tel:${STUDIO_PHONE}`}
                        className="h-11 px-5 flex items-center border border-white/30 rounded-[6px] text-[11px] font-medium tracking-[0.18em] uppercase text-[#F7F7F7] hover:bg-white/10 transition-colors duration-200"
                      >
                        Call us
                      </a>
                    </div>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="mt-1 h-14 w-full bg-[#F7F7F7] text-[#141413] text-[11px] font-medium tracking-[0.22em] uppercase rounded-[6px] flex items-center justify-between px-[24px] lg:px-7 hover:bg-[#EADCD8] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{status === 'loading' ? 'Sending…' : 'Book a consultation'}</span>
                  <span aria-hidden="true">→</span>
                </button>

              </form>
            )}

            {/* Phone: studio info goes below the form */}
            <StudioInfo className="grid lg:hidden mt-[48px] pt-[32px] grid-cols-1 min-[480px]:grid-cols-2 gap-[28px]" />
          </Reveal>

        </div>
      </div>
    </section>
  )
}

// Studio address + contact details. Rendered in two places (under the heading
// on laptop, under the form on phone); only one is visible at a time.
function StudioInfo({ className }: { className: string }) {
  return (
    <div className={`border-t border-white/15 ${className}`}>
      <div>
        <div className="text-[11px] tracking-[0.2em] uppercase text-[#EADCD8] mb-2">Studio</div>
        <div className="text-sm text-white/70 leading-[1.7]">
          Hyderabad, Telangana<br />India - 500034
        </div>
      </div>
      <div>
        <div className="text-[11px] tracking-[0.2em] uppercase text-[#EADCD8] mb-2">Contact</div>
        <div className="text-sm text-white/70 leading-[1.7]">
          foldhausdesign@gmail.com<br />+91 63022 16373<br />Mon to Sat, 10am to 6pm
        </div>
      </div>
    </div>
  )
}

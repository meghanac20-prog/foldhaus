'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  budget: z.string().min(1, 'Please select a budget range'),
  city: z.string().min(2, 'Please enter your city'),
  message: z.string().min(20, 'Please tell us a bit more about your project'),
  _honey: z.string().max(0), // honeypot
})

type FormData = z.infer<typeof schema>

const projectTypes = ['Residential', 'Commercial', 'Hospitality', 'Other']
const budgets = [
  'Under ₹30 lakhs',
  '₹30 – 75 lakhs',
  '₹75 lakhs – 1.5 cr',
  '₹1.5 cr – 3 cr',
  'Above ₹3 cr',
  'Let\'s discuss',
]

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { _honey: '' },
  })

  const onSubmit = async (data: FormData) => {
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const fieldClass =
    'w-full bg-transparent border-b border-mist focus:border-ink outline-none py-3 text-sm text-ink font-light placeholder:text-stone/50 transition-colors duration-200'
  const labelClass = 'type-eyebrow text-stone/70 text-[0.625rem] mb-1 block'
  const errorClass = 'type-eyebrow text-umber text-[0.6rem] mt-1'

  if (status === 'success') {
    return (
      <div className="flex flex-col gap-4 py-16 text-center">
        <p className="type-display text-3xl text-ink">thank you.</p>
        <p className="text-sm text-stone/80 font-light">
          We&apos;ve received your enquiry and will be in touch within two working days.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-8">
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        {...register('_honey')}
        aria-hidden
        tabIndex={-1}
        className="absolute opacity-0 pointer-events-none h-0"
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className={labelClass}>Name *</label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
            {...register('name')}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            className={fieldClass}
            {...register('email')}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            className={fieldClass}
            {...register('phone')}
          />
        </div>
        <div>
          <label htmlFor="city" className={labelClass}>City *</label>
          <input
            id="city"
            type="text"
            placeholder="Hyderabad"
            className={fieldClass}
            {...register('city')}
          />
          {errors.city && <p className={errorClass}>{errors.city.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="projectType" className={labelClass}>Project type *</label>
          <select
            id="projectType"
            className={`${fieldClass} appearance-none cursor-pointer`}
            defaultValue=""
            {...register('projectType')}
          >
            <option value="" disabled>Select type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.projectType && <p className={errorClass}>{errors.projectType.message}</p>}
        </div>
        <div>
          <label htmlFor="budget" className={labelClass}>Budget range *</label>
          <select
            id="budget"
            className={`${fieldClass} appearance-none cursor-pointer`}
            defaultValue=""
            {...register('budget')}
          >
            <option value="" disabled>Select range</option>
            {budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          {errors.budget && <p className={errorClass}>{errors.budget.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Tell us about your project *</label>
        <textarea
          id="message"
          rows={5}
          placeholder="Describe the space, the brief, the feeling you're after..."
          className={`${fieldClass} resize-none`}
          {...register('message')}
        />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      {status === 'error' && (
        <p className="text-sm text-umber font-light">
          Something went wrong. Please email us directly at foldhausdesign@gmail.com
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start inline-flex items-center gap-3 type-eyebrow bg-ink text-bone px-8 py-4 hover:bg-umber transition-colors duration-300 disabled:opacity-50"
      >
        {status === 'sending' ? 'Sending…' : 'Send enquiry'} <span aria-hidden>→</span>
      </button>
    </form>
  )
}

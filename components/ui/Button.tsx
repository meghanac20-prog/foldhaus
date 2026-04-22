'use client'

import Link from 'next/link'
import { motion } from 'motion/react'

type ButtonVariant = 'primary' | 'outline' | 'ghost'
type ButtonType = 'button' | 'submit' | 'reset'

interface ButtonProps {
  href?: string
  onClick?: () => void
  variant?: ButtonVariant
  children: React.ReactNode
  className?: string
  type?: ButtonType
  disabled?: boolean
  external?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-bone hover:bg-umber',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-bone',
  ghost:   'text-ink hover:text-stone',
}

const base =
  'relative inline-flex items-center gap-3 type-eyebrow px-6 py-3 transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed overflow-hidden'

export default function Button({
  href,
  onClick,
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  disabled = false,
  external = false,
}: ButtonProps) {
  const cls = `${base} ${variantClasses[variant]} ${className}`

  const inner = (
    <>
      {children}
      {/* underline reveal for ghost; fill sweep for primary/outline is handled by bg transition */}
      {variant === 'ghost' && (
        <motion.span
          className="absolute bottom-0 left-0 h-px w-full bg-current origin-left"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
    </>
  )

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          className={cls}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ opacity: 0.9 }}
        >
          {inner}
        </motion.a>
      )
    }
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      whileHover={disabled ? {} : { opacity: 0.92 }}
    >
      {inner}
    </motion.button>
  )
}

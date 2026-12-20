export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

/**
 * Phone number check shared by the contact form and the /api/contact route.
 * Allows digits, spaces, brackets, dashes and an optional leading "+",
 * and requires 7–15 actual digits (15 is the international maximum).
 */
export function isValidPhone(value: string): boolean {
  const v = value.trim()
  if (!/^\+?[\d\s()-]+$/.test(v)) return false
  const digits = v.replace(/\D/g, '').length
  return digits >= 7 && digits <= 15
}

export function formatYear(year: number): string {
  return year.toString()
}

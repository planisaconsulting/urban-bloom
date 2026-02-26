/**
 * Normalise South African mobile to +27 format.
 * Accepts: 083 123 4567, 831234567, 27831234567, +27831234567
 * Returns: +27831234567 or empty string if invalid
 */
export function normaliseMobileToPlus27(input: string): string {
  const digits = input.replace(/\D/g, '')
  if (digits.length === 9 && /^[678]/.test(digits)) {
    return `+27${digits}`
  }
  if (digits.length === 10 && digits.startsWith('0') && /^0[678]/.test(digits)) {
    return `+27${digits.slice(1)}`
  }
  if (digits.length === 11 && digits.startsWith('27')) {
    return `+${digits}`
  }
  return ''
}

/**
 * Format ddmmyy from a date for job_number prefix
 */
export function formatJobNumberDate(date: Date): string {
  const d = date.getDate().toString().padStart(2, '0')
  const m = (date.getMonth() + 1).toString().padStart(2, '0')
  const y = date.getFullYear().toString().slice(-2)
  return `${d}${m}${y}`
}

/**
 * Build job_number from received_date (YYYY-MM-DD) and daily sequence: ddmmyy-N
 */
export function buildJobNumber(receivedDateStr: string, sequence: number): string {
  const [y, m, d] = receivedDateStr.split('-').map(Number)
  const prefix = `${d.toString().padStart(2, '0')}${m.toString().padStart(2, '0')}${y.toString().slice(-2)}`
  return `${prefix}-${sequence}`
}

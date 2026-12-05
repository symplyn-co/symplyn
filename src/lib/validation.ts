export const SERVICE_OPTIONS = ['Website Development', 'Mobile App Development', 'UI/UX Design', 'Graphic Design & Branding', 'ERP & CRM Software', 'AI-Powered Solutions', 'Website Maintenance & Scaling', 'Web Apps & Admin Panels', 'Landing Pages & E-commerce'] as const
export const BUDGET_OPTIONS = ['Not sure yet', '₹25k – ₹75k', '₹75k – ₹1.5L', '₹1.5L+', 'International budget'] as const
export const TIMELINE_OPTIONS = ['Flexible', 'Within 1 month', '1–3 months', '3+ months'] as const

const invisibleControls = /[\u0000-\u001F\u007F\u200B-\u200D\uFEFF]/g
const messageControls = /[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200D\uFEFF]/g

export function cleanText(value: string) {
  return value.replace(/\r\n?/g, ' ').replace(invisibleControls, '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

export function cleanMessage(value: string) {
  return value.replace(/\r\n?/g, '\n').replace(messageControls, '').replace(/<[^>]*>/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim()
}

export function validName(value: string) {
  return !/[\r\n]/.test(value) && /^[\p{L}\p{M} .'-]{2,80}$/u.test(cleanText(value))
}

export function validEmail(value: string) {
  if (/[\r\n]/.test(value)) return false
  const email = cleanText(value).toLowerCase()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254
}

export function validSingleLine(value: string, min: number, max: number) {
  if (/[\r\n]/.test(value)) return false
  const text = cleanText(value)
  return text.length >= min && text.length <= max
}

export function validLength(value: string, min: number, max: number) {
  const text = cleanMessage(value)
  return text.length >= min && text.length <= max
}

export function validPhone(value: string) {
  if (!value) return true
  if (/[\r\n]/.test(value)) return false
  const phone = cleanText(value)
  return phone.length >= 7 && phone.length <= 20 && /^[0-9+()\-\s]+$/.test(phone)
}

export function validUrl(value: string) {
  if (!value.trim()) return true
  if (/[\r\n\u0000-\u001F\u007F]/.test(value)) return false
  try {
    const url = new URL(cleanText(value))
    return ['http:', 'https:'].includes(url.protocol) && Boolean(url.hostname) && url.href.length <= 200
  } catch {
    return false
  }
}

export function validChoice(value: string, options: readonly string[]) {
  return options.includes(value)
}

export function isSubmitDisabled(valid: boolean, sending: boolean) {
  return !valid || sending
}

export function linkCount(value: string) {
  return (value.match(/https?:\/\//gi) || []).length
}

const RATE_KEY = 'symplyn-form-rate'
type RateState = { timestamps: number[]; last: number }

function readRateState(): RateState {
  const fallback: RateState = { timestamps: [], last: 0 }
  try {
    const parsed = JSON.parse(localStorage.getItem(RATE_KEY) || 'null') as Partial<RateState> | null
    if (!parsed || !Array.isArray(parsed.timestamps) || typeof parsed.last !== 'number') return fallback
    return { timestamps: parsed.timestamps.filter((time): time is number => typeof time === 'number' && Number.isFinite(time)), last: parsed.last }
  } catch {
    return fallback
  }
}

export function getRateMessage() {
  const now = Date.now()
  const state = readRateState()
  state.timestamps = state.timestamps.filter(time => now - time < 3600000)
  if (now - state.last < 60000) return 'Please wait a little before sending another message.'
  if (state.timestamps.length >= 3) return 'You have reached the sending limit for this hour. Please try again later.'
  return ''
}

export function recordSend() {
  const now = Date.now()
  const state = readRateState()
  state.timestamps = state.timestamps.filter(time => now - time < 3600000)
  state.timestamps.push(now)
  state.last = now
  localStorage.setItem(RATE_KEY, JSON.stringify(state))
}

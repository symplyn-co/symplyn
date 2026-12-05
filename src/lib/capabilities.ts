export type DeviceTier = 'LITE' | 'FULL'

export type Capabilities = {
  tier: DeviceTier
  lite: boolean
  reducedMotion: boolean
  coarsePointer: boolean
  saveData: boolean
  deviceMemory: number | null
  hardwareConcurrency: number
  connectionType: string
}

export function getCapabilities(): Capabilities {
  if (typeof window === 'undefined') return { tier: 'LITE', lite: true, reducedMotion: true, coarsePointer: true, saveData: false, deviceMemory: null, hardwareConcurrency: 1, connectionType: 'unknown' }
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const saveData = Boolean(nav.connection?.saveData)
  const deviceMemory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null
  const hardwareConcurrency = navigator.hardwareConcurrency || 8
  const connectionType = nav.connection?.effectiveType || 'unknown'
  const lite = window.innerWidth < 768 || coarsePointer || (deviceMemory !== null && deviceMemory <= 4) || hardwareConcurrency <= 4 || saveData || connectionType === '2g' || connectionType === '3g' || reducedMotion
  return { tier: lite ? 'LITE' : 'FULL', lite, reducedMotion, coarsePointer, saveData, deviceMemory, hardwareConcurrency, connectionType }
}

let cached: Capabilities | undefined
export function capabilities(): Capabilities { return cached ?? (cached = getCapabilities()) }
export const isLite = () => capabilities().lite

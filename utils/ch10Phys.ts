export const CH10_G = 9.8

export function computeHookesLaw(kNm: number, xM: number): { appliedForce: number; restoringForce: number } {
  const applied = kNm * xM
  return { appliedForce: applied, restoringForce: -applied }
}

export function computeCutSpringConstant(kOriginal: number, segments: number): number {
  return kOriginal * Math.max(1, segments)
}

export function computeVerticalEquilibriumStretch(massKg: number, kNm: number, g = CH10_G): number {
  return kNm > 0 ? (massKg * g) / kNm : 0
}

export interface ShmState {
  x: number
  vx: number
  ax: number
  omega: number
  vMax: number
  aMax: number
  period: number
}

export function computeShmState(amplitudeM: number, freqHz: number, timeS: number): ShmState {
  const omega = 2 * Math.PI * freqHz
  const period = freqHz > 0 ? 1 / freqHz : 0
  const phase = omega * timeS
  return {
    x: amplitudeM * Math.cos(phase),
    vx: -amplitudeM * omega * Math.sin(phase),
    ax: -amplitudeM * omega * omega * Math.cos(phase),
    omega,
    vMax: amplitudeM * omega,
    aMax: amplitudeM * omega * omega,
    period
  }
}

export function computeSpringOmegaPeriod(kNm: number, massKg: number): { omega: number; period: number; freqHz: number } {
  const omega = massKg > 0 ? Math.sqrt(Math.max(0, kNm / massKg)) : 0
  const period = omega > 0 ? (2 * Math.PI) / omega : 0
  const freqHz = period > 0 ? 1 / period : 0
  return { omega, period, freqHz }
}

export function solveMassFromPeriod(kNm: number, periodS: number): number {
  return (kNm * periodS * periodS) / (4 * Math.PI * Math.PI)
}

export function computeShmEnergy(
  massKg: number,
  kNm: number,
  amplitudeM: number,
  xM: number
): { eTotal: number; peElastic: number; ke: number; speed: number } {
  const eTotal = 0.5 * kNm * amplitudeM * amplitudeM
  const peElastic = 0.5 * kNm * xM * xM
  const ke = Math.max(0, eTotal - peElastic)
  const speed = massKg > 0 ? Math.sqrt((2 * ke) / massKg) : 0
  return { eTotal, peElastic, ke, speed }
}

export function computeVerticalSpringMaxDrop(massKg: number, kNm: number, g = CH10_G): number {
  return kNm > 0 ? (2 * massKg * g) / kNm : 0
}

export function computeSimplePendulumPeriod(lengthM: number, g = CH10_G): number {
  return g > 0 ? 2 * Math.PI * Math.sqrt(Math.max(0, lengthM / g)) : 0
}

export function computeUniformRodPendulumPeriod(lengthM: number, g = CH10_G): number {
  // I = (1/3)mL^2, d_cm = L/2 => T = 2*pi*sqrt(2L/(3g))
  return g > 0 ? 2 * Math.PI * Math.sqrt(Math.max(0, (2 * lengthM) / (3 * g))) : 0
}

export function computePendulumPeriodLargeAngleApprox(lengthM: number, theta0Deg: number, g = CH10_G): number {
  const t0 = computeSimplePendulumPeriod(lengthM, g)
  const rad = (theta0Deg * Math.PI) / 180
  const s = Math.sin(rad / 2)
  return t0 * (1 + 0.25 * s * s + (9 / 64) * Math.pow(s, 4))
}

export function evaluateDampedDisplacement(
  timeS: number,
  zeta: number,
  omega0 = 4.0,
  x0 = 1.0
): number {
  if (zeta < 1 - 1e-4) {
    const wd = omega0 * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta))
    return x0 * Math.exp(-zeta * omega0 * timeS) * (Math.cos(wd * timeS) + ((zeta * omega0) / wd) * Math.sin(wd * timeS))
  }
  if (Math.abs(zeta - 1) <= 1e-4) {
    return x0 * (1 + omega0 * timeS) * Math.exp(-omega0 * timeS)
  }
  // Overdamped
  const r = omega0 * Math.sqrt(zeta * zeta - 1)
  const r1 = -zeta * omega0 + r
  const r2 = -zeta * omega0 - r
  const c1 = (x0 * r2) / (r2 - r1)
  const c2 = (-x0 * r1) / (r2 - r1)
  return c1 * Math.exp(r1 * timeS) + c2 * Math.exp(r2 * timeS)
}

export function computeResonanceAmplitudeRatio(freqRatio: number, dampingZeta: number): number {
  const num = 1
  const den = Math.sqrt(Math.pow(1 - freqRatio * freqRatio, 2) + Math.pow(2 * dampingZeta * freqRatio, 2))
  return den > 1e-6 ? num / den : 10
}

export interface ElasticMaterial {
  id: string
  labelZh: string
  youngPa: number
  shearPa: number
  bulkPa: number
}

export const ELASTIC_MATERIALS: ElasticMaterial[] = [
  { id: 'steel', labelZh: '鋼鐵 (Steel)', youngPa: 2.0e11, shearPa: 8.1e10, bulkPa: 1.4e11 },
  { id: 'aluminum', labelZh: '鋁 (Aluminum)', youngPa: 6.9e10, shearPa: 2.4e10, bulkPa: 7.1e10 },
  { id: 'copper', labelZh: '銅 (Copper)', youngPa: 1.1e11, shearPa: 4.2e10, bulkPa: 1.3e11 },
  { id: 'bone', labelZh: '骨骼（受壓）', youngPa: 9.4e9, shearPa: 1.2e10, bulkPa: 1.5e10 },
  { id: 'nylon', labelZh: '尼龍 (Nylon)', youngPa: 3.7e9, shearPa: 1.2e9, bulkPa: 6.1e9 },
  { id: 'jello', labelZh: '果凍 (Jell-O)', youngPa: 1.4e3, shearPa: 460, bulkPa: 2.2e9 }
]

export function computeAxialDeformation(forceN: number, length0M: number, areaM2: number, youngPa: number): number {
  return areaM2 > 0 && youngPa > 0 ? (forceN * length0M) / (youngPa * areaM2) : 0
}

export function computeShearModulus(forceN: number, areaM2: number, deltaXM: number, thicknessM: number): number {
  return areaM2 > 0 && deltaXM > 0 ? (forceN * thicknessM) / (areaM2 * deltaXM) : 0
}

export function computeShearDeformation(forceN: number, thicknessM: number, areaM2: number, shearPa: number): number {
  return areaM2 > 0 && shearPa > 0 ? (forceN * thicknessM) / (shearPa * areaM2) : 0
}

export function computeBulkDeltaV(deltaPPa: number, v0M3: number, bulkPa: number): number {
  return bulkPa > 0 ? -(deltaPPa * v0M3) / bulkPa : 0
}

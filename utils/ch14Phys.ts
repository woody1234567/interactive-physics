/**
 * Pure physics helpers and constants for Chapter 14: The Ideal Gas Law and Kinetic Theory
 * Uses relative imports only so Vitest and nuxt.config.ts resolve cleanly.
 */

export const AMU_TO_KG = 1.6605e-27
export const AVOGADRO_NA = 6.022e23 // mol⁻¹
export const GAS_CONSTANT_R = 8.31 // J/(mol·K)
export const BOLTZMANN_K = 1.38e-23 // J/K
export const STP_TEMP_K = 273.15
export const STP_PRESSURE_PA = 1.013e5
export const G_ACCEL = 9.8
export const SEAWATER_DENSITY = 1025 // kg/m³
export const SPEED_OF_SOUND_293K = 343 // m/s

export interface GasSpecies {
  id: string
  nameZh: string
  formula: string
  molarMassG: number // g/mol
  dofFactor: number // 1.5 monatomic, 2.5 diatomic
}

export const GAS_SPECIES: GasSpecies[] = [
  { id: 'he', nameZh: '氦氣', formula: 'He', molarMassG: 4.0026, dofFactor: 1.5 },
  { id: 'n2', nameZh: '氮氣', formula: 'N₂', molarMassG: 28.0, dofFactor: 2.5 },
  { id: 'o2', nameZh: '氧氣', formula: 'O₂', molarMassG: 32.0, dofFactor: 2.5 },
  { id: 'ar', nameZh: '氬氣', formula: 'Ar', molarMassG: 39.948, dofFactor: 1.5 },
  { id: 'co2', nameZh: '二氧化碳', formula: 'CO₂', molarMassG: 44.0, dofFactor: 2.5 },
  { id: 'xe', nameZh: '氙氣', formula: 'Xe', molarMassG: 131.29, dofFactor: 1.5 }
]

export interface DiffusionPreset {
  id: string
  nameZh: string
  D: number // m²/s
  defaultL: number // m
  defaultA: number // m²
  defaultDeltaC: number // kg/m³
}

export const DIFFUSION_PRESETS: DiffusionPreset[] = [
  { id: 'leaf', nameZh: '葉片氣孔水蒸氣（空氣）', D: 2.4e-5, defaultL: 2.5e-5, defaultA: 8.0e-11, defaultDeltaC: 0.011 },
  { id: 'methane', nameZh: '甲烷（空氣）', D: 2.1e-5, defaultL: 1.0, defaultA: 0.01, defaultDeltaC: 0.1 },
  { id: 'perfume', nameZh: '香水分子（空氣）', D: 1.0e-5, defaultL: 3.0, defaultA: 0.05, defaultDeltaC: 0.001 },
  { id: 'oxygen', nameZh: '氧氣（昆蟲氣管）', D: 1.1e-5, defaultL: 0.005, defaultA: 1.0e-6, defaultDeltaC: 0.05 },
  { id: 'sucrose', nameZh: '蔗糖（水中）', D: 5.0e-10, defaultL: 0.01, defaultA: 1.0e-4, defaultDeltaC: 10 }
]

// --- 14.1: Moles & Avogadro's Number ---

export function molesFromMass(massG: number, molarMassG: number): number {
  if (molarMassG <= 0) return 0
  return Math.max(0, massG) / molarMassG
}

export function countFromMoles(moles: number): number {
  return Math.max(0, moles) * AVOGADRO_NA
}

export function particleMassKg(molarMassG: number): number {
  return (molarMassG / 1000) / AVOGADRO_NA
}

// --- 14.2: Ideal Gas Law ---

export function celsiusToKelvin(c: number): number {
  return c + STP_TEMP_K
}

export function idealGasPressure(n: number, tempK: number, volM3: number): number {
  if (volM3 <= 0) return 0
  return (Math.max(0, n) * GAS_CONSTANT_R * Math.max(0, tempK)) / volM3
}

export function idealGasVolume(n: number, tempK: number, pressurePa: number): number {
  if (pressurePa <= 0) return 0
  return (Math.max(0, n) * GAS_CONSTANT_R * Math.max(0, tempK)) / pressurePa
}

export function boyleFinalPressure(pI: number, vI: number, vF: number): number {
  if (vF <= 0) return 0
  return (pI * vI) / vF
}

export function charlesFinalVolume(vI: number, tIK: number, tFK: number): number {
  if (tIK <= 0) return 0
  return (vI * tFK) / tIK
}

export function scubaAbsolutePressure(depthM: number, surfacePa = 1.01e5, rho = SEAWATER_DENSITY): number {
  return surfacePa + rho * G_ACCEL * Math.max(0, depthM)
}

export function scubaDiveDurationMin(
  tankVolM3: number,
  tankPressurePa: number,
  depthM: number,
  rateM3PerMin = 0.03,
  surfacePa = 1.01e5
): { pfPa: number; vfM3: number; usableVolM3: number; durationMin: number } {
  const pfPa = scubaAbsolutePressure(depthM, surfacePa)
  const vfM3 = (tankPressurePa * tankVolM3) / pfPa
  const usableVolM3 = Math.max(0, vfM3 - tankVolM3)
  return {
    pfPa,
    vfM3,
    usableVolM3,
    durationMin: rateM3PerMin > 0 ? usableVolM3 / rateM3PerMin : 0
  }
}

// --- 14.3: Kinetic Theory & Maxwell Distribution ---

export function avgTranslationalKE(tempK: number): number {
  return 1.5 * BOLTZMANN_K * Math.max(0, tempK)
}

export function rmsSpeed(molarMassG: number, tempK: number): number {
  const mKg = molarMassG / 1000
  if (mKg <= 0 || tempK <= 0) return 0
  return Math.sqrt((3 * GAS_CONSTANT_R * tempK) / mKg)
}

export function mostProbableSpeed(molarMassG: number, tempK: number): number {
  const mKg = molarMassG / 1000
  if (mKg <= 0 || tempK <= 0) return 0
  return Math.sqrt((2 * GAS_CONSTANT_R * tempK) / mKg)
}

export function meanSpeed(molarMassG: number, tempK: number): number {
  const mKg = molarMassG / 1000
  if (mKg <= 0 || tempK <= 0) return 0
  return Math.sqrt((8 * GAS_CONSTANT_R * tempK) / (Math.PI * mKg))
}

export function maxwellSpeedPdf(vMs: number, molarMassG: number, tempK: number): number {
  if (vMs < 0 || tempK <= 0 || molarMassG <= 0) return 0
  const m = particleMassKg(molarMassG)
  const a = m / (2 * BOLTZMANN_K * tempK)
  return 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * vMs * vMs * Math.exp(-a * vMs * vMs)
}

export function meanSquaredSpeed(speeds: number[]): number {
  if (!speeds.length) return 0
  return speeds.reduce((s, v) => s + v * v, 0) / speeds.length
}

export function squaredMeanSpeed(speeds: number[]): number {
  if (!speeds.length) return 0
  const mean = speeds.reduce((s, v) => s + v, 0) / speeds.length
  return mean * mean
}

export function idealGasInternalEnergy(n: number, tempK: number, dofFactor = 1.5): number {
  return dofFactor * Math.max(0, n) * GAS_CONSTANT_R * Math.max(0, tempK)
}

// --- 14.4: Diffusion & Fick's Law ---

export function fickDiffusedMass(
  D: number,
  areaM2: number,
  deltaC: number,
  lengthM: number,
  timeS: number
): number {
  if (lengthM <= 0) return 0
  return (D * areaM2 * deltaC * Math.max(0, timeS)) / lengthM
}

export function fickDiffusionRate(D: number, areaM2: number, deltaC: number, lengthM: number): number {
  return fickDiffusedMass(D, areaM2, deltaC, lengthM, 1)
}

export function diffusionTransitTime(lengthM: number, D: number): number {
  if (D <= 0) return 0
  return (lengthM * lengthM) / (2 * D)
}

export function ballisticTransitTime(lengthM: number, vRmsMs: number): number {
  if (vRmsMs <= 0) return 0
  return Math.max(0, lengthM) / vRmsMs
}

export function formatSci(val: number, digits = 2): string {
  const abs = Math.abs(val)
  if (abs === 0) return '0'
  if (abs >= 1e5 || abs < 1e-2) return val.toExponential(digits)
  return val.toFixed(digits)
}

/**
 * Pure physics helpers and constants for Chapter 15: Thermodynamics (熱力學)
 * Uses relative imports only so Vitest and nuxt.config.ts resolve cleanly.
 */

export const R_GAS = 8.31 // J/(mol·K)
export const ZERO_C_IN_K = 273.15
export const L_FUSION_WATER = 3.35e5 // J/kg
export const L_VAPOR_WATER = 2.26e6 // J/kg
export const C_WATER_LIQUID = 4186 // J/(kg·K)

// --- 15.3: First Law ---

export function firstLawDeltaU(qJ: number, wJ: number): number {
  return qJ - wJ
}

export function idealGasDeltaU(n: number, tIK: number, tFK: number, dof = 3): number {
  return (dof / 2) * n * R_GAS * (tFK - tIK)
}

// --- 15.4 & 15.5: Thermal Processes ---

export function isobaricWork(pressurePa: number, viM3: number, vfM3: number): number {
  return pressurePa * (vfM3 - viM3)
}

export function isothermalWork(n: number, tempK: number, viM3: number, vfM3: number): number {
  if (viM3 <= 0 || vfM3 <= 0 || tempK <= 0) return 0
  return n * R_GAS * tempK * Math.log(vfM3 / viM3)
}

export function adiabaticFinalPressure(pI: number, vI: number, vF: number, gamma = 5 / 3): number {
  if (vF <= 0) return 0
  return pI * Math.pow(vI / vF, gamma)
}

export function adiabaticFinalTemp(tIK: number, vI: number, vF: number, gamma = 5 / 3): number {
  if (vF <= 0) return 0
  return tIK * Math.pow(vI / vF, gamma - 1)
}

export function adiabaticWork(n: number, tIK: number, tFK: number, dof = 3): number {
  return (dof / 2) * n * R_GAS * (tIK - tFK)
}

export function isothermCurvePoints(
  n: number,
  tempK: number,
  vMin: number,
  vMax: number,
  steps = 30
): Array<{ v: number; p: number }> {
  const pts: Array<{ v: number; p: number }> = []
  for (let i = 0; i <= steps; i++) {
    const v = vMin + ((vMax - vMin) * i) / steps
    pts.push({ v, p: (n * R_GAS * tempK) / v })
  }
  return pts
}

export function adiabaticCurvePoints(
  pI: number,
  vI: number,
  vMin: number,
  vMax: number,
  gamma = 5 / 3,
  steps = 30
): Array<{ v: number; p: number }> {
  const pts: Array<{ v: number; p: number }> = []
  for (let i = 0; i <= steps; i++) {
    const v = vMin + ((vMax - vMin) * i) / steps
    pts.push({ v, p: adiabaticFinalPressure(pI, vI, v, gamma) })
  }
  return pts
}

// --- 15.6: Molar Specific Heat Capacities ---

export function molarHeatCapacities(gasType: 'monatomic' | 'diatomic'): {
  cV: number
  cP: number
  gamma: number
} {
  if (gasType === 'monatomic') {
    const cV = 1.5 * R_GAS
    const cP = 2.5 * R_GAS
    return { cV, cP, gamma: 5 / 3 }
  }
  const cV = 2.5 * R_GAS
  const cP = 3.5 * R_GAS
  return { cV, cP, gamma: 7 / 5 }
}

// --- 15.8 & 15.9: Heat Engines & Carnot ---

export function engineEfficiency(workMag: number, qHotMag: number): number {
  if (qHotMag <= 0) return 0
  return workMag / qHotMag
}

export function engineRejectedHeatFromEff(workMag: number, effFraction: number): number {
  if (effFraction <= 0) return 0
  const qH = workMag / effFraction
  return qH - workMag
}

export function carnotEfficiency(tHotK: number, tColdK: number): number {
  if (tHotK <= 0 || tColdK < 0 || tColdK >= tHotK) return 0
  return 1 - tColdK / tHotK
}

export function naiveCelsiusEfficiency(tHotC: number, tColdC: number): number {
  if (tHotC === 0) return 0
  return 1 - tColdC / tHotC
}

// --- 15.10: Refrigerators & Heat Pumps ---

export function copRefrigerator(qColdMag: number, workMag: number): number {
  if (workMag <= 0) return 0
  return qColdMag / workMag
}

export function copHeatPump(qHotMag: number, workMag: number): number {
  if (workMag <= 0) return 0
  return qHotMag / workMag
}

export function carnotCopRefrigerator(tHotK: number, tColdK: number): number {
  if (tHotK <= tColdK) return 0
  return tColdK / (tHotK - tColdK)
}

export function carnotCopHeatPump(tHotK: number, tColdK: number): number {
  if (tHotK <= tColdK) return 0
  return tHotK / (tHotK - tColdK)
}

export type EngineLawStatus = 'valid-reversible' | 'valid-irreversible' | 'violates-first' | 'violates-second' | 'violates-both'

export function checkEngineLaws(
  qHot: number,
  qCold: number,
  work: number,
  tHotK?: number,
  tColdK?: number
): EngineLawStatus {
  const firstOk = Math.abs(qHot - (qCold + work)) < 1e-3 * Math.max(1, qHot)
  const e = qHot > 0 ? work / qHot : 0
  const secondLimit = tHotK && tColdK && tHotK > tColdK ? carnotEfficiency(tHotK, tColdK) : 1
  const violatesSecond = qCold < 0 || e > secondLimit + 1e-3 || (tHotK && tColdK && Math.abs(e - 1) < 1e-4)
  if (!firstOk && violatesSecond) return 'violates-both'
  if (!firstOk) return 'violates-first'
  if (violatesSecond) return 'violates-second'
  if (tHotK && tColdK && Math.abs(e - secondLimit) < 1e-3) return 'valid-reversible'
  return 'valid-irreversible'
}

// --- 15.11: Entropy & Unavailable Energy ---

export function entropyChangeReversible(qJ: number, tempK: number): number {
  if (tempK <= 0) return 0
  return qJ / tempK
}

export function heatTransferUniverseEntropy(qJ: number, tHotK: number, tColdK: number): {
  dSHot: number
  dSCold: number
  dSUniv: number
} {
  const dSHot = -entropyChangeReversible(qJ, tHotK)
  const dSCold = entropyChangeReversible(qJ, tColdK)
  return { dSHot, dSCold, dSUniv: dSHot + dSCold }
}

export function unavailableWork(t0K: number, deltaSUniv: number): number {
  return Math.max(0, t0K) * deltaSUniv
}

export function phaseChangeEntropy(massKg: number, L: number, tempK: number): number {
  if (tempK <= 0) return 0
  return (massKg * L) / tempK
}

export function tempChangeEntropy(massKg: number, c: number, tIK: number, tFK: number): number {
  if (tIK <= 0 || tFK <= 0) return 0
  return massKg * c * Math.log(tFK / tIK)
}

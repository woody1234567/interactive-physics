/**
 * Pure physics helpers and constants for Chapter 12: Temperature and Heat (溫度與熱)
 * Uses relative imports only so Vitest and nuxt.config.ts resolve cleanly.
 */

export const ZERO_C_IN_K = 273.15
export const J_PER_CAL = 4.186
export const J_PER_KCAL = 4186
export const J_PER_KWH = 3.6e6
export const YOUNG_MODULUS_STEEL = 2.0e11 // N/m²
export const ATM_PA = 1.013e5 // Pa

export const WATER_CONSTANTS = {
  cIce: 2000, // J/(kg·C°) near -15 °C
  cWater: 4186, // J/(kg·C°) near 15 °C
  cSteam: 2020, // J/(kg·C°) at 1 atm
  lFusion: 3.35e5, // J/kg at 0 °C
  lVapor: 2.26e6, // J/kg at 100 °C
  lVapor37C: 2.42e6, // J/kg sweat evaporation at 37 °C
  densityMaxTempC: 4.0,
  densityMaxKgM3: 999.973,
  iceVolumeExpansionPct: 8.3
}

export interface ExpansionMaterial {
  id: string
  nameZh: string
  alpha: number // 10⁻⁶ / C° (0 if liquid-only)
  beta: number // 10⁻⁶ / C°
  category: 'solid' | 'liquid'
}

export const EXPANSION_MATERIALS: ExpansionMaterial[] = [
  { id: 'quartz', nameZh: '熔融石英', alpha: 0.5, beta: 1.5, category: 'solid' },
  { id: 'pyrex', nameZh: '派勒斯玻璃', alpha: 3.3, beta: 9.9, category: 'solid' },
  { id: 'glass', nameZh: '普通玻璃', alpha: 8.5, beta: 26, category: 'solid' },
  { id: 'steel', nameZh: '鋼／鐵', alpha: 12, beta: 36, category: 'solid' },
  { id: 'concrete', nameZh: '混凝土', alpha: 12, beta: 36, category: 'solid' },
  { id: 'gold', nameZh: '黃金', alpha: 14, beta: 42, category: 'solid' },
  { id: 'copper', nameZh: '銅', alpha: 17, beta: 51, category: 'solid' },
  { id: 'brass', nameZh: '黃銅', alpha: 19, beta: 57, category: 'solid' },
  { id: 'aluminum', nameZh: '鋁', alpha: 23, beta: 69, category: 'solid' },
  { id: 'lead', nameZh: '鉛', alpha: 29, beta: 87, category: 'solid' },
  { id: 'mercury', nameZh: '水銀', alpha: 0, beta: 182, category: 'liquid' },
  { id: 'water', nameZh: '水 (20 °C)', alpha: 0, beta: 207, category: 'liquid' },
  { id: 'coolant', nameZh: '汽車冷卻液', alpha: 0, beta: 410, category: 'liquid' },
  { id: 'gasoline', nameZh: '汽油', alpha: 0, beta: 950, category: 'liquid' },
  { id: 'ethanol', nameZh: '乙醇', alpha: 0, beta: 1120, category: 'liquid' }
]

export interface SpecificHeatMaterial {
  id: string
  nameZh: string
  c: number // J/(kg·C°)
}

export const SPECIFIC_HEAT_MATERIALS: SpecificHeatMaterial[] = [
  { id: 'lead', nameZh: '鉛', c: 128 },
  { id: 'mercury', nameZh: '水銀', c: 139 },
  { id: 'silver', nameZh: '銀', c: 235 },
  { id: 'copper', nameZh: '銅', c: 387 },
  { id: 'steel', nameZh: '鋼／鐵', c: 452 },
  { id: 'glass', nameZh: '玻璃', c: 840 },
  { id: 'aluminum', nameZh: '鋁', c: 900 },
  { id: 'ethanol', nameZh: '乙醇', c: 2450 },
  { id: 'human', nameZh: '人體平均', c: 3500 },
  { id: 'water', nameZh: '純水', c: 4186 }
]

// --- 12.1 & 12.2: Temperature Scales ---

export function cToF(tempC: number): number {
  return (9 / 5) * tempC + 32
}

export function fToC(tempF: number): number {
  return (5 / 9) * (tempF - 32)
}

export function cToK(tempC: number): number {
  return tempC + ZERO_C_IN_K
}

export function kToC(tempK: number): number {
  return tempK - ZERO_C_IN_K
}

export function deltaCToDeltaF(deltaC: number): number {
  return (9 / 5) * deltaC
}

export function convertLinearScale(tempC: number, iceVal: number, steamVal: number): number {
  return iceVal + (tempC / 100) * (steamVal - iceVal)
}

/**
 * Constant-volume gas thermometer linear pressure vs temperature (clamped at 0 K).
 */
export function gasThermometerPressure(tempC: number, pAtZeroC: number): number {
  const tK = Math.max(0, cToK(tempC))
  return pAtZeroC * (tK / ZERO_C_IN_K)
}

export function thermocoupleVoltageMv(deltaT: number, seebeckMvPerC = 0.041): number {
  return deltaT * seebeckMvPerC
}

// --- 12.4 & 12.5: Thermal Expansion & Stress ---

export function linearExpansion(alphaPerC: number, length0M: number, deltaTC: number): number {
  return alphaPerC * length0M * deltaTC
}

export function sidewalkBuckleHeight(length0M: number, deltaLM: number): number {
  if (deltaLM <= 0) return 0
  const extended = length0M + deltaLM
  return Math.sqrt(Math.max(0, extended * extended - length0M * length0M))
}

export function thermalStress(youngModulusPa: number, alphaPerC: number, deltaTC: number): number {
  return youngModulusPa * alphaPerC * deltaTC
}

export function volumeExpansion(betaPerC: number, vol0: number, deltaTC: number): number {
  return betaPerC * vol0 * deltaTC
}

export function containerOverflow(
  betaLiquidPerC: number,
  betaContainerPerC: number,
  vol0: number,
  deltaTC: number
): number {
  return (betaLiquidPerC - betaContainerPerC) * vol0 * deltaTC
}

export function expandedDensity(rho0: number, betaPerC: number, deltaTC: number): number {
  return rho0 / (1 + betaPerC * deltaTC)
}

/**
 * Smooth empirical approximation of liquid water density around 0–10 °C
 * peaking at 4 °C (999.973 kg/m³).
 */
export function waterDensityNear4C(tempC: number): number {
  const dT = tempC - 4.0
  // Matches ~999.84 at 0 °C, 999.973 at 4 °C, 999.70 at 10 °C
  return 999.973 - 0.0079 * dT * dT
}

// --- 12.6 & 12.7: Specific Heat & Calorimetry ---

export function sensibleHeat(c: number, massKg: number, deltaTC: number): number {
  return c * massKg * deltaTC
}

export function joulesToKwh(joules: number): number {
  return joules / J_PER_KWH
}

export function joulesToKcal(joules: number): number {
  return joules / J_PER_KCAL
}

export interface CalorimetryItem {
  massKg: number
  c: number
  initialTempC: number
}

export function calorimetryFinalTemp(items: CalorimetryItem[]): number {
  let numerator = 0
  let denominator = 0
  for (const item of items) {
    const cap = item.massKg * item.c
    numerator += cap * item.initialTempC
    denominator += cap
  }
  return denominator > 0 ? numerator / denominator : 0
}

export function solveUnknownSpecificHeat(
  cupMassKg: number,
  cupC: number,
  waterMassKg: number,
  waterC: number,
  tInitialColdC: number,
  unknownMassKg: number,
  tInitialHotC: number,
  tFinalC: number
): number {
  const qGained = (cupMassKg * cupC + waterMassKg * waterC) * (tFinalC - tInitialColdC)
  const denom = unknownMassKg * (tInitialHotC - tFinalC)
  return denom > 0 ? qGained / denom : 0
}

// --- 12.8: Latent Heat & Water Heating Curve ---

export function latentHeat(massKg: number, L: number): number {
  return Math.max(0, massKg) * L
}

export interface WaterHeatingState {
  tempC: number
  phase: 'ice' | 'melting' | 'liquid' | 'boiling' | 'steam'
  stageLabel: string
  iceFrac: number
  liquidFrac: number
  steamFrac: number
  q1: number
  q2: number
  q3: number
  q4: number
  qTotalSteam130: number
}

export function waterHeatingState(
  massKg: number,
  heatAddedJ: number,
  startTempC = -30
): WaterHeatingState {
  const m = Math.max(0.01, massKg)
  const q1 = m * WATER_CONSTANTS.cIce * Math.max(0, 0 - startTempC)
  const q2 = m * WATER_CONSTANTS.lFusion
  const q3 = m * WATER_CONSTANTS.cWater * 100
  const q4 = m * WATER_CONSTANTS.lVapor
  const q5 = m * WATER_CONSTANTS.cSteam * 30
  const q = Math.max(0, heatAddedJ)

  if (q <= q1) {
    return {
      tempC: startTempC + q / (m * WATER_CONSTANTS.cIce),
      phase: 'ice',
      stageLabel: '固態冰升溫（Q = m c_ice ΔT）',
      iceFrac: 1,
      liquidFrac: 0,
      steamFrac: 0,
      q1,
      q2,
      q3,
      q4,
      qTotalSteam130: q1 + q2 + q3 + q4 + q5
    }
  }
  if (q <= q1 + q2) {
    const frac = (q - q1) / q2
    return {
      tempC: 0,
      phase: 'melting',
      stageLabel: '冰水熔化（恆溫 0 °C，Q = m L_f）',
      iceFrac: 1 - frac,
      liquidFrac: frac,
      steamFrac: 0,
      q1,
      q2,
      q3,
      q4,
      qTotalSteam130: q1 + q2 + q3 + q4 + q5
    }
  }
  if (q <= q1 + q2 + q3) {
    return {
      tempC: (q - q1 - q2) / (m * WATER_CONSTANTS.cWater),
      phase: 'liquid',
      stageLabel: '液態水升溫（Q = m c_water ΔT）',
      iceFrac: 0,
      liquidFrac: 1,
      steamFrac: 0,
      q1,
      q2,
      q3,
      q4,
      qTotalSteam130: q1 + q2 + q3 + q4 + q5
    }
  }
  if (q <= q1 + q2 + q3 + q4) {
    const frac = (q - q1 - q2 - q3) / q4
    return {
      tempC: 100,
      phase: 'boiling',
      stageLabel: '沸騰汽化（恆溫 100 °C，Q = m L_v）',
      iceFrac: 0,
      liquidFrac: 1 - frac,
      steamFrac: frac,
      q1,
      q2,
      q3,
      q4,
      qTotalSteam130: q1 + q2 + q3 + q4 + q5
    }
  }
  return {
    tempC: 100 + (q - q1 - q2 - q3 - q4) / (m * WATER_CONSTANTS.cSteam),
    phase: 'steam',
    stageLabel: '水蒸氣升溫（Q = m c_steam ΔT）',
    iceFrac: 0,
    liquidFrac: 0,
    steamFrac: 1,
    q1,
    q2,
    q3,
    q4,
    qTotalSteam130: q1 + q2 + q3 + q4 + q5
  }
}

export function iceDrinkEquilibrium(
  mDrinkKg: number,
  tDrinkC: number,
  mIceKg: number,
  tIceC = 0
): { finalTempC: number; meltedIceKg: number; allMelted: boolean } {
  const qDrinkToZero = mDrinkKg * WATER_CONSTANTS.cWater * Math.max(0, tDrinkC)
  const qIceToZero = mIceKg * WATER_CONSTANTS.cIce * Math.max(0, 0 - tIceC)
  const qMeltAll = mIceKg * WATER_CONSTANTS.lFusion

  if (qDrinkToZero <= qIceToZero) {
    // Everything stays frozen below 0°C
    const tEq = (mDrinkKg * WATER_CONSTANTS.cWater * tDrinkC + mIceKg * WATER_CONSTANTS.cIce * tIceC) /
      (mDrinkKg * WATER_CONSTANTS.cWater + mIceKg * WATER_CONSTANTS.cIce)
    return { finalTempC: Math.min(0, tEq), meltedIceKg: 0, allMelted: false }
  }
  if (qDrinkToZero < qIceToZero + qMeltAll) {
    const meltedIceKg = (qDrinkToZero - qIceToZero) / WATER_CONSTANTS.lFusion
    return { finalTempC: 0, meltedIceKg, allMelted: false }
  }
  const leftoverJ = qDrinkToZero - qIceToZero - qMeltAll
  const finalTempC = leftoverJ / ((mDrinkKg + mIceKg) * WATER_CONSTANTS.cWater)
  return { finalTempC, meltedIceKg: mIceKg, allMelted: true }
}

// --- 12.9 & 12.10: Phase Equilibrium & Humidity ---

/**
 * Buck (1981) empirical saturation vapor pressure of water (Pa).
 * Accurate to < 0.1% across 0–100 °C (100 °C ≈ 1.013×10⁵ Pa).
 */
export function waterSaturationVaporPressurePa(tempC: number): number {
  if (tempC <= 100) {
    return 611.21 * Math.exp((18.678 - tempC / 234.5) * (tempC / (257.14 + tempC)))
  }
  const p100 = 611.21 * Math.exp((18.678 - 100 / 234.5) * (100 / (257.14 + 100)))
  return p100 * Math.pow((tempC + 273.15) / 373.15, 13.5)
}

export function boilingPointWaterC(pressurePa: number): number {
  // Binary search across 20 °C .. 140 °C
  let lo = 20
  let hi = 140
  const target = Math.max(2500, Math.min(350000, pressurePa))
  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi)
    if (waterSaturationVaporPressurePa(mid) < target) {
      lo = mid
    } else {
      hi = mid
    }
  }
  return 0.5 * (lo + hi)
}

export function relativeHumidityPct(partialPressurePa: number, tempC: number): number {
  const pSat = waterSaturationVaporPressurePa(tempC)
  if (pSat <= 0) return 0
  return (partialPressurePa / pSat) * 100
}

export function dewPointC(partialPressurePa: number): number {
  let lo = -30
  let hi = 100
  const target = Math.max(50, Math.min(101325, partialPressurePa))
  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi)
    if (waterSaturationVaporPressurePa(mid) < target) {
      lo = mid
    } else {
      hi = mid
    }
  }
  return 0.5 * (lo + hi)
}

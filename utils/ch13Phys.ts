/**
 * Pure physics helpers and constants for Chapter 13: The Transfer of Heat (熱的傳遞)
 * Uses relative imports only so Vitest and nuxt.config.ts resolve cleanly.
 */

export const STEFAN_BOLTZMANN = 5.67e-8 // W/(m²·K⁴)
export const CALORIE_TO_JOULE = 4186 // J / nutritional Calorie
export const ZERO_C_K = 273.15
export const R_VALUE_SI_TO_IMPERIAL = 5.67826 // (ft²·°F·hr/BTU) per (m²·K/W)

export interface ThermalMaterial {
  id: string
  nameZh: string
  k: number // J/(s·m·C°) = W/(m·K)
  category: 'metal' | 'insulator' | 'other'
}

export const THERMAL_MATERIALS: ThermalMaterial[] = [
  { id: 'diamond', nameZh: '鑽石', k: 2450, category: 'other' },
  { id: 'silver', nameZh: '銀', k: 420, category: 'metal' },
  { id: 'copper', nameZh: '銅', k: 390, category: 'metal' },
  { id: 'aluminum', nameZh: '鋁', k: 240, category: 'metal' },
  { id: 'brass', nameZh: '黃銅', k: 110, category: 'metal' },
  { id: 'iron', nameZh: '鐵', k: 79, category: 'metal' },
  { id: 'steel', nameZh: '不鏽鋼', k: 14, category: 'metal' },
  { id: 'ice', nameZh: '冰 (0 °C)', k: 2.2, category: 'other' },
  { id: 'concrete', nameZh: '混凝土', k: 1.1, category: 'other' },
  { id: 'glass', nameZh: '玻璃', k: 0.8, category: 'other' },
  { id: 'water', nameZh: '水', k: 0.6, category: 'other' },
  { id: 'bodyfat', nameZh: '體脂肪', k: 0.2, category: 'other' },
  { id: 'oak', nameZh: '橡木', k: 0.15, category: 'other' },
  { id: 'plywood', nameZh: '夾板', k: 0.08, category: 'insulator' },
  { id: 'wool', nameZh: '羊毛', k: 0.04, category: 'insulator' },
  { id: 'insulation', nameZh: '隔熱棉', k: 0.03, category: 'insulator' },
  { id: 'air', nameZh: '靜止空氣', k: 0.0256, category: 'insulator' },
  { id: 'down', nameZh: '鵝絨', k: 0.025, category: 'insulator' },
  { id: 'styrofoam', nameZh: '保麗龍', k: 0.01, category: 'insulator' }
]

export interface EmissivityPreset {
  id: string
  nameZh: string
  emissivity: number
}

export const EMISSIVITY_PRESETS: EmissivityPreset[] = [
  { id: 'blackbody', nameZh: '完美黑體', emissivity: 1.0 },
  { id: 'lampblack', nameZh: '燈煙黑表面', emissivity: 0.97 },
  { id: 'stove', nameZh: '鑄鐵暖爐', emissivity: 0.9 },
  { id: 'skin_ir', nameZh: '人體皮膚 (紅外)', emissivity: 0.98 },
  { id: 'skin_vis', nameZh: '人體皮膚 (可見光)', emissivity: 0.7 },
  { id: 'silver', nameZh: '拋光銀面', emissivity: 0.1 },
  { id: 'foil', nameZh: '反光鋁箔', emissivity: 0.05 }
]

// --- 13.2: Conduction ---

export function conductionPower(k: number, areaM2: number, deltaT: number, thicknessM: number): number {
  if (thicknessM <= 0) return 0
  return (k * areaM2 * deltaT) / thicknessM
}

export function conductionHeat(
  k: number,
  areaM2: number,
  deltaT: number,
  thicknessM: number,
  timeS: number
): number {
  return conductionPower(k, areaM2, deltaT, thicknessM) * Math.max(0, timeS)
}

export function barTempAtDistance(tCold: number, tHot: number, distFromColdM: number, totalLengthM: number): number {
  if (totalLengthM <= 0) return tCold
  const frac = Math.min(1, Math.max(0, distFromColdM / totalLengthM))
  return tCold + (tHot - tCold) * frac
}

export function rValueSI(thicknessM: number, k: number): number {
  if (k <= 0) return 0
  return thicknessM / k
}

export function rValueImperialFromSI(rSI: number): number {
  return rSI * R_VALUE_SI_TO_IMPERIAL
}

export interface SlabLayer {
  k: number
  L: number
}

export function layeredConduction(
  layers: SlabLayer[],
  areaM2: number,
  tHot: number,
  tCold: number
): { powerW: number; totalRSI: number; interfaceTemps: number[]; heatPerHourJ: number } {
  const rs = layers.map((layer) => rValueSI(layer.L, layer.k))
  const totalRSI = rs.reduce((sum, r) => sum + r, 0)
  if (totalRSI <= 0) {
    return { powerW: 0, totalRSI: 0, interfaceTemps: [], heatPerHourJ: 0 }
  }
  const powerW = (areaM2 * (tHot - tCold)) / totalRSI
  const interfaceTemps: number[] = []
  let currT = tHot
  for (let i = 0; i < layers.length - 1; i++) {
    currT -= (tHot - tCold) * (rs[i] / totalRSI)
    interfaceTemps.push(currT)
  }
  return {
    powerW,
    totalRSI,
    interfaceTemps,
    heatPerHourJ: powerW * 3600
  }
}

export function parallelConductionPower(
  branches: Array<{ k: number; A: number; L: number }>,
  deltaT: number
): number {
  return branches.reduce((sum, b) => sum + conductionPower(b.k, b.A, deltaT, b.L), 0)
}

export function windowHeatLossFraction(
  wall: { k: number; A: number; L: number },
  win: { k: number; A: number; L: number }
): number {
  const pWall = conductionPower(wall.k, wall.A, 1, wall.L)
  const pWin = conductionPower(win.k, win.A, 1, win.L)
  const total = pWall + pWin
  return total > 0 ? pWin / total : 0
}

// --- 13.3: Radiation ---

export function celsiusToKelvin(c: number): number {
  return c + ZERO_C_K
}

export function radiationPower(emissivity: number, tempK: number, areaM2: number): number {
  const t = Math.max(0, tempK)
  return emissivity * STEFAN_BOLTZMANN * Math.pow(t, 4) * Math.max(0, areaM2)
}

export function netRadiationPower(
  emissivity: number,
  areaM2: number,
  objTempK: number,
  envTempK: number
): number {
  const t = Math.max(0, objTempK)
  const t0 = Math.max(0, envTempK)
  return emissivity * STEFAN_BOLTZMANN * Math.max(0, areaM2) * (Math.pow(t, 4) - Math.pow(t0, 4))
}

export function starRadiusFromPower(powerW: number, tempK: number, emissivity = 1): number {
  if (tempK <= 0 || emissivity <= 0 || powerW <= 0) return 0
  const area = powerW / (emissivity * STEFAN_BOLTZMANN * Math.pow(tempK, 4))
  return Math.sqrt(area / (4 * Math.PI))
}

export function tempRatioForSamePower(eA: number, eB: number): number {
  if (eA <= 0) return 0
  return Math.pow(eB / eA, 0.25)
}

export function blackbodyGlowColor(tempK: number): string {
  if (tempK < 750) return '#334155' // invisible IR (dark slate)
  if (tempK < 1100) return '#b91c1c' // dull red glow
  if (tempK < 1600) return '#ea580c' // bright orange-red
  if (tempK < 2500) return '#f59e0b' // warm incandescent
  if (tempK < 4500) return '#fde047' // yellowish
  return '#e0f2fe' // white-blue hot
}

export function formatSci(val: number, digits = 2): string {
  const abs = Math.abs(val)
  if (abs === 0) return '0'
  if (abs >= 1e5 || abs < 1e-2) return val.toExponential(digits)
  return val.toFixed(digits)
}

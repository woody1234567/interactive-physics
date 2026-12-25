/**
 * Pure physics helpers and constants for Chapter 11: Fluids (流體力學)
 * Uses relative imports only so Vitest and nuxt.config.ts resolve cleanly.
 */

export const G_ACCEL = 9.8
export const WATER_DENSITY_4C = 1000 // kg/m³
export const SEAWATER_DENSITY = 1025 // kg/m³
export const ATM_PA = 1.013e5 // Pa
export const MERCURY_DENSITY = 13600 // kg/m³
export const MMHG_TO_PA = 133.322 // Pa / mmHg
export const PSI_PER_ATM = 14.7
export const POISE_TO_PAS = 0.1 // Pa·s / poise

export interface DensitySubstance {
  id: string
  nameZh: string
  nameEn: string
  category: 'solid' | 'liquid' | 'gas'
  density: number // kg/m³
}

export const COMMON_DENSITIES: DensitySubstance[] = [
  { id: 'helium', nameZh: '氦氣', nameEn: 'Helium', category: 'gas', density: 0.179 },
  { id: 'air', nameZh: '空氣', nameEn: 'Air', category: 'gas', density: 1.29 },
  { id: 'co2', nameZh: '二氧化碳', nameEn: 'Carbon dioxide', category: 'gas', density: 1.98 },
  { id: 'pine', nameZh: '黃松木', nameEn: 'Yellow pine', category: 'solid', density: 550 },
  { id: 'oil', nameZh: '液壓油', nameEn: 'Hydraulic oil', category: 'liquid', density: 800 },
  { id: 'ethanol', nameZh: '乙醇', nameEn: 'Ethyl alcohol', category: 'liquid', density: 806 },
  { id: 'ice', nameZh: '冰', nameEn: 'Ice', category: 'solid', density: 917 },
  { id: 'water', nameZh: '純水 (4 °C)', nameEn: 'Water (4 °C)', category: 'liquid', density: 1000 },
  { id: 'seawater', nameZh: '海水', nameEn: 'Seawater', category: 'liquid', density: 1025 },
  { id: 'blood', nameZh: '全血 (37 °C)', nameEn: 'Blood (whole)', category: 'liquid', density: 1060 },
  { id: 'concrete', nameZh: '混凝土', nameEn: 'Concrete', category: 'solid', density: 2200 },
  { id: 'aluminum', nameZh: '鋁', nameEn: 'Aluminum', category: 'solid', density: 2700 },
  { id: 'steel', nameZh: '鋼／鐵', nameEn: 'Iron / Steel', category: 'solid', density: 7860 },
  { id: 'copper', nameZh: '銅', nameEn: 'Copper', category: 'solid', density: 8890 },
  { id: 'lead', nameZh: '鉛', nameEn: 'Lead', category: 'solid', density: 11300 },
  { id: 'mercury', nameZh: '水銀', nameEn: 'Mercury', category: 'liquid', density: 13600 },
  { id: 'gold', nameZh: '金', nameEn: 'Gold', category: 'solid', density: 19300 }
]

export interface ViscositySubstance {
  id: string
  nameZh: string
  nameEn: string
  viscosity: number // Pa·s
  density: number // kg/m³
}

export const COMMON_VISCOSITIES: ViscositySubstance[] = [
  { id: 'air', nameZh: '空氣', nameEn: 'Air', viscosity: 1.8e-5, density: 1.29 },
  { id: 'water', nameZh: '水 (20 °C)', nameEn: 'Water', viscosity: 1.0e-3, density: 1000 },
  { id: 'injection', nameZh: '注射藥液', nameEn: 'Medication solution', viscosity: 1.5e-3, density: 1000 },
  { id: 'blood', nameZh: '血液 (37 °C)', nameEn: 'Whole blood', viscosity: 4.0e-3, density: 1060 },
  { id: 'oil', nameZh: '潤滑油', nameEn: 'Oil', viscosity: 0.14, density: 880 },
  { id: 'glycerin', nameZh: '甘油', nameEn: 'Glycerin', viscosity: 0.934, density: 1260 }
]

// --- 11.1 & 11.2: Density, Specific Gravity & Pressure ---

export function calcDensity(massKg: number, volumeM3: number): number {
  if (volumeM3 <= 0) return 0
  return massKg / volumeM3
}

export function calcMassFromDensity(density: number, volumeM3: number): number {
  return density * Math.max(0, volumeM3)
}

export function calcWeightFromDensity(density: number, volumeM3: number, g = G_ACCEL): number {
  return calcMassFromDensity(density, volumeM3) * g
}

export function calcSpecificGravity(density: number): number {
  return density / WATER_DENSITY_4C
}

export function calcPressure(forceN: number, areaM2: number): number {
  if (areaM2 <= 0) return 0
  return forceN / areaM2
}

export function calcForceFromPressure(pressurePa: number, areaM2: number): number {
  return pressurePa * Math.max(0, areaM2)
}

export function calcAreaCircle(radiusM: number): number {
  const r = Math.max(0, radiusM)
  return Math.PI * r * r
}

export function convertPressureUnits(pressurePa: number): {
  pa: number
  kpa: number
  atm: number
  mmHg: number
  psi: number
} {
  return {
    pa: pressurePa,
    kpa: pressurePa / 1000,
    atm: pressurePa / ATM_PA,
    mmHg: pressurePa / MMHG_TO_PA,
    psi: (pressurePa / ATM_PA) * PSI_PER_ATM
  }
}

// --- 11.3 & 11.4: Hydrostatic Pressure & Gauges ---

export function calcHydrostaticPressure(
  surfacePressurePa: number,
  density: number,
  depthM: number,
  g = G_ACCEL
): number {
  return surfacePressurePa + density * g * depthM
}

export function calcGaugePressure(density: number, heightM: number, g = G_ACCEL): number {
  return density * g * heightM
}

export function calcAbsolutePressure(atmPressurePa: number, gaugePressurePa: number): number {
  return atmPressurePa + gaugePressurePa
}

export function calcBarometerHeight(
  atmPressurePa: number,
  fluidDensity = MERCURY_DENSITY,
  g = G_ACCEL
): number {
  if (fluidDensity <= 0 || g <= 0) return 0
  return atmPressurePa / (fluidDensity * g)
}

export function calcMaxSuctionHeight(
  atmPressurePa = ATM_PA,
  fluidDensity = WATER_DENSITY_4C,
  g = G_ACCEL
): number {
  return calcBarometerHeight(atmPressurePa, fluidDensity, g)
}

/**
 * Total horizontal force on a vertical rectangular dam wall of width W and water depth H.
 * Uses average gauge pressure (0.5 * rho * g * H) times area (W * H).
 */
export function calcDamTotalForce(
  widthM: number,
  depthM: number,
  fluidDensity = WATER_DENSITY_4C,
  g = G_ACCEL
): number {
  const avgGaugeP = 0.5 * fluidDensity * g * Math.max(0, depthM)
  return avgGaugeP * Math.max(0, widthM) * Math.max(0, depthM)
}

// --- 11.5: Pascal's Principle & Hydraulic Lift ---

export interface HydraulicLiftResult {
  area1: number
  area2: number
  mechanicalAdvantage: number
  inputForceN: number
  displacement1M: number
  workInJ: number
  workOutJ: number
}

/**
 * heightDiffM = y1 - y2: positive means output piston (2) is BELOW input piston (1),
 * so fluid column weight reduces the required input force F1.
 */
export function calcHydraulicLift(
  r1M: number,
  r2M: number,
  outputForceN: number,
  heightDiffM = 0,
  fluidDensity = 800,
  outputDispM = 0.1,
  g = G_ACCEL
): HydraulicLiftResult {
  const area1 = calcAreaCircle(r1M)
  const area2 = calcAreaCircle(r2M)
  if (area1 <= 0 || area2 <= 0) {
    return {
      area1,
      area2,
      mechanicalAdvantage: 0,
      inputForceN: 0,
      displacement1M: 0,
      workInJ: 0,
      workOutJ: 0
    }
  }
  const mechanicalAdvantage = area2 / area1
  const idealF1 = outputForceN * (area1 / area2)
  const inputForceN = idealF1 - fluidDensity * g * heightDiffM * area1
  const displacement1M = outputDispM * mechanicalAdvantage
  const workInJ = idealF1 * displacement1M
  const workOutJ = outputForceN * outputDispM
  return {
    area1,
    area2,
    mechanicalAdvantage,
    inputForceN,
    displacement1M,
    workInJ,
    workOutJ
  }
}

// --- 11.6: Archimedes' Principle & Buoyancy ---

export type FloatingState = 'float' | 'neutral' | 'sink'

export function calcBuoyantForce(
  fluidDensity: number,
  displacedVolumeM3: number,
  g = G_ACCEL
): number {
  return fluidDensity * Math.max(0, displacedVolumeM3) * g
}

export function calcFloatingState(objDensity: number, fluidDensity: number): FloatingState {
  const rel = objDensity / Math.max(fluidDensity, 1e-9)
  if (Math.abs(rel - 1) < 1e-3) return 'neutral'
  return rel < 1 ? 'float' : 'sink'
}

export function calcSubmergedFraction(objDensity: number, fluidDensity: number): number {
  if (fluidDensity <= 0) return 1
  return Math.min(1, Math.max(0, objDensity / fluidDensity))
}

export function calcRaftDraft(objDensity: number, fluidDensity: number, heightM: number): number {
  return calcSubmergedFraction(objDensity, fluidDensity) * Math.max(0, heightM)
}

export function calcApparentWeight(
  objDensity: number,
  fluidDensity: number,
  volumeM3: number,
  g = G_ACCEL
): number {
  const weight = calcWeightFromDensity(objDensity, volumeM3, g)
  const fb = calcBuoyantForce(fluidDensity, volumeM3, g)
  return weight - fb
}

export function calcBalloonPayload(
  volumeM3: number,
  airDensity: number,
  gasDensity: number,
  g = G_ACCEL
): number {
  return Math.max(0, (airDensity - gasDensity) * volumeM3 * g)
}

// --- 11.7 & 11.8: Continuity Equation ---

export function calcVolumeFlowRate(areaM2: number, speedMs: number): number {
  return Math.max(0, areaM2) * Math.max(0, speedMs)
}

export function calcMassFlowRate(density: number, areaM2: number, speedMs: number): number {
  return Math.max(0, density) * calcVolumeFlowRate(areaM2, speedMs)
}

export function calcContinuitySpeed(area1M2: number, speed1Ms: number, area2M2: number): number {
  if (area2M2 <= 0) return 0
  return (area1M2 * speed1Ms) / area2M2
}

export function calcContinuityRadiusRatio(speed2Ms: number, speed1Ms: number): number {
  if (speed1Ms <= 0 || speed2Ms <= 0) return 1
  return Math.sqrt(speed2Ms / speed1Ms)
}

// --- 11.9 & 11.10: Bernoulli's Equation & Applications ---

export interface BernoulliTerms {
  staticPressure: number // P (Pa)
  dynamicPressure: number // 0.5 * rho * v² (Pa)
  hydrostaticTerm: number // rho * g * y (Pa)
  totalHead: number // P + 0.5*rho*v² + rho*g*y (Pa)
}

export function calcBernoulliTerms(
  pressurePa: number,
  density: number,
  speedMs: number,
  heightM: number,
  g = G_ACCEL
): BernoulliTerms {
  const dynamicPressure = 0.5 * density * speedMs * speedMs
  const hydrostaticTerm = density * g * heightM
  return {
    staticPressure: pressurePa,
    dynamicPressure,
    hydrostaticTerm,
    totalHead: pressurePa + dynamicPressure + hydrostaticTerm
  }
}

export function calcBernoulliPressure(
  p1Pa: number,
  v1Ms: number,
  y1M: number,
  v2Ms: number,
  y2M: number,
  density: number,
  g = G_ACCEL
): number {
  const total1 = p1Pa + 0.5 * density * v1Ms * v1Ms + density * g * y1M
  return total1 - 0.5 * density * v2Ms * v2Ms - density * g * y2M
}

export function calcAirfoilLift(
  vTopMs: number,
  vBottomMs: number,
  airDensity: number,
  wingAreaM2: number
): { deltaP: number; liftN: number } {
  const deltaP = 0.5 * airDensity * (vTopMs * vTopMs - vBottomMs * vBottomMs)
  return {
    deltaP,
    liftN: deltaP * Math.max(0, wingAreaM2)
  }
}

export function calcTorricelliSpeed(
  heightDropM: number,
  topSpeedMs = 0,
  g = G_ACCEL
): number {
  const val = topSpeedMs * topSpeedMs + 2 * g * Math.max(0, heightDropM)
  return Math.sqrt(Math.max(0, val))
}

/**
 * Horizontal jet range from a side hole at depth h below surface,
 * when the hole sits at height hAboveGround above the floor.
 */
export function calcTorricelliRange(depthBelowSurfaceM: number, holeHeightAboveFloorM: number): number {
  const v = calcTorricelliSpeed(depthBelowSurfaceM)
  const fallTime = Math.sqrt((2 * Math.max(0, holeHeightAboveFloorM)) / G_ACCEL)
  return v * fallTime
}

// --- 11.11: Viscous Flow & Poiseuille's Law ---

export function calcViscousShearForce(
  viscosityPas: number,
  areaM2: number,
  speedMs: number,
  thicknessM: number
): number {
  if (thicknessM <= 0) return 0
  return (viscosityPas * areaM2 * speedMs) / thicknessM
}

export function calcPoiseuilleFlowRate(
  radiusM: number,
  deltaPPa: number,
  viscosityPas: number,
  lengthM: number
): number {
  if (viscosityPas <= 0 || lengthM <= 0 || radiusM <= 0) return 0
  return (Math.PI * Math.pow(radiusM, 4) * deltaPPa) / (8 * viscosityPas * lengthM)
}

export function calcPoiseuillePressureDrop(
  flowRateM3s: number,
  radiusM: number,
  viscosityPas: number,
  lengthM: number
): number {
  if (radiusM <= 0) return 0
  return (8 * viscosityPas * lengthM * flowRateM3s) / (Math.PI * Math.pow(radiusM, 4))
}

export function calcReynoldsNumber(
  meanSpeedMs: number,
  density: number,
  radiusM: number,
  viscosityPas: number
): number {
  if (viscosityPas <= 0) return 0
  return (2 * meanSpeedMs * density * radiusM) / viscosityPas
}

export function calcStokesDrag(viscosityPas: number, radiusM: number, speedMs: number): number {
  return 6 * Math.PI * viscosityPas * radiusM * speedMs
}

/**
 * Generates normalized parabolic laminar velocity profile points v(r)/v_max = 1 - (r/R)²
 * for r/R in [-1, 1].
 */
export function buildParabolicProfilePoints(steps = 20): Array<{ rNorm: number; vNorm: number }> {
  const pts: Array<{ rNorm: number; vNorm: number }> = []
  for (let i = 0; i <= steps; i++) {
    const rNorm = -1 + (2 * i) / steps
    pts.push({ rNorm, vNorm: Math.max(0, 1 - rNorm * rNorm) })
  }
  return pts
}

/**
 * Formats scientific or decimal values cleanly for UI readouts.
 */
export function formatCompact(value: number, digits = 2): string {
  const abs = Math.abs(value)
  if (abs === 0) return '0'
  if (abs >= 1e5 || (abs > 0 && abs < 1e-2)) {
    return value.toExponential(digits)
  }
  return value.toFixed(digits)
}

export const G_ACCEL = 9.8
export const SPEED_OF_LIGHT = 3.0e8
export const WATTS_PER_HP = 745.7
export const JOULES_PER_CALORIE = 4186

export type WorkClassification = 'positive' | 'zero' | 'negative'

export interface ConstantForceWorkResult {
  fParallel: number
  fPerp: number
  work: number
  classification: WorkClassification
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180
}

export function computeWorkConstantForce(
  forceN: number,
  thetaDeg: number,
  displacementM: number
): ConstantForceWorkResult {
  const rad = degToRad(thetaDeg)
  const rawParallel = forceN * Math.cos(rad)
  const fParallel = Math.abs(rawParallel) < 1e-9 ? 0 : rawParallel
  const fPerp = forceN * Math.sin(rad)
  const rawWork = fParallel * displacementM
  const work = Math.abs(rawWork) < 1e-9 ? 0 : rawWork

  let classification: WorkClassification = 'zero'
  if (work > 1e-6) classification = 'positive'
  else if (work < -1e-6) classification = 'negative'

  return { fParallel, fPerp, work, classification }
}

export function computeKineticEnergy(massKg: number, speedMs: number): number {
  return 0.5 * massKg * speedMs * speedMs
}

export interface WorkEnergyResult {
  ke0: number
  keF: number
  netWork: number
  vf: number
  valid: boolean
}

export function computeWorkEnergyFinalSpeed(
  massKg: number,
  v0Ms: number,
  netWorkJ: number
): WorkEnergyResult {
  const ke0 = computeKineticEnergy(massKg, v0Ms)
  const keF = ke0 + netWorkJ
  if (massKg <= 0 || keF < 0) {
    return { ke0, keF: Math.max(0, keF), netWork: netWorkJ, vf: 0, valid: false }
  }
  const vf = Math.sqrt((2 * keF) / massKg)
  return { ke0, keF, netWork: netWorkJ, vf, valid: true }
}

export interface DownhillSkiingResult {
  gravityParallel: number
  netForce: number
  netWork: number
  ke0: number
  keF: number
  vf: number
  valid: boolean
}

export function computeDownhillSkiing(
  massKg: number,
  slopeDeg: number,
  v0Ms: number,
  frictionN: number,
  distanceM: number,
  g = G_ACCEL
): DownhillSkiingResult {
  const gravityParallel = massKg * g * Math.sin(degToRad(slopeDeg))
  const netForce = gravityParallel - frictionN
  const netWork = netForce * distanceM
  const we = computeWorkEnergyFinalSpeed(massKg, v0Ms, netWork)
  return {
    gravityParallel,
    netForce,
    netWork,
    ke0: we.ke0,
    keF: we.keF,
    vf: we.vf,
    valid: we.valid
  }
}

export type VariableForceProfile = 'compound-bow' | 'spring' | 'mixed-step'

/**
 * Piecewise-smooth approximation of a compound bow draw-force curve:
 * rises steeply to a 180 N peak at s = 0.306 m, then lets off 40% to 108 N at s = 0.500 m.
 * Total area over [0, 0.500] m is tuned close to ~60.5 J.
 */
export function evaluateVariableForce(
  profile: VariableForceProfile,
  s: number,
  springK = 240
): number {
  const x = Math.max(0, s)
  if (profile === 'spring') {
    return springK * x
  }
  if (profile === 'compound-bow') {
    if (x <= 0.14) {
      return (x / 0.14) * 150
    }
    if (x <= 0.306) {
      const t = (x - 0.14) / (0.306 - 0.14)
      return 150 + 30 * Math.sin((t * Math.PI) / 2)
    }
    if (x <= 0.5) {
      const t = (x - 0.306) / (0.5 - 0.306)
      // Smooth let-off curve from 180 N down to 108 N
      return 108 + 72 * Math.cos((t * Math.PI) / 2)
    }
    return 108
  }
  // mixed-step profile: positive drive then opposing braking region
  if (x <= 0.2) return 140
  if (x <= 0.35) return 70
  return -90
}

export interface RiemannRect {
  x: number
  dx: number
  force: number
  area: number
}

export interface VariableWorkResult {
  rects: RiemannRect[]
  riemannWork: number
  exactWork: number
}

export function computeVariableForceWork(
  profile: VariableForceProfile,
  sEnd: number,
  nRects: number,
  springK = 240
): VariableWorkResult {
  const sMax = Math.max(0, sEnd)
  const count = Math.max(1, Math.round(nRects))
  const dx = sMax / count
  const rects: RiemannRect[] = []
  let riemannWork = 0

  for (let i = 0; i < count; i++) {
    const x = i * dx
    const mid = x + dx / 2
    const force = evaluateVariableForce(profile, mid, springK)
    const area = force * dx
    rects.push({ x, dx, force, area })
    riemannWork += area
  }

  // High-resolution reference integral (midpoint rule with 400 slices)
  const refN = 400
  const refDx = sMax / refN
  let exactWork = 0
  if (profile === 'spring') {
    exactWork = 0.5 * springK * sMax * sMax
  } else {
    for (let i = 0; i < refN; i++) {
      exactWork += evaluateVariableForce(profile, (i + 0.5) * refDx, springK) * refDx
    }
  }

  return { rects, riemannWork, exactWork }
}

export function computeGravitationalPE(
  massKg: number,
  heightM: number,
  refHeightM = 0,
  g = G_ACCEL
): number {
  return massKg * g * (heightM - refHeightM)
}

export function computeGravityWork(
  massKg: number,
  h0M: number,
  hfM: number,
  g = G_ACCEL
): number {
  return massKg * g * (h0M - hfM)
}

export interface PathComparisonResult {
  gravityWorkOneWay: number
  gravityWorkRoundTrip: number
  frictionWorkPathA: number
  frictionWorkPathB: number
  frictionWorkRoundTripA: number
  frictionWorkRoundTripB: number
}

export function computePathWorkComparison(
  massKg: number,
  h0M: number,
  hfM: number,
  pathALengthM: number,
  pathBLengthM: number,
  normalForceRatio: number,
  muK: number,
  g = G_ACCEL
): PathComparisonResult {
  const gravityWorkOneWay = computeGravityWork(massKg, h0M, hfM, g)
  const avgFriction = muK * massKg * g * normalForceRatio
  const frictionWorkPathA = -avgFriction * pathALengthM
  const frictionWorkPathB = -avgFriction * pathBLengthM

  return {
    gravityWorkOneWay,
    gravityWorkRoundTrip: 0,
    frictionWorkPathA,
    frictionWorkPathB,
    frictionWorkRoundTripA: frictionWorkPathA * 2,
    frictionWorkRoundTripB: frictionWorkPathB * 2
  }
}

export interface EnergyBalanceResult {
  ke0: number
  pe0: number
  e0: number
  wnc: number
  eF: number
  peF: number
  keF: number
  vf: number
  valid: boolean
}

export function computeEnergyBalance(
  massKg: number,
  h0M: number,
  v0Ms: number,
  hfM: number,
  wncJ: number,
  g = G_ACCEL
): EnergyBalanceResult {
  const ke0 = computeKineticEnergy(massKg, v0Ms)
  const pe0 = computeGravitationalPE(massKg, h0M, 0, g)
  const e0 = ke0 + pe0
  const eF = e0 + wncJ
  const peF = computeGravitationalPE(massKg, hfM, 0, g)
  const keF = eF - peF

  if (massKg <= 0 || keF < 0) {
    return { ke0, pe0, e0, wnc: wncJ, eF, peF, keF: Math.max(0, keF), vf: 0, valid: false }
  }
  const vf = Math.sqrt((2 * keF) / massKg)
  return { ke0, pe0, e0, wnc: wncJ, eF, peF, keF, vf, valid: true }
}

export function solveNonconservativeWork(
  massKg: number,
  h0M: number,
  v0Ms: number,
  hfM: number,
  vfMs: number,
  g = G_ACCEL
): number {
  const e0 = computeKineticEnergy(massKg, v0Ms) + computeGravitationalPE(massKg, h0M, 0, g)
  const eF = computeKineticEnergy(massKg, vfMs) + computeGravitationalPE(massKg, hfM, 0, g)
  return eF - e0
}

export interface PowerMetrics {
  watts: number
  hp: number
}

export function computeAveragePower(workJ: number, timeS: number): PowerMetrics {
  if (timeS <= 0) return { watts: 0, hp: 0 }
  const watts = workJ / timeS
  return { watts, hp: watts / WATTS_PER_HP }
}

export function computeForceVelocityPower(forceN: number, speedMs: number): PowerMetrics {
  const watts = forceN * speedMs
  return { watts, hp: watts / WATTS_PER_HP }
}

export function computeClimbHeightFromEnergy(
  energyJ: number,
  massKg: number,
  efficiency: number,
  g = G_ACCEL
): number {
  if (massKg <= 0) return 0
  return (energyJ * Math.max(0, Math.min(1, efficiency))) / (massKg * g)
}

export function computeRestEnergy(massKg: number): number {
  return massKg * SPEED_OF_LIGHT * SPEED_OF_LIGHT
}

export interface MetabolicActivity {
  id: string
  labelZh: string
  watts: number
}

export const METABOLIC_ACTIVITIES: MetabolicActivity[] = [
  { id: 'sleep', labelZh: '睡眠', watts: 70 },
  { id: 'sit', labelZh: '靜坐閱讀', watts: 105 },
  { id: 'walk', labelZh: '輕鬆步行 (5 km/h)', watts: 280 },
  { id: 'bike', labelZh: '騎腳踏車 (15 km/h)', watts: 400 },
  { id: 'jog', labelZh: '慢跑 (15 km/h)', watts: 1150 },
  { id: 'sprint', labelZh: '百米衝刺', watts: 1630 }
]

/** Build an SVG polyline string from (x, y) tuples. */
export function buildPolylinePoints(points: Array<[number, number]>): string {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

/** Roller coaster track profile normalized in [0, 1] x -> height in meters (0..130). */
export function evaluateCoasterHeight(t: number, hStart: number): number {
  const u = Math.max(0, Math.min(1, t))
  // Smooth drop from hStart down to 0, small bunny hill in the middle, then final valley
  const drop = hStart * (0.5 * (1 + Math.cos(Math.PI * Math.min(1, u * 1.45))))
  const hill =
    u > 0.55
      ? hStart * 0.28 * Math.pow(Math.sin(((u - 0.55) / 0.45) * Math.PI), 2)
      : 0
  return Math.max(0, Math.min(hStart, drop + hill * 0.85))
}

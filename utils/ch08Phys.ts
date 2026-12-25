export const TWO_PI = 2 * Math.PI

export type AngleUnit = 'rad' | 'deg' | 'rev'

export function angleToRad(value: number, unit: AngleUnit): number {
  if (unit === 'rad') return value
  if (unit === 'deg') return (value * Math.PI) / 180
  return value * TWO_PI
}

export function radToAngle(rad: number, unit: AngleUnit): number {
  if (unit === 'rad') return rad
  if (unit === 'deg') return (rad * 180) / Math.PI
  return rad / TWO_PI
}

export function computeArcLength(radiusM: number, thetaRad: number): number {
  return radiusM * thetaRad
}

export function computeAvgAngularVelocity(deltaThetaRad: number, deltaTS: number): number {
  return deltaTS > 0 ? deltaThetaRad / deltaTS : 0
}

export function computeAvgAngularAcceleration(
  omega0RadS: number,
  omegaRadS: number,
  deltaTS: number
): number {
  return deltaTS > 0 ? (omegaRadS - omega0RadS) / deltaTS : 0
}

export function classifyAngularMotion(
  omegaRadS: number,
  alphaRadS2: number
): 'speeding-up' | 'slowing-down' | 'constant' | 'at-rest' {
  if (Math.abs(omegaRadS) < 1e-6 && Math.abs(alphaRadS2) < 1e-6) return 'at-rest'
  if (Math.abs(alphaRadS2) < 1e-6) return 'constant'
  if (Math.abs(omegaRadS) < 1e-6) return 'speeding-up'
  return omegaRadS * alphaRadS2 > 0 ? 'speeding-up' : 'slowing-down'
}

export interface RotationalKinematicsResult {
  omega: number
  theta: number
  alpha: number
  t: number
}

export function solveOmegaFromTime(omega0: number, alpha: number, t: number): RotationalKinematicsResult {
  const omega = omega0 + alpha * t
  const theta = omega0 * t + 0.5 * alpha * t * t
  return { omega, theta, alpha, t }
}

export function solveOmegaFromTheta(
  omega0: number,
  alpha: number,
  theta: number,
  directionSign: 1 | -1 = 1
): { omega: number; valid: boolean } {
  const rhs = omega0 * omega0 + 2 * alpha * theta
  if (rhs < 0) return { omega: 0, valid: false }
  return { omega: directionSign * Math.sqrt(rhs), valid: true }
}

export function computeTangentialVariables(
  radiusM: number,
  omegaRadS: number,
  alphaRadS2: number
): { vT: number; aT: number } {
  return {
    vT: radiusM * Math.abs(omegaRadS),
    aT: radiusM * Math.abs(alphaRadS2)
  }
}

export interface TotalAccelerationResult {
  aC: number
  aT: number
  aTotal: number
  phiDeg: number
}

export function computeTotalAcceleration(
  radiusM: number,
  omegaRadS: number,
  alphaRadS2: number
): TotalAccelerationResult {
  const aC = radiusM * omegaRadS * omegaRadS
  const aT = radiusM * Math.abs(alphaRadS2)
  const aTotal = Math.hypot(aC, aT)
  const phiDeg = aC > 1e-9 ? (Math.atan2(aT, aC) * 180) / Math.PI : aT > 1e-9 ? 90 : 0
  return { aC, aT, aTotal, phiDeg }
}

export interface RollingMotionResult {
  vCenter: number
  aCenter: number
  distanceM: number
  thetaRad: number
}

export function computeRollingNoSlip(
  radiusM: number,
  omegaRadS: number,
  alphaRadS2 = 0,
  timeS = 1
): RollingMotionResult {
  const omegaFinal = omegaRadS + alphaRadS2 * timeS
  const vCenter = radiusM * omegaFinal
  const aCenter = radiusM * alphaRadS2
  const thetaRad = omegaRadS * timeS + 0.5 * alphaRadS2 * timeS * timeS
  const distanceM = radiusM * thetaRad
  return { vCenter, aCenter, distanceM, thetaRad }
}

export function computeSpeedometerErrorPct(stockRadiusM: number, newRadiusM: number): number {
  if (stockRadiusM <= 0) return 0
  return ((newRadiusM - stockRadiusM) / stockRadiusM) * 100
}

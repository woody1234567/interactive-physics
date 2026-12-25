export const CH07_G = 9.8

export interface ImpulseResult {
  impulse: number
  deltaV: number
  avgForce: number
}

export function computeImpulse(
  massKg: number,
  v0Ms: number,
  vfMs: number,
  deltaTS: number
): ImpulseResult {
  const deltaV = vfMs - v0Ms
  const impulse = massKg * deltaV
  const avgForce = deltaTS > 0 ? impulse / deltaTS : 0
  return { impulse, deltaV, avgForce }
}

export interface StreamImpactResult {
  forceOnStream: number
  forceOnSurface: number
  deltaV: number
}

export function computeStreamImpactForce(
  massRateKgS: number,
  v0Ms: number,
  vfMs: number
): StreamImpactResult {
  const deltaV = vfMs - v0Ms
  const forceOnStream = massRateKgS * deltaV
  return {
    forceOnStream,
    forceOnSurface: -forceOnStream,
    deltaV
  }
}

export interface Collision1DResult {
  vf1: number
  vf2: number
  pInitial: number
  pFinal: number
  kInitial: number
  kFinal: number
  kLost: number
  kLostPct: number
  vcmInitial: number
  vcmFinal: number
}

export function computeCompletelyInelastic(
  m1: number,
  v01: number,
  m2: number,
  v02: number
): Collision1DResult {
  const totalM = m1 + m2
  const pInitial = m1 * v01 + m2 * v02
  const vf = totalM > 0 ? pInitial / totalM : 0
  const pFinal = totalM * vf
  const kInitial = 0.5 * m1 * v01 * v01 + 0.5 * m2 * v02 * v02
  const kFinal = 0.5 * totalM * vf * vf
  const kLost = Math.max(0, kInitial - kFinal)
  const kLostPct = kInitial > 1e-9 ? (kLost / kInitial) * 100 : 0
  const vcm = totalM > 0 ? pInitial / totalM : 0
  return {
    vf1: vf,
    vf2: vf,
    pInitial,
    pFinal,
    kInitial,
    kFinal,
    kLost,
    kLostPct,
    vcmInitial: vcm,
    vcmFinal: vcm
  }
}

export function computeRecoilVelocity(m1: number, vf1: number, m2: number): number {
  if (m2 <= 0) return 0
  return -(m1 * vf1) / m2
}

export function computeElasticCollision1D(
  m1: number,
  v01: number,
  m2: number,
  v02 = 0
): Collision1DResult {
  const totalM = m1 + m2
  if (totalM <= 0) {
    return {
      vf1: 0,
      vf2: 0,
      pInitial: 0,
      pFinal: 0,
      kInitial: 0,
      kFinal: 0,
      kLost: 0,
      kLostPct: 0,
      vcmInitial: 0,
      vcmFinal: 0
    }
  }
  const vf1 = ((m1 - m2) / totalM) * v01 + ((2 * m2) / totalM) * v02
  const vf2 = ((2 * m1) / totalM) * v01 + ((m2 - m1) / totalM) * v02
  const pInitial = m1 * v01 + m2 * v02
  const pFinal = m1 * vf1 + m2 * vf2
  const kInitial = 0.5 * m1 * v01 * v01 + 0.5 * m2 * v02 * v02
  const kFinal = 0.5 * m1 * vf1 * vf1 + 0.5 * m2 * vf2 * vf2
  return {
    vf1,
    vf2,
    pInitial,
    pFinal,
    kInitial,
    kFinal,
    kLost: Math.max(0, kInitial - kFinal),
    kLostPct: 0,
    vcmInitial: pInitial / totalM,
    vcmFinal: pFinal / totalM
  }
}

export interface BallisticPendulumResult {
  vCombined: number
  hMax: number
  kInitial: number
  kAfterCollision: number
  kLost: number
  kLostPct: number
}

export function computeBallisticPendulum(
  mBullet: number,
  mBlock: number,
  vBullet: number,
  g = CH07_G
): BallisticPendulumResult {
  const totalM = mBullet + mBlock
  const vCombined = totalM > 0 ? (mBullet * vBullet) / totalM : 0
  const hMax = (vCombined * vCombined) / (2 * g)
  const kInitial = 0.5 * mBullet * vBullet * vBullet
  const kAfterCollision = 0.5 * totalM * vCombined * vCombined
  const kLost = Math.max(0, kInitial - kAfterCollision)
  const kLostPct = kInitial > 1e-9 ? (kLost / kInitial) * 100 : 0
  return { vCombined, hMax, kInitial, kAfterCollision, kLost, kLostPct }
}

export function solveBallisticBulletSpeed(
  mBullet: number,
  mBlock: number,
  hMax: number,
  g = CH07_G
): number {
  if (mBullet <= 0 || hMax < 0) return 0
  const vCombined = Math.sqrt(2 * g * hMax)
  return ((mBullet + mBlock) / mBullet) * vCombined
}

export interface Collision2DResult {
  px: number
  py: number
  pMag: number
  vfx: number
  vfy: number
  speedF: number
  angleDeg: number
}

export function computeInelasticCollision2D(
  m1: number,
  vx1: number,
  vy1: number,
  m2: number,
  vx2: number,
  vy2: number
): Collision2DResult {
  const totalM = m1 + m2
  const px = m1 * vx1 + m2 * vx2
  const py = m1 * vy1 + m2 * vy2
  const pMag = Math.hypot(px, py)
  const vfx = totalM > 0 ? px / totalM : 0
  const vfy = totalM > 0 ? py / totalM : 0
  const speedF = Math.hypot(vfx, vfy)
  const angleDeg = (Math.atan2(vfy, vfx) * 180) / Math.PI
  return { px, py, pMag, vfx, vfy, speedF, angleDeg }
}

/**
 * Simple 2D equal-mass or general elastic glancing collision using line-of-centers unit vector (nx, ny).
 */
export function computeElasticGlancing2D(
  m1: number,
  vx1: number,
  vy1: number,
  m2: number,
  vx2: number,
  vy2: number,
  impactAngleDeg: number
): { vf1x: number; vf1y: number; vf2x: number; vf2y: number } {
  const rad = (impactAngleDeg * Math.PI) / 180
  const nx = Math.cos(rad)
  const ny = Math.sin(rad)
  const dvx = vx1 - vx2
  const dvy = vy1 - vy2
  const vn = dvx * nx + dvy * ny
  const impulseScalar = (2 * vn) / (1 / m1 + 1 / m2)
  return {
    vf1x: vx1 - (impulseScalar / m1) * nx,
    vf1y: vy1 - (impulseScalar / m1) * ny,
    vf2x: vx2 + (impulseScalar / m2) * nx,
    vf2y: vy2 + (impulseScalar / m2) * ny
  }
}

export interface MassPoint1D {
  m: number
  x: number
}

export function computeCenterOfMass1D(points: MassPoint1D[]): number {
  let sumM = 0
  let sumMX = 0
  for (const p of points) {
    sumM += p.m
    sumMX += p.m * p.x
  }
  return sumM > 0 ? sumMX / sumM : 0
}

export interface MassPoint2D {
  m: number
  x: number
  y: number
}

export function computeCenterOfMass2D(points: MassPoint2D[]): { x: number; y: number } {
  let sumM = 0
  let sumMX = 0
  let sumMY = 0
  for (const p of points) {
    sumM += p.m
    sumMX += p.m * p.x
    sumMY += p.m * p.y
  }
  if (sumM <= 0) return { x: 0, y: 0 }
  return { x: sumMX / sumM, y: sumMY / sumM }
}

export function computeCenterOfMassVelocity(
  m1: number,
  v1: number,
  m2: number,
  v2: number
): number {
  const totalM = m1 + m2
  return totalM > 0 ? (m1 * v1 + m2 * v2) / totalM : 0
}

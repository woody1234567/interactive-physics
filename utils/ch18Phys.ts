// Chapter 18: Electric Forces and Electric Fields — pure physics models

export const CH18_ELEMENTARY_CHARGE = 1.602176634e-19 // C
export const CH18_COULOMB_K = 8.9875517923e9 // N·m^2/C^2
export const CH18_EPSILON_0 = 8.8541878128e-12 // C^2/(N·m^2)

/** Quantized charge q = N * e and electron count */
export function computeElectronCount(chargeC: number): number {
  return Math.abs(chargeC) / CH18_ELEMENTARY_CHARGE
}

/** Charge redistribution when identical conducting spheres touch and separate */
export function computeEqualizedCharges(chargesC: number[]): number {
  if (!chargesC.length) return 0
  return chargesC.reduce((a, b) => a + b, 0) / chargesC.length
}

/** Coulomb force magnitude F = k |q1| |q2| / r^2 */
export function computeCoulombForceMag(q1C: number, q2C: number, rM: number): number {
  const r = Math.max(1e-6, rM)
  return (CH18_COULOMB_K * Math.abs(q1C) * Math.abs(q2C)) / (r * r)
}

/** 2D Coulomb force vector exerted ON target by source */
export function computeCoulombForceVec(
  target: { x: number; y: number; qC: number },
  source: { x: number; y: number; qC: number }
): { fx: number; fy: number; mag: number } {
  const dx = target.x - source.x
  const dy = target.y - source.y
  const r2 = Math.max(1e-8, dx * dx + dy * dy)
  const r = Math.sqrt(r2)
  // Positive product = repulsive (along +r from source to target)
  const signedMag = (CH18_COULOMB_K * target.qC * source.qC) / r2
  const fx = signedMag * (dx / r)
  const fy = signedMag * (dy / r)
  return { fx, fy, mag: Math.abs(signedMag) }
}

/** Point charge electric field vector at (px, py) due to list of charges */
export function computeNetElectricField(
  px: number,
  py: number,
  charges: { x: number; y: number; qC: number }[]
): { ex: number; ey: number; mag: number; angleDeg: number } {
  let ex = 0
  let ey = 0
  for (const ch of charges) {
    const dx = px - ch.x
    const dy = py - ch.y
    const r2 = Math.max(1e-4, dx * dx + dy * dy)
    const r = Math.sqrt(r2)
    const eMag = (CH18_COULOMB_K * ch.qC) / r2
    ex += eMag * (dx / r)
    ey += eMag * (dy / r)
  }
  const mag = Math.hypot(ex, ey)
  const angleDeg = (Math.atan2(ey, ex) * 180) / Math.PI
  return { ex, ey, mag, angleDeg }
}

/** Parallel plate capacitor uniform field E = sigma / epsilon_0 */
export function computeParallelPlateField(chargeDensityCm2: number): number {
  return Math.abs(chargeDensityCm2) / CH18_EPSILON_0
}

/** Electric flux through flat area A at angle phi (deg) from normal: Phi = E * A * cos(phi) */
export function computeElectricFlux(eFieldNc: number, areaM2: number, phiDeg: number): number {
  return eFieldNc * areaM2 * Math.cos((phiDeg * Math.PI) / 180)
}

/** Gauss' law flux for enclosed net charge Q: Phi = Q / epsilon_0 */
export function computeGaussFlux(enclosedChargeC: number): number {
  return enclosedChargeC / CH18_EPSILON_0
}

/** Thin uniformly charged spherical shell field inside (0) and outside (kQ/r^2) */
export function computeSphericalShellField(
  chargeC: number,
  shellRadiusM: number,
  rM: number
): number {
  if (rM < shellRadiusM) return 0
  return (CH18_COULOMB_K * Math.abs(chargeC)) / (rM * rM)
}

/** Trace a smooth electric field line starting at (x0, y0) using normalized RK2/Euler steps */
export function traceFieldLine(
  x0: number,
  y0: number,
  charges: { x: number; y: number; qC: number }[],
  direction: 1 | -1,
  step = 0.08,
  maxSteps = 90,
  bounds = { xMin: -5, xMax: 5, yMin: -3, yMax: 3 }
): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [{ x: x0, y: y0 }]
  let x = x0
  let y = y0
  for (let i = 0; i < maxSteps; i++) {
    const field = computeNetElectricField(x, y, charges)
    if (field.mag < 1e-3) break
    const nx = x + (direction * step * field.ex) / field.mag
    const ny = y + (direction * step * field.ey) / field.mag
    if (nx < bounds.xMin || nx > bounds.xMax || ny < bounds.yMin || ny > bounds.yMax) break
    let hitCharge = false
    for (const ch of charges) {
      if (Math.hypot(nx - ch.x, ny - ch.y) < 0.22) {
        hitCharge = true
        break
      }
    }
    pts.push({ x: nx, y: ny })
    if (hitCharge) break
    x = nx
    y = ny
  }
  return pts
}

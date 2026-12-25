// Pure TypeScript physics helpers for Chapter 5: Dynamics of Uniform Circular Motion

export const G_UNIVERSAL = 6.674e-11
export const M_EARTH = 5.98e24
export const R_EARTH = 6.38e6
export const G_SURF = 9.8

export function degToRadLocal(deg: number): number {
  return (deg * Math.PI) / 180
}

export function radToDegLocal(rad: number): number {
  return (rad * 180) / Math.PI
}

/**
 * Uniform circular motion speed from radius and period (or rpm).
 */
export function circularSpeedFromPeriod(radius: number, periodSec: number): number {
  if (periodSec <= 0) return 0
  return (2 * Math.PI * radius) / periodSec
}

export function periodFromRpm(rpm: number): number {
  if (rpm <= 0) return Infinity
  return 60 / rpm
}

/**
 * Centripetal acceleration ac = v^2 / r (in m/s^2 and in g multiples).
 */
export function centripetalAcceleration(speed: number, radius: number): {
  ac: number
  acInG: number
} {
  const safeR = Math.max(1e-6, radius)
  const ac = (speed * speed) / safeR
  return {
    ac,
    acInG: ac / G_SURF
  }
}

/**
 * Centripetal force Fc = m * v^2 / r.
 */
export function centripetalForce(mass: number, speed: number, radius: number): number {
  const safeR = Math.max(1e-6, radius)
  return (mass * speed * speed) / safeR
}

/**
 * Maximum safe speed on a flat unbanked circular turn: v_max = sqrt(mu_s * r * g).
 */
export function maxFlatTurnSpeed(radius: number, muS: number, g = G_SURF): number {
  return Math.sqrt(Math.max(0, muS * radius * g))
}

/**
 * Frictionless banked curve ideal speed and angle: tan(theta) = v^2 / (r * g).
 */
export function bankedCurveIdealSpeed(radius: number, bankAngleDeg: number, g = G_SURF): number {
  const rad = degToRadLocal(Math.max(0, Math.min(85, bankAngleDeg)))
  return Math.sqrt(Math.max(0, radius * g * Math.tan(rad)))
}

export function bankedCurveIdealAngleDeg(speed: number, radius: number, g = G_SURF): number {
  const safeR = Math.max(1e-6, radius)
  return radToDegLocal(Math.atan((speed * speed) / (safeR * g)))
}

/**
 * Circular orbit velocity and period around a central body of mass M.
 */
export function circularOrbitMetrics(altitudeM: number, centralMass = M_EARTH, centralRadius = R_EARTH): {
  orbitalRadius: number
  speed: number
  periodSec: number
  periodHours: number
  gLocal: number
} {
  const orbitalRadius = centralRadius + Math.max(0, altitudeM)
  const speed = Math.sqrt((G_UNIVERSAL * centralMass) / orbitalRadius)
  const periodSec = (2 * Math.PI * Math.pow(orbitalRadius, 1.5)) / Math.sqrt(G_UNIVERSAL * centralMass)
  const gLocal = (G_UNIVERSAL * centralMass) / (orbitalRadius * orbitalRadius)
  return {
    orbitalRadius,
    speed,
    periodSec,
    periodHours: periodSec / 3600,
    gLocal
  }
}

/**
 * Artificial gravity speed required in a rotating space station of radius r: ac = v^2/r = targetG.
 */
export function artificialGravityParams(radius: number, targetG = G_SURF): {
  speed: number
  periodSec: number
  rpm: number
} {
  const safeR = Math.max(1, radius)
  const speed = Math.sqrt(safeR * targetG)
  const periodSec = (2 * Math.PI * safeR) / speed
  return {
    speed,
    periodSec,
    rpm: 60 / periodSec
  }
}

/**
 * Vertical circular motion normal force at 4 key locations:
 * bottom (1), right (2), top (3), left (4).
 */
export function verticalCircleNormalForce(
  mass: number,
  radius: number,
  speed: number,
  position: 'bottom' | 'side' | 'top',
  g = G_SURF
): {
  fc: number
  normalForce: number
  staysOnTrack: boolean
  minTopSpeed: number
} {
  const fc = centripetalForce(mass, speed, radius)
  const weight = mass * g
  const minTopSpeed = Math.sqrt(Math.max(0, radius * g))
  let normalForce = fc
  if (position === 'bottom') normalForce = fc + weight
  if (position === 'top') normalForce = fc - weight
  return {
    fc,
    normalForce,
    staysOnTrack: position !== 'top' || normalForce >= -1e-6,
    minTopSpeed
  }
}

export function fmtCirc(val: number, digits = 1): string {
  const r = Number(val.toFixed(digits))
  return (Object.is(r, -0) ? 0 : r).toFixed(digits)
}

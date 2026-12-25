// Pure TypeScript physics helpers for Chapter 3: Kinematics in Two Dimensions

export const G_EARTH = 9.8
export const G_MOON = 1.62

export interface Vec2 {
  x: number
  y: number
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180
}

function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI
}

export function vec2Mag(v: Vec2): number {
  return Math.hypot(v.x, v.y)
}

export function vec2AngleDeg(v: Vec2): number {
  return radToDeg(Math.atan2(v.y, v.x))
}

export function vec2Subtract(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x - b.x, y: a.y - b.y }
}

export function vec2Add(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x + b.x, y: a.y + b.y }
}

/**
 * 2D constant-acceleration state at time t (starting from origin r0 = (0, 0)).
 */
export function state2DAtTime(
  v0: Vec2,
  a: Vec2,
  t: number
): { r: Vec2; v: Vec2; speed: number; angleDeg: number } {
  const r: Vec2 = {
    x: v0.x * t + 0.5 * a.x * t * t,
    y: v0.y * t + 0.5 * a.y * t * t
  }
  const v: Vec2 = {
    x: v0.x + a.x * t,
    y: v0.y + a.y * t
  }
  return {
    r,
    v,
    speed: vec2Mag(v),
    angleDeg: vec2AngleDeg(v)
  }
}

/**
 * Horizontal projectile launched from height H above ground with initial horizontal velocity v0x.
 */
export function horizontalProjectileMetrics(v0x: number, height: number, g = G_EARTH): {
  fallTime: number
  rangeX: number
  vxImpact: number
  vyImpact: number
  impactSpeed: number
  impactAngleBelowDeg: number
} {
  const safeH = Math.max(0, height)
  const safeG = Math.max(0.1, g)
  const fallTime = Math.sqrt((2 * safeH) / safeG)
  const rangeX = v0x * fallTime
  const vxImpact = v0x
  const vyImpact = -safeG * fallTime
  const impactSpeed = Math.hypot(vxImpact, vyImpact)
  const impactAngleBelowDeg = radToDeg(Math.atan2(Math.abs(vyImpact), Math.max(1e-9, Math.abs(vxImpact))))
  return {
    fallTime,
    rangeX,
    vxImpact,
    vyImpact,
    impactSpeed,
    impactAngleBelowDeg
  }
}

/**
 * Angled projectile launched from initial height y0 = 0 (or cliff height y0 >= 0).
 */
export function angledProjectileMetrics(
  v0: number,
  angleDeg: number,
  g = G_EARTH,
  initialHeight = 0
): {
  v0x: number
  v0y: number
  timeToApex: number
  maxHeight: number
  flightTime: number
  range: number
  impactVx: number
  impactVy: number
  impactSpeed: number
  levelRangeFormula: number
} {
  const safeG = Math.max(0.1, g)
  const rad = degToRad(angleDeg)
  const v0x = v0 * Math.cos(rad)
  const v0y = v0 * Math.sin(rad)
  const timeToApex = v0y > 0 ? v0y / safeG : 0
  const maxHeight = initialHeight + (v0y > 0 ? (v0y * v0y) / (2 * safeG) : 0)
  const disc = Math.max(0, v0y * v0y + 2 * safeG * Math.max(0, initialHeight))
  const flightTime = (v0y + Math.sqrt(disc)) / safeG
  const range = v0x * flightTime
  const impactVx = v0x
  const impactVy = v0y - safeG * flightTime
  const impactSpeed = Math.hypot(impactVx, impactVy)
  const levelRangeFormula = (v0 * v0 * Math.sin(2 * rad)) / safeG

  return {
    v0x,
    v0y,
    timeToApex,
    maxHeight,
    flightTime,
    range,
    impactVx,
    impactVy,
    impactSpeed,
    levelRangeFormula
  }
}

export function projectileStateAtTime(
  v0: number,
  angleDeg: number,
  t: number,
  g = G_EARTH,
  initialHeight = 0
): { x: number; y: number; vx: number; vy: number; speed: number } {
  const rad = degToRad(angleDeg)
  const v0x = v0 * Math.cos(rad)
  const v0y = v0 * Math.sin(rad)
  const x = v0x * t
  const y = initialHeight + v0y * t - 0.5 * g * t * t
  const vx = v0x
  const vy = v0y - g * t
  return { x, y, vx, vy, speed: Math.hypot(vx, vy) }
}

/**
 * River crossing relative velocity: v_BS = v_BW + v_WS.
 */
export function computeRiverCrossing(
  riverWidth: number,
  boatSpeedInWater: number,
  headingAngleDeg: number,
  currentSpeed: number
): {
  vBW: Vec2
  vWS: Vec2
  vBS: Vec2
  speedShore: number
  shoreAngleDeg: number
  crossingTime: number | null
  driftX: number | null
} {
  // Heading angle measured from +x (downstream); 90 deg means straight across (+y)
  const rad = degToRad(headingAngleDeg)
  const vBW: Vec2 = {
    x: boatSpeedInWater * Math.cos(rad),
    y: boatSpeedInWater * Math.sin(rad)
  }
  const vWS: Vec2 = { x: currentSpeed, y: 0 }
  const vBS = vec2Add(vBW, vWS)
  const speedShore = vec2Mag(vBS)
  const shoreAngleDeg = vec2AngleDeg(vBS)

  if (vBS.y <= 1e-6) {
    return {
      vBW,
      vWS,
      vBS,
      speedShore,
      shoreAngleDeg,
      crossingTime: null,
      driftX: null
    }
  }
  const crossingTime = riverWidth / vBS.y
  const driftX = vBS.x * crossingTime
  return {
    vBW,
    vWS,
    vBS,
    speedShore,
    shoreAngleDeg,
    crossingTime,
    driftX
  }
}

/**
 * Raindrop relative to moving car: v_RC = v_RG - v_CG.
 */
export function computeRainOnRearWindow(
  carSpeed: number,
  rainFallSpeed: number,
  rearWindowAngleFromVerticalDeg: number
): {
  vRC: Vec2
  rainAngleFromVerticalDeg: number
  missesRearWindow: boolean
} {
  const vRC: Vec2 = { x: -carSpeed, y: -rainFallSpeed }
  const rainAngleFromVerticalDeg = radToDeg(Math.atan2(carSpeed, Math.max(0.01, rainFallSpeed)))
  return {
    vRC,
    rainAngleFromVerticalDeg,
    missesRearWindow: rainAngleFromVerticalDeg > rearWindowAngleFromVerticalDeg
  }
}

export function formatVal(value: number, digits = 1): string {
  const rounded = Number(value.toFixed(digits))
  return (Object.is(rounded, -0) ? 0 : rounded).toFixed(digits)
}

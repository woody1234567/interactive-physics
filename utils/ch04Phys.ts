// Pure TypeScript physics helpers for Chapter 4: Forces and Newton's Laws of Motion

export const G_CONST = 6.674e-11
export const MASS_EARTH = 5.98e24
export const RADIUS_EARTH = 6.38e6
export const G_EARTH_SURF = 9.8

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180
}

function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI
}

/**
 * Newton's second law in 1D: a = netF / m
 */
export function acceleration1D(netForce: number, mass: number): number {
  if (mass <= 0) return 0
  return netForce / mass
}

/**
 * Newton's second law in 2D from a list of polar forces (magnitude, angleDeg from +x).
 */
export interface PolarForce {
  label: string
  magnitude: number
  angleDeg: number
}

export function netForce2D(forces: PolarForce[], mass: number): {
  fx: number
  fy: number
  fNet: number
  angleDeg: number
  ax: number
  ay: number
  aMag: number
} {
  let fx = 0
  let fy = 0
  for (const f of forces) {
    const r = degToRad(f.angleDeg)
    fx += f.magnitude * Math.cos(r)
    fy += f.magnitude * Math.sin(r)
  }
  const fNet = Math.hypot(fx, fy)
  const angleDeg = radToDeg(Math.atan2(fy, fx))
  const safeM = Math.max(0.01, mass)
  return {
    fx,
    fy,
    fNet,
    angleDeg,
    ax: fx / safeM,
    ay: fy / safeM,
    aMag: fNet / safeM
  }
}

/**
 * Newton's third law mutual push: equal and opposite force F, different accelerations.
 */
export function mutualPushAccelerations(force: number, m1: number, m2: number): {
  a1: number
  a2: number
} {
  return {
    a1: -force / Math.max(0.01, m1),
    a2: force / Math.max(0.01, m2)
  }
}

/**
 * Universal gravitation F = G * m1 * m2 / r^2
 */
export function gravitationalForce(m1: number, m2: number, r: number): number {
  if (r <= 0) return 0
  return (G_CONST * m1 * m2) / (r * r)
}

export function earthWeightAtAltitude(mass: number, altitudeM: number): {
  r: number
  gLocal: number
  weight: number
} {
  const r = RADIUS_EARTH + Math.max(0, altitudeM)
  const gLocal = (G_CONST * MASS_EARTH) / (r * r)
  return {
    r,
    gLocal,
    weight: mass * gLocal
  }
}

/**
 * Apparent weight in an accelerating elevator: FN = m * (g + a) where +a is upward.
 */
export function elevatorApparentWeight(mass: number, accelUp: number, g = G_EARTH_SURF): {
  trueWeight: number
  apparentWeight: number
  ratio: number
  feelingZh: string
} {
  const trueWeight = mass * g
  const apparentWeight = Math.max(0, mass * (g + accelUp))
  const ratio = trueWeight > 0 ? apparentWeight / trueWeight : 1
  let feelingZh = '視重等於實重（a = 0，靜止或等速）'
  if (apparentWeight <= 1e-3) {
    feelingZh = '完全失重！（a = −g，自由落體）'
  } else if (accelUp > 0.05) {
    feelingZh = '超重感（向上加速或向下減速，F_N > mg）'
  } else if (accelUp < -0.05) {
    feelingZh = '變輕感（向下加速或向上減速，F_N < mg）'
  }
  return { trueWeight, apparentWeight, ratio, feelingZh }
}

/**
 * Static and kinetic friction response to horizontal applied force F >= 0.
 */
export function evaluateFrictionState(
  appliedForce: number,
  normalForce: number,
  muS: number,
  muK: number
): {
  isMoving: boolean
  fsMax: number
  fk: number
  frictionForce: number
  netForce: number
  stateZh: string
} {
  const fsMax = muS * Math.max(0, normalForce)
  const fk = muK * Math.max(0, normalForce)
  if (appliedForce <= fsMax + 1e-6) {
    return {
      isMoving: false,
      fsMax,
      fk,
      frictionForce: Math.max(0, appliedForce),
      netForce: 0,
      stateZh: appliedForce <= 1e-6 ? '未施力，無靜摩擦力' : '靜止平衡（靜摩擦力 fₛ 剛好抵消外力）'
    }
  }
  return {
    isMoving: true,
    fsMax,
    fk,
    frictionForce: fk,
    netForce: appliedForce - fk,
    stateZh: '已開始滑動（動摩擦力 fₖ = μₖF_N 保持定值）'
  }
}

/**
 * Symmetric two-cable hanging weight equilibrium: 2 T sin(theta) = W (theta from horizontal).
 */
export function symmetricHangingTensions(weight: number, angleFromHorizontalDeg: number): {
  tension: number
  horizontalComponent: number
} {
  const rad = degToRad(Math.max(5, Math.min(89, angleFromHorizontalDeg)))
  const tension = weight / (2 * Math.sin(rad))
  return {
    tension,
    horizontalComponent: tension * Math.cos(rad)
  }
}

/**
 * Connected block on incline (m1, angle theta, kinetic friction muK) + hanging block (m2).
 * Positive a means m1 moves UP the incline and m2 moves DOWN.
 */
export function inclinePulleySystem(
  m1: number,
  m2: number,
  angleDeg: number,
  muK = 0,
  g = G_EARTH_SURF
): {
  acceleration: number
  tension: number
  w1Parallel: number
  w1Normal: number
  friction: number
} {
  const rad = degToRad(angleDeg)
  const w1Parallel = m1 * g * Math.sin(rad)
  const w1Normal = m1 * g * Math.cos(rad)
  const w2 = m2 * g
  const fkMag = muK * w1Normal

  // Determine direction of motion tendency
  const drive = w2 - w1Parallel
  let friction = 0
  if (drive > fkMag) {
    friction = fkMag // opposes upward motion of m1
  } else if (drive < -fkMag) {
    friction = -fkMag // opposes downward motion of m1
  } else {
    return { acceleration: 0, tension: w2, w1Parallel, w1Normal, friction: drive }
  }

  const acceleration = (w2 - w1Parallel - friction) / (m1 + m2)
  const tension = m2 * (g - acceleration)
  return {
    acceleration,
    tension,
    w1Parallel,
    w1Normal,
    friction
  }
}

export function fmtForce(val: number, digits = 1): string {
  const r = Number(val.toFixed(digits))
  return (Object.is(r, -0) ? 0 : r).toFixed(digits)
}

// Pure TypeScript physics helpers for Chapter 2: Kinematics in One Dimension

export const GRAVITY_EARTH = 9.8
export const GRAVITY_MOON = 1.62

/**
 * Compute 1D displacement and total path distance for a sequence of positions (x0 -> x1 -> ... -> xn).
 */
export function computeTripDisplacementAndDistance(positions: number[]): {
  x0: number
  xFinal: number
  displacement: number
  distance: number
} {
  if (positions.length === 0) {
    return { x0: 0, xFinal: 0, displacement: 0, distance: 0 }
  }
  const x0 = positions[0] ?? 0
  const xFinal = positions[positions.length - 1] ?? x0
  let distance = 0
  for (let i = 1; i < positions.length; i++) {
    const prev = positions[i - 1] ?? 0
    const curr = positions[i] ?? 0
    distance += Math.abs(curr - prev)
  }
  return {
    x0,
    xFinal,
    displacement: xFinal - x0,
    distance
  }
}

export function computeAverageSpeed(distance: number, elapsedTime: number): number {
  if (elapsedTime <= 0) return 0
  return distance / elapsedTime
}

export function computeAverageVelocity(x0: number, xFinal: number, elapsedTime: number): number {
  if (elapsedTime <= 0) return 0
  return (xFinal - x0) / elapsedTime
}

export function computeAverageAcceleration(v0: number, vFinal: number, elapsedTime: number): number {
  if (elapsedTime <= 0) return 0
  return (vFinal - v0) / elapsedTime
}

export type MotionTrend = 'speeding-up' | 'slowing-down' | 'constant-velocity' | 'starting-from-rest'

/**
 * Classify 1D motion using the signs of velocity v and acceleration a.
 * Deceleration means a points opposite to v (v * a < 0), NOT simply a < 0.
 */
export function classifyVelocityAcceleration(v: number, a: number): {
  trend: MotionTrend
  labelZh: string
  explanationZh: string
} {
  const eps = 1e-6
  if (Math.abs(a) < eps) {
    return {
      trend: 'constant-velocity',
      labelZh: '等速度運動（不加速也不減速）',
      explanationZh: '加速度為零，速度的大小與方向皆保持不變。'
    }
  }
  if (Math.abs(v) < eps) {
    return {
      trend: 'starting-from-rest',
      labelZh: '從靜止開始加速',
      explanationZh: `物體初速為 0，接下來將往 ${a > 0 ? '+x（右）' : '−x（左）'} 方向加速前進。`
    }
  }
  if (v * a > 0) {
    return {
      trend: 'speeding-up',
      labelZh: '加速中（v⃗ 與 a⃗ 同向）',
      explanationZh: `速度與加速度皆朝向 ${v > 0 ? '+x' : '−x'} 方向，速率會持續變大。`
    }
  }
  return {
    trend: 'slowing-down',
    labelZh: '減速中（v⃗ 與 a⃗ 反向）',
    explanationZh: `速度朝 ${v > 0 ? '+x' : '−x'}，加速度朝 ${a > 0 ? '+x' : '−x'}，兩者反向使速率下降（即使 a 為正也可能是減速！）。`
  }
}

export type KinematicMissingVar = 'x' | 'v' | 't' | 'a' | 'v0'

/**
 * Evaluate state (x, v) at time t under constant acceleration a with x0 = 0.
 */
export function kinematicStateAtTime(v0: number, a: number, t: number): {
  x: number
  v: number
} {
  return {
    x: v0 * t + 0.5 * a * t * t,
    v: v0 + a * t
  }
}

/**
 * Solve v² = v0² + 2ax for the velocity(ies) at displacement x.
 */
export function solveVelocityAtDisplacement(v0: number, a: number, x: number): {
  reachable: boolean
  vSquared: number
  roots: number[]
  times: number[]
  turningPointX: number | null
  turningTime: number | null
} {
  const vSquared = v0 * v0 + 2 * a * x
  const turningPointX = Math.abs(a) > 1e-9 ? -(v0 * v0) / (2 * a) : null
  const turningTime = Math.abs(a) > 1e-9 && -v0 / a >= 0 ? -v0 / a : null

  if (vSquared < -1e-6) {
    return {
      reachable: false,
      vSquared,
      roots: [],
      times: [],
      turningPointX,
      turningTime
    }
  }

  const mag = Math.sqrt(Math.max(0, vSquared))
  if (mag < 1e-6) {
    const t = Math.abs(a) > 1e-9 ? -v0 / a : 0
    return {
      reachable: true,
      vSquared: 0,
      roots: [0],
      times: t >= 0 ? [t] : [],
      turningPointX,
      turningTime
    }
  }

  const candidates = [mag, -mag]
  const roots: number[] = []
  const times: number[] = []
  for (const r of candidates) {
    if (Math.abs(a) < 1e-9) {
      if (Math.abs(r - v0) < 1e-6) {
        roots.push(r)
        times.push(Math.abs(v0) > 1e-9 ? x / v0 : 0)
      }
      continue
    }
    const t = (r - v0) / a
    if (t >= -1e-6) {
      roots.push(r)
      times.push(Math.max(0, t))
    }
  }

  return {
    reachable: roots.length > 0,
    vSquared,
    roots,
    times,
    turningPointX,
    turningTime
  }
}

/**
 * Two-segment 1D motion: segment 1 (v01, a1, x1) -> segment 2 (v02 = v1, a2, v2).
 */
export function solveTwoSegmentByFinalVelocity(
  v01: number,
  a1: number,
  x1: number,
  a2: number,
  v2: number
): {
  v1Squared: number
  v1: number | null
  x2: number | null
  totalDisplacement: number | null
  t1: number | null
  t2: number | null
} {
  const v1Squared = v01 * v01 + 2 * a1 * x1
  if (v1Squared < 0 || Math.abs(a2) < 1e-9) {
    return { v1Squared, v1: null, x2: null, totalDisplacement: null, t1: null, t2: null }
  }
  const v1 = Math.sqrt(v1Squared)
  const x2 = (v2 * v2 - v1Squared) / (2 * a2)
  const t1 = Math.abs(a1) > 1e-9 ? (v1 - v01) / a1 : v1 > 0 ? x1 / v1 : 0
  const t2 = (v2 - v1) / a2
  return {
    v1Squared,
    v1,
    x2,
    totalDisplacement: x1 + x2,
    t1,
    t2
  }
}

/**
 * Free-fall / vertical throw kinematics (upward = +y, y0 = 0 at release point).
 */
export function freeFallMetrics(v0: number, g: number, initialHeight = 0): {
  timeToApex: number
  maxHeightAboveLaunch: number
  maxHeightTotal: number
  totalFlightTime: number
  impactVelocity: number
  returnTimeToLaunchHeight: number
} {
  const safeG = Math.max(0.1, g)
  const timeToApex = v0 > 0 ? v0 / safeG : 0
  const maxHeightAboveLaunch = v0 > 0 ? (v0 * v0) / (2 * safeG) : 0
  const maxHeightTotal = initialHeight + maxHeightAboveLaunch
  // Solve initialHeight + v0*t - 0.5*g*t^2 = 0 for positive t
  const disc = Math.max(0, v0 * v0 + 2 * safeG * Math.max(0, initialHeight))
  const totalFlightTime = (v0 + Math.sqrt(disc)) / safeG
  const impactVelocity = v0 - safeG * totalFlightTime
  const returnTimeToLaunchHeight = v0 > 0 ? (2 * v0) / safeG : 0

  return {
    timeToApex,
    maxHeightAboveLaunch,
    maxHeightTotal,
    totalFlightTime,
    impactVelocity,
    returnTimeToLaunchHeight
  }
}

export function freeFallStateAtTime(v0: number, g: number, t: number, initialHeight = 0): {
  y: number
  v: number
  a: number
} {
  const clampedT = Math.max(0, t)
  return {
    y: initialHeight + v0 * clampedT - 0.5 * g * clampedT * clampedT,
    v: v0 - g * clampedT,
    a: -g
  }
}

/**
 * Simple numerical vertical position with quadratic drag for rock vs. paper comparison.
 * k = drag coefficient / mass (1/m). k = 0 reproduces exact free-fall.
 */
export function simulateVerticalDropWithDrag(
  height: number,
  g: number,
  dragPerMass: number,
  tMax: number,
  dt = 0.01
): { t: number; y: number; v: number }[] {
  const points: { t: number; y: number; v: number }[] = [{ t: 0, y: height, v: 0 }]
  let y = height
  let v = 0
  let t = 0
  const steps = Math.ceil(tMax / dt)
  for (let i = 1; i <= steps; i++) {
    t = i * dt
    // Downward velocity is negative; drag opposes downward motion (+k * v^2)
    const a = -g + dragPerMass * v * v
    v += a * dt
    y += v * dt
    if (y <= 0) {
      points.push({ t, y: 0, v })
      break
    }
    if (i % 2 === 0 || i === steps) {
      points.push({ t, y, v })
    }
  }
  return points
}

/**
 * Piecewise-linear position-time trip (3 segments: outgoing, stop, return).
 */
export interface PositionSegment {
  duration: number
  velocity: number
}

export function evaluatePiecewisePosition(segments: PositionSegment[], t: number): {
  x: number
  v: number
  segmentIndex: number
} {
  let elapsed = 0
  let x = 0
  const clampedT = Math.max(0, t)
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i]!
    if (clampedT <= elapsed + seg.duration || i === segments.length - 1) {
      const localT = Math.min(seg.duration, Math.max(0, clampedT - elapsed))
      return {
        x: x + seg.velocity * localT,
        v: seg.velocity,
        segmentIndex: i
      }
    }
    elapsed += seg.duration
    x += seg.velocity * seg.duration
  }
  return { x, v: 0, segmentIndex: Math.max(0, segments.length - 1) }
}

export function computeCurveTangent(v0: number, a: number, t: number): {
  x: number
  v: number
  a: number
} {
  return {
    x: v0 * t + 0.5 * a * t * t,
    v: v0 + a * t,
    a
  }
}

export function formatSigned(value: number, digits = 2): string {
  const rounded = Number(value.toFixed(digits))
  if (Object.is(rounded, -0) || rounded === 0) return (0).toFixed(digits)
  return `${rounded > 0 ? '+' : ''}${rounded.toFixed(digits)}`
}

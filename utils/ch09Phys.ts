export const CH09_G = 9.8

export function computeTorque(forceN: number, radiusM: number, angleDeg: number): {
  leverArm: number
  torque: number
} {
  const rad = (angleDeg * Math.PI) / 180
  const leverArm = radiusM * Math.sin(rad)
  return {
    leverArm,
    torque: forceN * leverArm
  }
}

export function computeDivingBoardForces(
  diverWeightN: number,
  diverDistFromLeftM = 3.9,
  support2DistFromLeftM = 1.4
): { f1Down: number; f2Up: number } {
  const f2Up = (diverWeightN * diverDistFromLeftM) / support2DistFromLeftM
  const f1Down = f2Up - diverWeightN
  return { f1Down, f2Up }
}

export function computeLadderEquilibrium(
  ladderLenM: number,
  ladderWeightN: number,
  personWeightN: number,
  personPosM: number,
  angleDeg: number
): { groundNormal: number; wallForce: number; friction: number } {
  const rad = (angleDeg * Math.PI) / 180
  const cosA = Math.cos(rad)
  const sinA = Math.sin(rad)
  const groundNormal = ladderWeightN + personWeightN
  const wallForce =
    sinA > 1e-6
      ? (ladderWeightN * (ladderLenM / 2) * cosA + personWeightN * personPosM * cosA) /
        (ladderLenM * sinA)
      : 0
  return { groundNormal, wallForce, friction: wallForce }
}

export interface WeightPoint1D {
  weightN: number
  xM: number
}

export function computeCenterOfGravity1D(items: WeightPoint1D[]): number {
  let sumW = 0
  let sumWX = 0
  for (const item of items) {
    sumW += item.weightN
    sumWX += item.weightN * item.xM
  }
  return sumW > 0 ? sumWX / sumW : 0
}

export function computeSuvRollover(
  trackWidthM: number,
  cgHeightM: number,
  curveRadiusM: number,
  g = CH09_G
): { ssf: number; vMax: number } {
  const ssf = cgHeightM > 0 ? trackWidthM / (2 * cgHeightM) : 0
  const vMax = Math.sqrt(Math.max(0, curveRadiusM * g * ssf))
  return { ssf, vMax }
}

export interface InertiaShape {
  id: string
  labelZh: string
  formula: string
  /** Coefficient c in I = c * M * R^2 (for rolling shapes or characteristic dimension L) */
  coeff: number
  rollingEligible: boolean
}

export const INERTIA_SHAPES: InertiaShape[] = [
  { id: 'hoop', labelZh: '薄壁圓環／空心圓柱', formula: 'MR²', coeff: 1.0, rollingEligible: true },
  { id: 'hollow-sphere', labelZh: '薄壁空心球殼', formula: '⅔MR²', coeff: 2 / 3, rollingEligible: true },
  { id: 'solid-disk', labelZh: '實心圓柱／圓盤', formula: '½MR²', coeff: 0.5, rollingEligible: true },
  { id: 'solid-sphere', labelZh: '實心球', formula: '⅖MR²', coeff: 0.4, rollingEligible: true },
  { id: 'rod-center', labelZh: '細桿（軸過中心）', formula: '¹⁄₁₂ML²', coeff: 1 / 12, rollingEligible: false },
  { id: 'rod-end', labelZh: '細桿（軸過一端）', formula: '⅓ML²', coeff: 1 / 3, rollingEligible: false },
  { id: 'sphere-tangent', labelZh: '實心球（軸切表面）', formula: '⁷⁄₅MR²', coeff: 7 / 5, rollingEligible: false }
]

export function computeMomentOfInertiaTwoMass(
  m1: number,
  m2: number,
  rodLengthM: number,
  axisPosM: number
): number {
  const r1 = axisPosM
  const r2 = rodLengthM - axisPosM
  return m1 * r1 * r1 + m2 * r2 * r2
}

export function computeAngularAccelFromTorque(torqueNm: number, inertiaKgM2: number): number {
  return inertiaKgM2 > 0 ? torqueNm / inertiaKgM2 : 0
}

export function computeRollingSpeedAtBottom(
  heightM: number,
  shapeCoeffC: number,
  g = CH09_G
): { vFinal: number; transSharePct: number; rotSharePct: number } {
  const denom = 1 + shapeCoeffC
  const vFinal = Math.sqrt(Math.max(0, (2 * g * heightM) / denom))
  const transSharePct = (1 / denom) * 100
  const rotSharePct = (shapeCoeffC / denom) * 100
  return { vFinal, transSharePct, rotSharePct }
}

export function computeAngularMomentum(inertia: number, omegaRadS: number): {
  L: number
  keRot: number
} {
  return {
    L: inertia * omegaRadS,
    keRot: 0.5 * inertia * omegaRadS * omegaRadS
  }
}

export function computeConservedAngularSpin(
  i0: number,
  omega0: number,
  iFinal: number
): { L: number; omegaFinal: number; ke0: number; keFinal: number } {
  const L = i0 * omega0
  const omegaFinal = iFinal > 0 ? L / iFinal : 0
  return {
    L,
    omegaFinal,
    ke0: 0.5 * i0 * omega0 * omega0,
    keFinal: 0.5 * iFinal * omegaFinal * omegaFinal
  }
}

export function computeEllipticalOrbitSpeed(rP: number, vP: number, rA: number): number {
  return rA > 0 ? (rP * vP) / rA : 0
}

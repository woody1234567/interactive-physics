import { describe, expect, it } from 'vitest'
import {
  addVectors,
  balanceTiltDeg,
  classifyBmi,
  computeBmiImperial,
  computeBmiMetric,
  computeGradeAngleDeg,
  computeHorizonDistance,
  computeVectorSvgScale,
  CONVERSION_SCENARIOS,
  dimsEqual,
  evaluateConversionScenario,
  evaluatePoiseuilleDimension,
  formatCompassDirection,
  formatDimension,
  formatPowerOfTen,
  getMetricPrefixForExponent,
  getNearestScaleExample,
  getQuadrantLabel,
  negateVector,
  rotateVectorToAxes,
  solveRightTriangleFromAngleAndAdjacent,
  solveRightTriangleFromSides,
  subtractVectors,
  sumVectors,
  triangleInequalityBounds,
  vectorAngleDeg,
  vectorFromPolar,
  vectorMagnitude,
  DIM_ACCEL,
  DIM_FLOW_RATE,
  DIM_LENGTH,
  DIM_SPRING_K,
  DIM_TIME,
  DIM_MASS,
  DIM_FORMULA_PRESETS
} from '../utils/ch01Phys'

describe('ch01Phys — Units, Prefixes & Scale', () => {
  it('maps exponents to metric prefixes and nearest scale examples', () => {
    expect(getMetricPrefixForExponent(3).symbol).toBe('k')
    expect(getMetricPrefixForExponent(-9).symbol).toBe('n')
    expect(getMetricPrefixForExponent(-15).symbol).toBe('f')
    expect(formatPowerOfTen(-9)).toBe('10⁻⁹')
    expect(getNearestScaleExample(0).labelZh).toContain('公尺')
  })
})

describe('ch01Phys — Unit Conversion (Factor-Label)', () => {
  it('converts waterfall height 979.0 m to ~3212 ft', () => {
    const scenario = CONVERSION_SCENARIOS.find((s) => s.id === 'waterfall')!
    const res = evaluateConversionScenario(979.0, scenario, [])
    expect(res.isValid).toBe(true)
    expect(res.formattedUnit).toBe('ft')
    expect(res.value).toBeCloseTo(3212.1, 1)
  })

  it('detects invalid unit cancellation when a factor is flipped', () => {
    const scenario = CONVERSION_SCENARIOS.find((s) => s.id === 'waterfall')!
    const res = evaluateConversionScenario(979.0, scenario, ['m-to-ft'])
    expect(res.isValid).toBe(false)
    expect(res.formattedUnit).toContain('m²')
  })

  it('converts 65 mi/h to ~29.1 m/s', () => {
    const scenario = CONVERSION_SCENARIOS.find((s) => s.id === 'speed')!
    const res = evaluateConversionScenario(65, scenario, [])
    expect(res.isValid).toBe(true)
    expect(res.formattedUnit).toBe('m/s')
    expect(res.value).toBeCloseTo(29.06, 1)
  })

  it('converts 1330 ft² to ~123.5 m²', () => {
    const scenario = CONVERSION_SCENARIOS.find((s) => s.id === 'area')!
    const res = evaluateConversionScenario(1330, scenario, [])
    expect(res.isValid).toBe(true)
    expect(res.formattedUnit).toBe('m²')
    expect(res.value).toBeCloseTo(123.5, 0)
  })

  it('converts viscosity 1.78e-3 kg/(s·m) to 0.0178 poise', () => {
    const scenario = CONVERSION_SCENARIOS.find((s) => s.id === 'viscosity')!
    const res = evaluateConversionScenario(1.78e-3, scenario, [])
    expect(res.isValid).toBe(true)
    expect(res.value).toBeCloseTo(0.0178, 5)
  })

  it('matches metric and imperial BMI calculations', () => {
    const bmiImp = computeBmiImperial(180, 71)
    const bmiMet = computeBmiMetric(180 / 2.205, 71 / 12 / 3.281)
    expect(bmiImp).toBeCloseTo(25.1, 1)
    expect(bmiImp).toBeCloseTo(bmiMet, 1)
    expect(classifyBmi(22).labelZh).toBe('正常範圍')
    expect(classifyBmi(26).labelZh).toBe('過重')
  })
})

describe('ch01Phys — Dimensional Analysis', () => {
  it('checks preset formulas accurately', () => {
    const valid = DIM_FORMULA_PRESETS.find((p) => p.id === 'x-half-vt')!
    const invalid = DIM_FORMULA_PRESETS.find((p) => p.id === 'x-half-vt2')!
    const spring = DIM_FORMULA_PRESETS.find((p) => p.id === 'T-spring')!

    expect(dimsEqual(valid.lhs, valid.rhs)).toBe(true)
    expect(dimsEqual(invalid.lhs, invalid.rhs)).toBe(false)
    expect(dimsEqual(spring.lhs, spring.rhs)).toBe(true)
    expect(balanceTiltDeg(valid.lhs, valid.rhs)).toBe(0)
    expect(balanceTiltDeg(invalid.lhs, invalid.rhs)).not.toBe(0)
  })

  it('determines Poiseuille exponent n = 4', () => {
    expect(evaluatePoiseuilleDimension(3).isValid).toBe(false)
    const res4 = evaluatePoiseuilleDimension(4)
    expect(res4.isValid).toBe(true)
    expect(dimsEqual(res4.rhs, DIM_FLOW_RATE)).toBe(true)
    expect(formatDimension(DIM_FLOW_RATE)).toBe('[L]³·[T]⁻¹')
    expect(formatDimension(DIM_ACCEL)).toBe('[L]·[T]⁻²')
    expect(formatDimension(DIM_SPRING_K)).toBe('[M]·[T]⁻²')
    expect(formatDimension(DIM_MASS)).toBe('[M]')
    expect(formatDimension(DIM_TIME)).toBe('[T]')
    expect(formatDimension(DIM_LENGTH)).toBe('[L]')
  })
})

describe('ch01Phys — Trigonometry', () => {
  it('computes building height from shadow 67.2 m and sun angle 50.0°', () => {
    const tri = solveRightTriangleFromAngleAndAdjacent(50.0, 67.2)
    expect(tri.opposite).toBeCloseTo(80.09, 1)
    expect(tri.hSquared).toBeCloseTo(tri.sumLegSquares, 5)
  })

  it('computes lake slope angle and deeper depth from sides', () => {
    const near = solveRightTriangleFromSides(2.25, 14.0)
    expect(near.angleDeg).toBeCloseTo(9.13, 1)
    const far = solveRightTriangleFromAngleAndAdjacent(near.angleDeg, 22.0)
    expect(far.opposite).toBeCloseTo(3.54, 2)
  })

  it('computes horizon distance and road grade angle', () => {
    const d = computeHorizonDistance(1.6)
    expect(d).toBeCloseTo(4518.4, 0)
    expect(computeGradeAngleDeg(12.0)).toBeCloseTo(6.84, 2)
  })
})

describe('ch01Phys — Vectors & Component Addition', () => {
  it('handles negation, compass direction, and quadrant labels', () => {
    const d = vectorFromPolar(1.2, 30)
    const negD = negateVector(d)
    expect(vectorMagnitude(negD)).toBeCloseTo(1.2, 5)
    expect(vectorAngleDeg(negD)).toBeCloseTo(210, 4)
    expect(formatCompassDirection(30)).toBe('東偏北 30.0°')
    expect(formatCompassDirection(90)).toBe('正北 (+y)')
    expect(getQuadrantLabel({ x: -3, y: 4 })).toContain('第二象限')
  })

  it('verifies perpendicular addition and triangle inequality bounds', () => {
    const a = vectorFromPolar(275, 0)
    const b = vectorFromPolar(125, 90)
    const r = addVectors(a, b)
    expect(vectorMagnitude(r)).toBeCloseTo(302.08, 1)
    expect(vectorAngleDeg(r)).toBeCloseTo(24.44, 1)

    const bounds = triangleInequalityBounds(3, 8)
    expect(bounds).toEqual({ min: 5, max: 11 })
  })

  it('verifies vector subtraction A - B = A + (-B)', () => {
    const a = vectorFromPolar(275, 0)
    const b = vectorFromPolar(125, 90)
    const diff = subtractVectors(a, b)
    const addNeg = addVectors(a, negateVector(b))
    expect(diff.x).toBeCloseTo(addNeg.x, 6)
    expect(diff.y).toBeCloseTo(addNeg.y, 6)
  })

  it('verifies component addition example (145 m 20° E of N + 105 m 35° S of E)', () => {
    const a = vectorFromPolar(145, 70) // 20° east of north = 70° CCW from east
    const b = vectorFromPolar(105, -35) // 35° south of east
    const c = sumVectors([a, b])
    expect(a.x).toBeCloseTo(49.59, 1)
    expect(a.y).toBeCloseTo(136.26, 1)
    expect(b.x).toBeCloseTo(86.01, 1)
    expect(b.y).toBeCloseTo(-60.23, 1)
    expect(vectorMagnitude(c)).toBeCloseTo(155.4, 0)
    expect(vectorAngleDeg(c)).toBeCloseTo(29.2, 0)
  })

  it('preserves magnitude under coordinate axis rotation', () => {
    const v = { x: 0, y: -450 }
    const rot = rotateVectorToAxes(v, 35)
    expect(rot.x).toBeCloseTo(-258.11, 1)
    expect(rot.y).toBeCloseTo(-368.62, 1)
    expect(vectorMagnitude(rot)).toBeCloseTo(450, 4)
  })

  it('computes positive SVG scale fitting points inside plot bounds', () => {
    const scale = computeVectorSvgScale([{ x: 200, y: 100 }], 150)
    expect(scale * 200).toBeLessThan(150)
    expect(scale).toBeGreaterThan(0)
  })
})

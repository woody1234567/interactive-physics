import { describe, expect, it } from 'vitest'
import {
  angleToRad,
  classifyAngularMotion,
  computeArcLength,
  computeAvgAngularAcceleration,
  computeAvgAngularVelocity,
  computeRollingNoSlip,
  computeSpeedometerErrorPct,
  computeTangentialVariables,
  computeTotalAcceleration,
  radToAngle,
  solveOmegaFromTheta,
  solveOmegaFromTime
} from '../utils/ch08Phys'

describe('ch08Phys calculations', () => {
  it('converts angles and computes satellite arc length', () => {
    const thetaRad = angleToRad(2.0, 'deg')
    expect(thetaRad).toBeCloseTo(0.03491, 4)
    expect(radToAngle(Math.PI, 'deg')).toBeCloseTo(180, 5)
    expect(radToAngle(2 * Math.PI, 'rev')).toBeCloseTo(1, 5)

    const s = computeArcLength(4.23e7, thetaRad)
    expect(s).toBeCloseTo(1.4765e6, -3)

    // Total solar eclipse angular diameter coincidence (~0.009 rad)
    const moonAngle = 3.48e6 / 3.85e8
    const sunAngle = 1.39e9 / 1.5e11
    expect(Math.abs(moonAngle - sunAngle)).toBeLessThan(0.0005)
  })

  it('computes angular velocity, acceleration, and sign classification', () => {
    const omegaGym = computeAvgAngularVelocity(angleToRad(-2, 'rev'), 1.9)
    expect(omegaGym).toBeCloseTo(-6.614, 3)

    const alphaJet = computeAvgAngularAcceleration(-110, -330, 14)
    expect(alphaJet).toBeCloseTo(-15.714, 3)

    expect(classifyAngularMotion(-110, -15.7)).toBe('speeding-up')
    expect(classifyAngularMotion(-10, 5)).toBe('slowing-down')
    expect(classifyAngularMotion(20, 0)).toBe('constant')
    expect(classifyAngularMotion(0, 0)).toBe('at-rest')
  })

  it('verifies rotational kinematics equations (jet engine & blender)', () => {
    const jet = solveOmegaFromTime(-110, -220 / 14, 14)
    expect(jet.omega).toBeCloseTo(-330, 3)
    expect(jet.theta).toBeCloseTo(-3080, 1)

    const blender = solveOmegaFromTheta(375, 1740, 44.0)
    expect(blender.valid).toBe(true)
    expect(blender.omega).toBeCloseTo(542, 0)
  })

  it('verifies tangential & total acceleration (helicopter blade & discus thrower)', () => {
    const wHeli = angleToRad(6.5, 'rev')
    const aHeli = angleToRad(1.3, 'rev')
    const p1 = computeTangentialVariables(3.0, wHeli, aHeli)
    const p2 = computeTangentialVariables(6.7, wHeli, aHeli)
    expect(p1.vT).toBeCloseTo(122.5, 0)
    expect(p1.aT).toBeCloseTo(24.5, 1)
    expect(p2.vT).toBeCloseTo(273.6, 0)
    expect(p2.aT).toBeCloseTo(54.7, 1)

    const alphaDiscus = 15.0 / 0.27
    const discus = computeTotalAcceleration(0.81, 15.0, alphaDiscus)
    expect(discus.aC).toBeCloseTo(182.25, 2)
    expect(discus.aT).toBeCloseTo(45.0, 1)
    expect(discus.aTotal).toBeCloseTo(187.72, 1)
    expect(discus.phiDeg).toBeCloseTo(13.9, 1)
  })

  it('verifies rolling without slipping and tire size error', () => {
    const bike = computeRollingNoSlip(0.28, 0, 22 / (9 * 0.28), 9)
    expect(bike.aCenter).toBeCloseTo(2.444, 3)
    expect(bike.vCenter).toBeCloseTo(22.0, 3)

    const car = computeRollingNoSlip(0.3, 20 / 0.3, 1.5 / 0.3, 8)
    expect(car.distanceM).toBeCloseTo(208, 2)
    expect(car.thetaRad).toBeCloseTo(693.33, 1)

    // Coin rolling paradox: center travels 2*pi*(2r) = 4*pi*r => 2 full rotations
    expect(computeArcLength(2, 2 * Math.PI) / (2 * Math.PI * 1)).toBeCloseTo(2, 6)

    // Bigger tires: speedometer under-reports actual speed
    expect(computeSpeedometerErrorPct(0.3, 0.33)).toBeCloseTo(10, 4)
  })
})

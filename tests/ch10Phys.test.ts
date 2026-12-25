import { describe, expect, it } from 'vitest'
import {
  computeAxialDeformation,
  computeBulkDeltaV,
  computeCutSpringConstant,
  computeHookesLaw,
  computePendulumPeriodLargeAngleApprox,
  computeResonanceAmplitudeRatio,
  computeShearModulus,
  computeShmEnergy,
  computeShmState,
  computeSimplePendulumPeriod,
  computeUniformRodPendulumPeriod,
  computeVerticalSpringMaxDrop,
  evaluateDampedDisplacement,
  solveMassFromPeriod
} from '../utils/ch10Phys'

describe('ch10Phys calculations', () => {
  it('verifies Hooke law, cut spring, and vertical drop', () => {
    const gauge = computeHookesLaw(320, 0.02)
    expect(gauge.appliedForce).toBeCloseTo(6.4, 3)
    expect(gauge.restoringForce).toBeCloseTo(-6.4, 3)

    expect(computeCutSpringConstant(100, 2)).toBe(200)
    expect(computeVerticalSpringMaxDrop(0.2, 28)).toBeCloseTo(0.14, 3)
  })

  it('verifies SHM kinematics (loudspeaker diaphragm) and body-mass measurement', () => {
    const spk = computeShmState(2.0e-4, 1000, 0)
    expect(spk.vMax).toBeCloseTo(1.257, 2)
    expect(spk.aMax).toBeCloseTo(7895.7, 0)

    const mTotal = solveMassFromPeriod(606, 2.41)
    expect(mTotal - 12.0).toBeCloseTo(77.16, 1)
  })

  it('verifies SHM energy conservation', () => {
    const eMid = computeShmEnergy(0.2, 545, 0.045, 0.0225)
    expect(eMid.eTotal).toBeCloseTo(0.5518, 3)
    expect(eMid.peElastic).toBeCloseTo(0.138, 3)
    expect(eMid.ke).toBeCloseTo(0.414, 3)
    expect(eMid.speed).toBeCloseTo(2.03, 2)

    const eZero = computeShmEnergy(0.2, 545, 0.045, 0)
    expect(eZero.speed).toBeCloseTo(2.35, 2)
  })

  it('verifies simple & physical pendulum periods and large angle deviation', () => {
    expect(computeSimplePendulumPeriod(0.248)).toBeCloseTo(1.0, 2)
    // Leg swing half-period: 0.5 * T for L=0.80 m ≈ 0.73 s
    expect(computeUniformRodPendulumPeriod(0.8) / 2).toBeCloseTo(0.733, 2)

    const tSmall = computeSimplePendulumPeriod(1.0)
    const tLarge = computePendulumPeriodLargeAngleApprox(1.0, 60)
    expect(tLarge).toBeGreaterThan(tSmall * 1.07)
  })

  it('verifies damping regimes and resonance peak', () => {
    const undamped = evaluateDampedDisplacement(Math.PI / 4, 0, 4, 1)
    expect(undamped).toBeCloseTo(Math.cos(Math.PI), 4)
    expect(evaluateDampedDisplacement(0, 1, 4, 1)).toBeCloseTo(1, 5)
    expect(evaluateDampedDisplacement(2, 1, 4, 1)).toBeLessThan(0.01)

    const atRes = computeResonanceAmplitudeRatio(1.0, 0.1)
    const offRes = computeResonanceAmplitudeRatio(0.5, 0.1)
    expect(atRes).toBeGreaterThan(offRes * 3)
  })

  it('verifies elastic moduli (bone compression, Jell-O shear, bulk)', () => {
    const dL = computeAxialDeformation(540, 0.55, 7.7e-4, 9.4e9)
    expect(dL).toBeCloseTo(4.1e-5, 6)

    const S = computeShearModulus(0.45, 0.07 * 0.07, 6e-3, 0.03)
    expect(S).toBeCloseTo(459.2, 0)

    const dV = computeBulkDeltaV(1e7, 1.0, 2.2e9)
    expect(dV).toBeLessThan(0)
  })
})

import { describe, expect, it } from 'vitest'
import {
  computeAngularAccelFromTorque,
  computeCenterOfGravity1D,
  computeConservedAngularSpin,
  computeDivingBoardForces,
  computeEllipticalOrbitSpeed,
  computeLadderEquilibrium,
  computeMomentOfInertiaTwoMass,
  computeRollingSpeedAtBottom,
  computeSuvRollover,
  computeTorque
} from '../utils/ch09Phys'

describe('ch09Phys calculations', () => {
  it('computes torque and lever arm (door & Achilles tendon)', () => {
    expect(computeTorque(55, 0.8, 90).torque).toBeCloseTo(44, 3)
    expect(computeTorque(55, 0.6, 90).torque).toBeCloseTo(33, 3)
    expect(computeTorque(55, 0.8, 0).torque).toBeCloseTo(0, 6)

    // Achilles tendon: F=720 N, r=0.036 m, lever arm = r*cos(55°) = r*sin(35°)
    expect(computeTorque(720, 0.036, 35).torque).toBeCloseTo(14.867, 2)
  })

  it('verifies rigid body equilibrium (diving board & firefighter ladder)', () => {
    const dive = computeDivingBoardForces(530, 3.9, 1.4)
    expect(dive.f2Up).toBeCloseTo(1476.4, 1)
    expect(dive.f1Down).toBeCloseTo(946.4, 1)

    const lad = computeLadderEquilibrium(8.0, 355, 875, 6.3, 50.0)
    expect(lad.groundNormal).toBeCloseTo(1230, 2)
    expect(lad.wallForce).toBeCloseTo(727.1, 1)
  })

  it('verifies center of gravity and SUV rollover SSF', () => {
    const xcg = computeCenterOfGravity1D([
      { weightN: 17, xM: 0.13 },
      { weightN: 11, xM: 0.38 },
      { weightN: 4.2, xM: 0.61 }
    ])
    expect(xcg).toBeCloseTo(0.278, 3)

    const suv = computeSuvRollover(1.7, 0.94, 16)
    expect(suv.ssf).toBeCloseTo(0.904, 3)
    expect(suv.vMax).toBeCloseTo(11.91, 1)
  })

  it('verifies moment of inertia and rotational Newton second law', () => {
    // Axis at end: M*L^2; at center: 0.5*M*L^2
    expect(computeMomentOfInertiaTwoMass(2, 2, 1, 0)).toBeCloseTo(2, 5)
    expect(computeMomentOfInertiaTwoMass(2, 2, 1, 0.5)).toBeCloseTo(1, 5)

    // Electric saw: w0=0, w=80 rev/s = 160pi rad/s, theta=240 rev = 480pi rad
    const omega = 80 * 2 * Math.PI
    const theta = 240 * 2 * Math.PI
    const alpha = (omega * omega) / (2 * theta)
    expect(alpha).toBeCloseTo(83.78, 1)
    const torque = 1.41e-3 * alpha
    expect(torque).toBeCloseTo(0.1181, 3)
    expect(computeAngularAccelFromTorque(torque, 1.41e-3)).toBeCloseTo(alpha, 3)
  })

  it('verifies rolling race ordering and energy share', () => {
    const h = 10
    const block = computeRollingSpeedAtBottom(h, 0)
    const solidSphere = computeRollingSpeedAtBottom(h, 0.4)
    const solidDisk = computeRollingSpeedAtBottom(h, 0.5)
    const hollowSphere = computeRollingSpeedAtBottom(h, 2 / 3)
    const hoop = computeRollingSpeedAtBottom(h, 1.0)

    expect(block.vFinal).toBeGreaterThan(solidSphere.vFinal)
    expect(solidSphere.vFinal).toBeGreaterThan(solidDisk.vFinal)
    expect(solidDisk.vFinal).toBeGreaterThan(hollowSphere.vFinal)
    expect(hollowSphere.vFinal).toBeGreaterThan(hoop.vFinal)
    expect(hoop.rotSharePct).toBeCloseTo(50, 4)
  })

  it('verifies angular momentum conservation and energy increase when skater pulls arms in', () => {
    const spin = computeConservedAngularSpin(4.0, 2.0, 1.0)
    expect(spin.L).toBe(8.0)
    expect(spin.omegaFinal).toBe(8.0)
    expect(spin.keFinal).toBeGreaterThan(spin.ke0) // 32 J > 8 J!

    // Satellite elliptical orbit
    const vA = computeEllipticalOrbitSpeed(8.37e6, 8450, 25.1e6)
    expect(vA).toBeCloseTo(2817.8, 0)
  })
})

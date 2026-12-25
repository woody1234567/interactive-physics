import { describe, expect, it } from 'vitest'
import {
  acceleration1D,
  earthWeightAtAltitude,
  elevatorApparentWeight,
  evaluateFrictionState,
  gravitationalForce,
  inclinePulleySystem,
  mutualPushAccelerations,
  netForce2D,
  symmetricHangingTensions
} from '../utils/ch04Phys'

describe("ch04Phys — Forces and Newton's Laws", () => {
  it('computes 1D stalled-car acceleration accurately', () => {
    const netF = 275 + 395 - 560
    expect(acceleration1D(netF, 1850)).toBeCloseTo(0.0595, 3)
  })

  it('computes 2D raft force components and acceleration', () => {
    const res = netForce2D(
      [
        { label: 'P', magnitude: 17, angleDeg: 0 },
        { label: 'A', magnitude: 15, angleDeg: 67 }
      ],
      1300
    )
    expect(res.fx).toBeCloseTo(22.86, 1)
    expect(res.fy).toBeCloseTo(13.81, 1)
    expect(res.ax).toBeCloseTo(0.0176, 3)
    expect(res.ay).toBeCloseTo(0.0106, 3)
  })

  it('computes Newton 3rd law astronaut-spacecraft accelerations', () => {
    const res = mutualPushAccelerations(36, 92, 11000)
    expect(res.a1).toBeCloseTo(-0.391, 2)
    expect(res.a2).toBeCloseTo(0.00327, 4)
  })

  it('computes universal gravitation and Hubble orbital weight', () => {
    expect(gravitationalForce(12, 25, 1.2)).toBeCloseTo(1.39e-8, 9)
    const ground = earthWeightAtAltitude(11600, 0)
    const orbit = earthWeightAtAltitude(11600, 598000)
    expect(ground.weight).toBeCloseTo(1.137e5, -2)
    expect(orbit.weight).toBeCloseTo(95079, -1)
    expect(orbit.weight).toBeLessThan(ground.weight)
  })

  it('computes elevator apparent weight across regimes', () => {
    expect(elevatorApparentWeight(71.43, 0).apparentWeight).toBeCloseTo(700, 0)
    expect(elevatorApparentWeight(71.43, 4.2).apparentWeight).toBeCloseTo(1000, 0)
    expect(elevatorApparentWeight(71.43, -9.8).apparentWeight).toBeCloseTo(0, 3)
  })

  it('models static vs kinetic friction transition', () => {
    const normal = 59 * 9.8
    const staticHold = evaluateFrictionState(50, normal, 0.14, 0.1)
    expect(staticHold.isMoving).toBe(false)
    expect(staticHold.frictionForce).toBe(50)
    expect(staticHold.netForce).toBe(0)

    const breakaway = evaluateFrictionState(100, normal, 0.14, 0.1)
    expect(breakaway.isMoving).toBe(true)
    expect(breakaway.frictionForce).toBeCloseTo(57.82, 1)
    expect(breakaway.netForce).toBeCloseTo(42.18, 1)
  })

  it('computes equilibrium hanging tensions and incline-pulley system', () => {
    const hang = symmetricHangingTensions(100, 30)
    expect(hang.tension).toBeCloseTo(100, 1)
    const steep = symmetricHangingTensions(100, 10)
    expect(steep.tension).toBeGreaterThan(250)

    const sys = inclinePulleySystem(8.0, 22.0, 30.0, 0)
    expect(sys.acceleration).toBeCloseTo(5.89, 1)
    expect(sys.tension).toBeCloseTo(86.2, 0)
  })
})

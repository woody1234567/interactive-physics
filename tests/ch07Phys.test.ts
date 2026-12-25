import { describe, expect, it } from 'vitest'
import {
  computeBallisticPendulum,
  computeCenterOfMass1D,
  computeCenterOfMass2D,
  computeCenterOfMassVelocity,
  computeCompletelyInelastic,
  computeElasticCollision1D,
  computeElasticGlancing2D,
  computeImpulse,
  computeInelasticCollision2D,
  computeRecoilVelocity,
  computeStreamImpactForce,
  solveBallisticBulletSpeed
} from '../utils/ch07Phys'

describe('ch07Phys calculations', () => {
  it('computes impulse and average force (baseball impact)', () => {
    const bat = computeImpulse(0.14, -38, 58, 1.6e-3)
    expect(bat.impulse).toBeCloseTo(13.44, 2)
    expect(bat.avgForce).toBeCloseTo(8400, 0)
  })

  it('compares raindrop sticking vs hail rebounding on car roof', () => {
    const rain = computeStreamImpactForce(0.06, -15, 0)
    expect(rain.forceOnStream).toBeCloseTo(0.9, 2)
    expect(rain.forceOnSurface).toBeCloseTo(-0.9, 2)

    const hail = computeStreamImpactForce(0.06, -15, 15)
    expect(hail.forceOnStream).toBeCloseTo(1.8, 2)
    expect(hail.forceOnSurface).toBeCloseTo(rain.forceOnSurface * 2, 4)
  })

  it('verifies completely inelastic collision and recoil', () => {
    const train = computeCompletelyInelastic(65000, 0.8, 92000, 1.3)
    expect(train.vf1).toBeCloseTo(1.093, 3)
    expect(train.pFinal).toBeCloseTo(train.pInitial, 4)
    expect(train.kFinal).toBeLessThan(train.kInitial)

    const v2 = computeRecoilVelocity(54, 2.5, 88)
    expect(v2).toBeCloseTo(-1.534, 3)
  })

  it('verifies 1D elastic collision and limiting cases', () => {
    const ex = computeElasticCollision1D(0.25, 5.0, 0.8, 0)
    expect(ex.vf1).toBeCloseTo(-2.619, 3)
    expect(ex.vf2).toBeCloseTo(2.381, 3)
    expect(ex.kInitial).toBeCloseTo(3.125, 3)
    expect(ex.kFinal).toBeCloseTo(3.125, 3)
    expect(ex.pFinal).toBeCloseTo(ex.pInitial, 6)
    expect(ex.vcmInitial).toBeCloseTo(ex.vcmFinal, 6)

    // Equal mass swaps velocities
    const eq = computeElasticCollision1D(2, 6, 2, 0)
    expect(eq.vf1).toBeCloseTo(0, 6)
    expect(eq.vf2).toBeCloseTo(6, 6)

    // Light hitting very heavy bounces back
    const light = computeElasticCollision1D(0.01, 10, 1000, 0)
    expect(light.vf1).toBeCloseTo(-10, 2)
    expect(light.vf2).toBeCloseTo(0, 2)

    // Heavy hitting very light transfers ~2x speed
    const heavy = computeElasticCollision1D(1000, 10, 0.01, 0)
    expect(heavy.vf1).toBeCloseTo(10, 2)
    expect(heavy.vf2).toBeCloseTo(20, 2)
  })

  it('verifies ballistic pendulum forward and inverse solve', () => {
    const vBullet = solveBallisticBulletSpeed(0.01, 2.5, 0.65)
    expect(vBullet).toBeCloseTo(895.9, 1)

    const fwd = computeBallisticPendulum(0.01, 2.5, vBullet)
    expect(fwd.vCombined).toBeCloseTo(3.569, 3)
    expect(fwd.hMax).toBeCloseTo(0.65, 4)
    expect(fwd.kLostPct).toBeGreaterThan(99)
  })

  it('verifies 2D collision momentum conservation', () => {
    const inel = computeInelasticCollision2D(17, 8, 0, 29, 0, 5)
    expect(inel.px).toBeCloseTo(136, 4)
    expect(inel.py).toBeCloseTo(145, 4)
    expect(inel.speedF).toBeCloseTo(Math.hypot(136, 145) / 46, 4)

    const el2d = computeElasticGlancing2D(1, 5, 0, 1, 0, 0, 30)
    const pfx = 1 * el2d.vf1x + 1 * el2d.vf2x
    const pfy = 1 * el2d.vf1y + 1 * el2d.vf2y
    expect(pfx).toBeCloseTo(5, 6)
    expect(pfy).toBeCloseTo(0, 6)
    const k0 = 0.5 * 1 * 25
    const kf = 0.5 * (el2d.vf1x ** 2 + el2d.vf1y ** 2 + el2d.vf2x ** 2 + el2d.vf2y ** 2)
    expect(kf).toBeCloseTo(k0, 6)
  })

  it('verifies center of mass position and velocity invariance', () => {
    const xcm = computeCenterOfMass1D([
      { m: 5, x: 2 },
      { m: 12, x: 6 }
    ])
    expect(xcm).toBeCloseTo(82 / 17, 4)

    const cm2d = computeCenterOfMass2D([
      { m: 2, x: 0, y: 0 },
      { m: 2, x: 4, y: 2 }
    ])
    expect(cm2d.x).toBeCloseTo(2, 5)
    expect(cm2d.y).toBeCloseTo(1, 5)

    const vcmBefore = computeCenterOfMassVelocity(0.25, 5, 0.8, 0)
    const vcmAfter = computeCenterOfMassVelocity(0.25, -2.6190476, 0.8, 2.3809524)
    expect(vcmBefore).toBeCloseTo(1.1905, 4)
    expect(vcmAfter).toBeCloseTo(vcmBefore, 4)
  })
})

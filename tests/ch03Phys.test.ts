import { describe, expect, it } from 'vitest'
import {
  G_EARTH,
  G_MOON,
  angledProjectileMetrics,
  computeRainOnRearWindow,
  computeRiverCrossing,
  horizontalProjectileMetrics,
  projectileStateAtTime,
  state2DAtTime
} from '../utils/ch03Phys'

describe('ch03Phys — 2D Kinematics', () => {
  it('computes independent 2D spacecraft motion accurately', () => {
    const res = state2DAtTime({ x: 22, y: 14 }, { x: 24, y: 12 }, 7.0)
    expect(res.r.x).toBeCloseTo(742, 0)
    expect(res.r.y).toBeCloseTo(392, 0)
    expect(res.speed).toBeCloseTo(213.8, 1)
    expect(res.angleDeg).toBeCloseTo(27.3, 1)
  })

  it('computes horizontal care-package projectile accurately', () => {
    const res = horizontalProjectileMetrics(115, 1050, G_EARTH)
    expect(res.fallTime).toBeCloseTo(14.64, 1)
    expect(res.impactSpeed).toBeCloseTo(183.9, 0)
    expect(res.impactAngleBelowDeg).toBeCloseTo(51.3, 0)
    // Vertical velocity matches pure free-fall from rest
    expect(res.vyImpact).toBeCloseTo(-G_EARTH * res.fallTime, 3)
  })

  it('computes angled kickoff projectile, max range at 45 deg, and Moon comparison', () => {
    const kick = angledProjectileMetrics(22, 40, G_EARTH)
    expect(kick.maxHeight).toBeCloseTo(10.2, 0)
    expect(kick.flightTime).toBeCloseTo(2.89, 1)
    expect(kick.range).toBeCloseTo(48.6, 0)

    // Complementary angles give identical level range; 45 deg maximizes range
    const r30 = angledProjectileMetrics(25, 30, G_EARTH).range
    const r60 = angledProjectileMetrics(25, 60, G_EARTH).range
    const r45 = angledProjectileMetrics(25, 45, G_EARTH).range
    expect(r30).toBeCloseTo(r60, 4)
    expect(r45).toBeGreaterThan(r30)

    // Moon range ~ 6x Earth range
    const rMoon = angledProjectileMetrics(25, 45, G_MOON).range
    expect(rMoon).toBeGreaterThan(r45 * 5.5)

    // At apex vy = 0, speed equals vx = v0x
    const apex = projectileStateAtTime(22, 40, kick.timeToApex, G_EARTH)
    expect(apex.vy).toBeCloseTo(0, 4)
    expect(apex.speed).toBeCloseTo(kick.v0x, 4)
  })

  it('verifies cliff upward vs downward throw speed symmetry', () => {
    const up = angledProjectileMetrics(20, 35, G_EARTH, 30)
    const down = angledProjectileMetrics(20, -35, G_EARTH, 30)
    expect(up.impactSpeed).toBeCloseTo(down.impactSpeed, 4)
    expect(up.flightTime).toBeGreaterThan(down.flightTime)
  })

  it('computes 2D relative velocity for river crossing and raindrops', () => {
    const river = computeRiverCrossing(1800, 4.0, 90, 2.0)
    expect(river.speedShore).toBeCloseTo(4.472, 2)
    expect(river.shoreAngleDeg).toBeCloseTo(63.4, 1)
    expect(river.crossingTime).toBeCloseTo(450, 2)
    expect(river.driftX).toBeCloseTo(900, 2)

    const slowCar = computeRainOnRearWindow(5, 10, 40)
    expect(slowCar.missesRearWindow).toBe(false)
    const fastCar = computeRainOnRearWindow(15, 10, 40)
    expect(fastCar.missesRearWindow).toBe(true)
  })
})

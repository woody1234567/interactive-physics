import { describe, expect, it } from 'vitest'
import {
  GRAVITY_EARTH,
  GRAVITY_MOON,
  classifyVelocityAcceleration,
  computeAverageAcceleration,
  computeAverageSpeed,
  computeAverageVelocity,
  computeCurveTangent,
  computeTripDisplacementAndDistance,
  evaluatePiecewisePosition,
  freeFallMetrics,
  freeFallStateAtTime,
  kinematicStateAtTime,
  simulateVerticalDropWithDrag,
  solveTwoSegmentByFinalVelocity,
  solveVelocityAtDisplacement
} from '../utils/ch02Phys'

describe('ch02Phys — 1D Kinematics', () => {
  it('computes displacement vs total distance for round trips and reversals', () => {
    const roundTrip = computeTripDisplacementAndDistance([0, 1000, 0])
    expect(roundTrip.displacement).toBe(0)
    expect(roundTrip.distance).toBe(2000)

    const trackRun = computeTripDisplacementAndDistance([0, 1600, 800])
    expect(trackRun.displacement).toBe(800)
    expect(trackRun.distance).toBe(2400)
    expect(computeAverageVelocity(0, 800, 300)).toBeCloseTo(2.667, 2)
    expect(computeAverageSpeed(2400, 300)).toBeCloseTo(8.0, 4)
  })

  it('computes average velocity for opposite directions (jet car runs)', () => {
    expect(computeAverageVelocity(0, 1609, 4.74)).toBeCloseTo(339.45, 1)
    expect(computeAverageVelocity(0, -1609, 4.695)).toBeCloseTo(-342.7, 1)
  })

  it('computes acceleration and distinguishes deceleration from negative acceleration', () => {
    expect(computeAverageAcceleration(0, 260 / 3.6, 29)).toBeCloseTo(2.49, 1)
    expect(computeAverageAcceleration(28, 13, 3.0)).toBeCloseTo(-5.0, 4)

    expect(classifyVelocityAcceleration(28, -5).trend).toBe('slowing-down')
    expect(classifyVelocityAcceleration(-28, 5).trend).toBe('slowing-down')
    expect(classifyVelocityAcceleration(-10, -3).trend).toBe('speeding-up')
    expect(classifyVelocityAcceleration(10, 3).trend).toBe('speeding-up')
    expect(classifyVelocityAcceleration(12, 0).trend).toBe('constant-velocity')
    expect(classifyVelocityAcceleration(0, -9.8).trend).toBe('starting-from-rest')
  })

  it('evaluates constant-acceleration kinematics accurately (speedboat example)', () => {
    const state = kinematicStateAtTime(6.0, 2.0, 8.0)
    expect(state.x).toBeCloseTo(112, 4)
    expect(state.v).toBeCloseTo(22, 4)
  })

  it('solves dual roots for retrorocket displacement and unreachable positions', () => {
    const res = solveVelocityAtDisplacement(3250, -10.0, 215000)
    expect(res.reachable).toBe(true)
    expect(res.roots.length).toBe(2)
    expect(res.roots[0]).toBeCloseTo(2502.5, 1)
    expect(res.roots[1]).toBeCloseTo(-2502.5, 1)
    expect(res.times[1]!).toBeGreaterThan(res.times[0]!)
    expect(res.turningPointX).toBeCloseTo(528125, 0)

    const unreachable = solveVelocityAtDisplacement(10, -2, 100)
    expect(unreachable.reachable).toBe(false)
    expect(unreachable.roots).toEqual([])
  })

  it('solves two-segment motorcycle problem accurately', () => {
    const res = solveTwoSegmentByFinalVelocity(0, 2.6, 120, -1.5, 12)
    expect(res.v1Squared).toBeCloseTo(624, 3)
    expect(res.x2).toBeCloseTo(160, 1)
    expect(res.totalDisplacement).toBeCloseTo(280, 1)
  })

  it('models free-fall, vertical toss symmetry, and Moon gravity', () => {
    const stone = freeFallStateAtTime(0, GRAVITY_EARTH, 3.0)
    expect(stone.y).toBeCloseTo(-44.1, 1)
    expect(stone.v).toBeCloseTo(-29.4, 1)
    expect(stone.a).toBeCloseTo(-9.8, 4)

    const coin = freeFallMetrics(5.0, GRAVITY_EARTH, 0)
    expect(coin.maxHeightAboveLaunch).toBeCloseTo(1.2755, 3)
    expect(coin.timeToApex).toBeCloseTo(0.5102, 3)
    expect(coin.totalFlightTime).toBeCloseTo(1.0204, 3)
    expect(coin.impactVelocity).toBeCloseTo(-5.0, 3)

    // Acceleration stays -g even at the apex where v = 0
    const apex = freeFallStateAtTime(5.0, GRAVITY_EARTH, coin.timeToApex)
    expect(apex.v).toBeCloseTo(0, 4)
    expect(apex.a).toBeCloseTo(-GRAVITY_EARTH, 4)

    // Moon gives much higher jump than Earth
    const moonCoin = freeFallMetrics(5.0, GRAVITY_MOON, 0)
    expect(moonCoin.maxHeightAboveLaunch).toBeGreaterThan(coin.maxHeightAboveLaunch * 5)

    // Vacuum drop matches analytical time, drag slows fall
    const rock = simulateVerticalDropWithDrag(20, GRAVITY_EARTH, 0, 3.0)
    const paper = simulateVerticalDropWithDrag(20, GRAVITY_EARTH, 0.35, 5.0)
    expect(rock[rock.length - 1]!.t).toBeCloseTo(Math.sqrt(40 / GRAVITY_EARTH), 1)
    expect(paper[paper.length - 1]!.t).toBeGreaterThan(rock[rock.length - 1]!.t)
  })

  it('evaluates piecewise position-time segments and parabolic curve tangent', () => {
    const segs = [
      { duration: 600, velocity: 2 },
      { duration: 400, velocity: 0 },
      { duration: 800, velocity: -1 }
    ]
    expect(evaluatePiecewisePosition(segs, 400)).toEqual({ x: 800, v: 2, segmentIndex: 0 })
    expect(evaluatePiecewisePosition(segs, 800)).toEqual({ x: 1200, v: 0, segmentIndex: 1 })
    expect(evaluatePiecewisePosition(segs, 1400)).toEqual({ x: 800, v: -1, segmentIndex: 2 })

    const tan = computeCurveTangent(0, 0.26, 20.0)
    expect(tan.x).toBeCloseTo(52.0, 3)
    expect(tan.v).toBeCloseTo(5.2, 3)
  })
})

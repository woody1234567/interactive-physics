import { describe, expect, it } from 'vitest'
import {
  artificialGravityParams,
  bankedCurveIdealAngleDeg,
  bankedCurveIdealSpeed,
  centripetalAcceleration,
  centripetalForce,
  circularOrbitMetrics,
  circularSpeedFromPeriod,
  maxFlatTurnSpeed,
  periodFromRpm,
  verticalCircleNormalForce
} from '../utils/ch05Phys'

describe('ch05Phys — Uniform Circular Motion', () => {
  it('computes tire-balancing speed from RPM and radius', () => {
    const T = periodFromRpm(830)
    expect(T).toBeCloseTo(0.0723, 3)
    expect(circularSpeedFromPeriod(0.29, T)).toBeCloseTo(25.2, 1)
  })

  it('computes bobsled centripetal acceleration and model plane tension', () => {
    const tight = centripetalAcceleration(34, 24)
    const gentle = centripetalAcceleration(34, 33)
    expect(tight.ac).toBeCloseTo(48.17, 1)
    expect(tight.acInG).toBeCloseTo(4.91, 1)
    expect(gentle.ac).toBeCloseTo(35.03, 1)

    expect(centripetalForce(0.9, 19, 17)).toBeCloseTo(19.1, 0)
    expect(centripetalForce(0.9, 38, 17)).toBeCloseTo(76.4, 0)
  })

  it('computes flat unbanked turn max speed and banked curve speed (Daytona)', () => {
    expect(maxFlatTurnSpeed(51, 0.95)).toBeCloseTo(21.8, 1)
    expect(maxFlatTurnSpeed(51, 0.1)).toBeCloseTo(7.07, 1)

    expect(bankedCurveIdealSpeed(316, 31)).toBeCloseTo(43.1, 1)
    expect(bankedCurveIdealAngleDeg(43.1, 316)).toBeCloseTo(31, 0)
  })

  it('computes Hubble and synchronous satellite orbits', () => {
    const hubble = circularOrbitMetrics(598_000)
    expect(hubble.speed).toBeCloseTo(7560, -1)

    // Synchronous satellite altitude ~35,870 km -> period ~24 h
    const sync = circularOrbitMetrics(35_870_000)
    expect(sync.periodHours).toBeCloseTo(24.0, 0)
  })

  it('computes artificial gravity station speed and vertical circle top critical speed', () => {
    const station = artificialGravityParams(1700)
    expect(station.speed).toBeCloseTo(129.1, 0)

    const topOk = verticalCircleNormalForce(100, 20, 14, 'top')
    expect(topOk.staysOnTrack).toBe(true)
    expect(topOk.minTopSpeed).toBeCloseTo(14.0, 1)

    const topFail = verticalCircleNormalForce(100, 20, 10, 'top')
    expect(topFail.staysOnTrack).toBe(false)

    const bottom = verticalCircleNormalForce(100, 20, 20, 'bottom')
    expect(bottom.normalForce).toBeCloseTo(2980, 0)
  })
})

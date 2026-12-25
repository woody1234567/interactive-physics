import { describe, expect, it } from 'vitest'
import {
  computeBeatMetrics,
  computeComplexWaveSample,
  computeDiffractionAngleDeg,
  computeFretDistanceFromBridge,
  computeHarmonicFrequency,
  computeTwoSourceInterference,
  superposePulses
} from '../utils/ch17Phys'

describe('ch17Phys', () => {
  it('superposes equal opposite pulses to zero at complete overlap', () => {
    const res = superposePulses(
      5,
      2,
      1,
      { x0: 3, halfW: 2, amp: 2, dir: 1 },
      { x0: 7, halfW: 2, amp: -2, dir: -1 }
    )
    expect(res.y1).toBeCloseTo(2, 6)
    expect(res.y2).toBeCloseTo(-2, 6)
    expect(res.yNet).toBeCloseTo(0, 6)
  })

  it('determines constructive and destructive two-source interference', () => {
    // 3-4-5 right triangle: d1 = 4.00 m, d2 = 2.40 m, f = 214 Hz, v = 343 m/s -> delta = 1.60 m ≈ 1 lambda
    const loud = computeTwoSourceInterference(4.0, 2.4, 214, 343, true)
    expect(loud.kind).toBe('constructive')
    expect(loud.wavelengthM).toBeCloseTo(1.603, 2)

    // Out-of-phase wiring flips constructive to destructive
    const quiet = computeTwoSourceInterference(4.0, 2.4, 214, 343, false)
    expect(quiet.kind).toBe('destructive')
  })

  it('computes loudspeaker circular diffraction angles', () => {
    // 1500 Hz, D = 0.30 m, v = 343 m/s -> ~68.4°
    const low = computeDiffractionAngleDeg(343 / 1500, 0.3, 'circular')
    expect(low.angleDeg).toBeCloseTo(68.4, 0)

    // 8500 Hz, D = 0.30 m -> ~9.4°
    const high = computeDiffractionAngleDeg(343 / 8500, 0.3, 'circular')
    expect(high.angleDeg).toBeCloseTo(9.4, 1)
  })

  it('computes beat frequency and period', () => {
    const beat = computeBeatMetrics(440, 438)
    expect(beat.beatFreqHz).toBeCloseTo(2, 6)
    expect(beat.beatPeriodS).toBeCloseTo(0.5, 6)
  })

  it('computes standing wave harmonics for strings, open-open, and open-closed tubes', () => {
    // Flute open at both ends: f1 = 261.6 Hz, v = 343 m/s -> L = 0.656 m
    const flute = computeHarmonicFrequency(1, 343, 0.656, 'open-open')
    expect(flute.frequencyHz).toBeCloseTo(261.4, 0)

    // Open-closed tube: only odd harmonics valid; f1 is half of open-open
    const closed1 = computeHarmonicFrequency(1, 343, 0.656, 'open-closed')
    const closed2 = computeHarmonicFrequency(2, 343, 0.656, 'open-closed')
    const closed3 = computeHarmonicFrequency(3, 343, 0.656, 'open-closed')
    expect(closed1.isValid).toBe(true)
    expect(closed2.isValid).toBe(false)
    expect(closed3.frequencyHz).toBeCloseTo(3 * closed1.frequencyHz, 5)
  })

  it('computes guitar fret spacing shrinking toward bridge', () => {
    const l0 = 0.628
    const l12 = computeFretDistanceFromBridge(l0, 12)
    const l24 = computeFretDistanceFromBridge(l0, 24)
    expect(l12).toBeCloseTo(0.314, 3)
    expect(l24).toBeCloseTo(0.157, 3)
    expect(l0 - l12).toBeGreaterThan(l12 - l24)
  })

  it('sums complex wave harmonics correctly', () => {
    // At t = 1/(4*f1), sin(2*pi*f1*t) = 1, sin(2*pi*2*f1*t) = 0, sin(2*pi*3*f1*t) = -1
    const sample = computeComplexWaveSample(0.25, 1, [1.0, 0.5, 0.3])
    expect(sample).toBeCloseTo(0.7, 6)
  })
})

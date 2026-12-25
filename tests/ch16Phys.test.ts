import { describe, expect, it } from 'vitest'
import {
  THRESHOLD_OF_HEARING,
  combinedIdenticalSourcesDb,
  computeDopplerBloodFlowShift,
  computeDopplerFrequency,
  computeEchoDistance,
  computeIdealGasSoundSpeed,
  computeIntensityLevelDb,
  computeMaxParticleSpeed,
  computePeriodicWave,
  computeSphericalIntensity,
  computeStringWaveSpeed,
  computeWaveDisplacement,
  computeWavelength,
  freqToLogX,
  intensityFromDb,
  intensityRatioFromDbDiff
} from '../utils/ch16Phys'

describe('ch16Phys', () => {
  it('computes periodic wave quantities and radio wavelengths', () => {
    const wave = computePeriodicWave(10, 0.5)
    expect(wave.periodS).toBeCloseTo(0.1, 6)
    expect(wave.speedMs).toBeCloseTo(5, 6)

    // AM 1230 kHz & FM 91.9 MHz
    expect(computeWavelength(3.0e8, 1230e3)).toBeCloseTo(243.9, 1)
    expect(computeWavelength(3.0e8, 91.9e6)).toBeCloseTo(3.26, 2)
  })

  it('computes guitar string wave speeds and SHM max particle speed', () => {
    // High E: 0.208 g, L = 0.628 m, F = 226 N -> ~826 m/s
    const muHigh = 0.208e-3 / 0.628
    expect(computeStringWaveSpeed(226, muHigh)).toBeCloseTo(826, 0)

    // Low E: 3.32 g, L = 0.628 m, F = 226 N -> ~207 m/s
    const muLow = 3.32e-3 / 0.628
    expect(computeStringWaveSpeed(226, muLow)).toBeCloseTo(206.7, 0)

    // v_max = 2*pi*f*A
    expect(computeMaxParticleSpeed(0.01, 50)).toBeCloseTo(Math.PI, 4)
  })

  it('evaluates sinusoidal wave displacement and travel direction', () => {
    // At x = 0, t = 0 -> y = 0
    expect(computeWaveDisplacement(0.2, 2, 4, 0, 0, 'right').yM).toBeCloseTo(0, 6)
    // Rightward wave crest at t = T/4 (0.125 s) is at x = 0
    expect(computeWaveDisplacement(0.2, 2, 4, 0, 0.125, 'right').yM).toBeCloseTo(0.2, 6)
    // After one period, waveform repeats at same x
    const y0 = computeWaveDisplacement(0.2, 2, 4, 1.3, 0.2, 'right').yM
    const y1 = computeWaveDisplacement(0.2, 2, 4, 1.3, 0.7, 'right').yM
    expect(y1).toBeCloseTo(y0, 5)
    // Leftward wave moves -x: crest from x=0 at t=0.125 reaches x=-1 at t=0.25
    expect(computeWaveDisplacement(0.2, 2, 4, -1, 0.25, 'left').yM).toBeCloseTo(0.2, 6)
  })

  it('computes ideal gas sound speed and echo distance', () => {
    // Air at 20 C ≈ 343 m/s
    expect(computeIdealGasSoundSpeed(20, 1.4, 28.9)).toBeCloseTo(343.3, 0)
    // Air at 32 C with 20.0 ms round trip -> distance ≈ 3.50 m
    const v32 = computeIdealGasSoundSpeed(32, 1.4, 28.9)
    expect(computeEchoDistance(v32, 0.02)).toBeCloseTo(3.5, 1)
    // Helium at 0 C ≈ 965-972 m/s
    expect(computeIdealGasSoundSpeed(0, 5 / 3, 4.0026)).toBeGreaterThan(950)
  })

  it('handles inverse-square sound intensity and decibel scale', () => {
    // Threshold of hearing = 0 dB
    expect(computeIntensityLevelDb(THRESHOLD_OF_HEARING)).toBeCloseTo(0, 6)
    // Fireworks: r2 = 640 m, I2 = 0.10 W/m^2 -> r1 = 160 m, I1 = 1.6 W/m^2
    const p = 0.1 * 4 * Math.PI * 640 * 640
    expect(computeSphericalIntensity(p, 160)).toBeCloseTo(1.6, 4)

    // +3 dB ≈ 2x intensity; +10 dB = 10x intensity
    expect(intensityRatioFromDbDiff(3)).toBeCloseTo(1.995, 2)
    expect(intensityRatioFromDbDiff(10)).toBeCloseTo(10, 5)
    expect(intensityFromDb(100)).toBeCloseTo(0.01, 6)

    // Two identical 65 dB talkers -> ~68 dB (NOT 130 dB)
    expect(combinedIdenticalSourcesDb(65, 2)).toBeCloseTo(68.01, 2)
  })

  it('computes Doppler shift for moving train and sonic boom limit', () => {
    // Train 44.7 m/s, 415 Hz horn, v = 343 m/s
    const app = computeDopplerFrequency(415, 343, 44.7, 0, true, false)
    expect(app.observedFreqHz).toBeCloseTo(477.2, 0)
    expect(app.observedWavelengthM).toBeCloseTo(0.719, 2)

    const rec = computeDopplerFrequency(415, 343, 44.7, 0, false, false)
    expect(rec.observedFreqHz).toBeCloseTo(367.2, 0)
    expect(rec.observedWavelengthM).toBeCloseTo(0.935, 2)

    // Mach 1 limit
    const boom = computeDopplerFrequency(415, 343, 343, 0, true, false)
    expect(boom.isSonicBoom).toBe(true)

    // Blood flow meter: 5 MHz, 0.1 m/s -> ~649 Hz
    expect(computeDopplerBloodFlowShift(5e6, 0.1, 1540)).toBeCloseTo(649.35, 1)
  })

  it('maps frequency logarithmically to SVG x coordinates', () => {
    expect(freqToLogX(20, 40, 400)).toBeCloseTo(40, 5)
    expect(freqToLogX(20000, 40, 400)).toBeCloseTo(400, 5)
    // Geometric mean ~632 Hz should be near midpoint 220
    expect(freqToLogX(Math.sqrt(20 * 20000), 40, 400)).toBeCloseTo(220, 4)
  })
})

import { describe, expect, it } from 'vitest'
import {
  barTempAtDistance,
  blackbodyGlowColor,
  celsiusToKelvin,
  conductionHeat,
  conductionPower,
  layeredConduction,
  netRadiationPower,
  parallelConductionPower,
  rValueImperialFromSI,
  rValueSI,
  radiationPower,
  starRadiusFromPower,
  tempRatioForSamePower,
  windowHeatLossFraction
} from '../utils/ch13Phys'

describe('ch13Phys conduction', () => {
  it('matches body fat conduction, bar temperature profile, and composite wall example', () => {
    const qFat = conductionHeat(0.2, 1.7, 3.0, 0.03, 1800)
    expect(qFat).toBeCloseTo(6.12e4, -2)

    expect(barTempAtDistance(27, 85, 0.22, 0.68)).toBeCloseTo(45.76, 1)

    const insulated = layeredConduction(
      [
        { k: 0.08, L: 0.019 },
        { k: 0.03, L: 0.076 }
      ],
      35,
      25,
      4
    )
    const bare = layeredConduction([{ k: 0.08, L: 0.019 }], 35, 25, 4)

    expect(insulated.interfaceTemps[0]).toBeCloseTo(23.2, 1)
    expect(insulated.heatPerHourJ).toBeCloseTo(9.55e5, -4)
    expect(bare.heatPerHourJ / insulated.heatPerHourJ).toBeCloseTo(11.7, 1)

    // Parallel conduction adds branches
    const pPar = parallelConductionPower(
      [
        { k: 240, A: 0.01, L: 1 },
        { k: 390, A: 0.01, L: 1 }
      ],
      10
    )
    expect(pPar).toBeCloseTo(conductionPower(630, 0.01, 10, 1), 4)

    // Small single-pane glass window dominates heat loss of styrofoam wall
    const frac = windowHeatLossFraction(
      { k: 0.01, A: 18, L: 0.1 },
      { k: 0.8, A: 0.16, L: 0.002 }
    )
    expect(frac).toBeGreaterThan(0.95)

    // R-value conversion sanity
    expect(rValueImperialFromSI(rValueSI(0.1, 0.01))).toBeCloseTo(56.78, 1)
  })
})

describe('ch13Phys radiation', () => {
  it('matches stove equilibrium, Betelgeuse radius, and emissivity ratio', () => {
    expect(celsiusToKelvin(18)).toBeCloseTo(291.15, 2)
    expect(netRadiationPower(0.9, 3.5, 291, 291)).toBe(0)
    expect(radiationPower(0.9, 291, 3.5)).toBeCloseTo(1280, -1)

    const rBetel = starRadiusFromPower(4e30, 2900, 1)
    expect(rBetel).toBeCloseTo(2.82e11, -10)

    expect(tempRatioForSamePower(0.3, 0.6)).toBeCloseTo(Math.pow(2, 0.25), 4)
    expect(blackbodyGlowColor(300)).not.toBe(blackbodyGlowColor(1200))
    expect(blackbodyGlowColor(1200)).not.toBe(blackbodyGlowColor(2000))
  })
})

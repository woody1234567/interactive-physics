import { describe, expect, it } from 'vitest'
import {
  AVOGADRO_NA,
  STP_PRESSURE_PA,
  STP_TEMP_K,
  avgTranslationalKE,
  ballisticTransitTime,
  boyleFinalPressure,
  charlesFinalVolume,
  countFromMoles,
  diffusionTransitTime,
  fickDiffusedMass,
  idealGasInternalEnergy,
  idealGasPressure,
  idealGasVolume,
  maxwellSpeedPdf,
  meanSpeed,
  meanSquaredSpeed,
  molesFromMass,
  mostProbableSpeed,
  particleMassKg,
  rmsSpeed,
  scubaDiveDurationMin,
  squaredMeanSpeed
} from '../utils/ch14Phys'

describe('ch14Phys moles & ideal gas law', () => {
  it('matches Hope diamond, STP molar volume, and scuba diving examples', () => {
    const nC = molesFromMass(8.9, 12.011)
    expect(nC).toBeCloseTo(0.741, 3)
    expect(countFromMoles(nC)).toBeCloseTo(4.46e23, -21)

    const vStp = idealGasVolume(1, STP_TEMP_K, STP_PRESSURE_PA)
    expect(vStp).toBeCloseTo(0.0224, 3)
    expect(idealGasPressure(1, STP_TEMP_K, vStp)).toBeCloseTo(STP_PRESSURE_PA, -2)

    expect(boyleFinalPressure(200, 1, 2)).toBe(100)
    expect(charlesFinalVolume(1, 300, 600)).toBe(2)

    const scuba = scubaDiveDurationMin(0.015, 2.02e7, 10.0, 0.03, 1.01e5)
    expect(scuba.pfPa).toBeCloseTo(2.0145e5, -2)
    expect(scuba.durationMin).toBeCloseTo(49.6, 0)
  })
})

describe('ch14Phys kinetic theory & diffusion', () => {
  it('verifies Maxwell speed ordering, v_rms, and mean-square inequality', () => {
    const vp = mostProbableSpeed(28, 293)
    const vmean = meanSpeed(28, 293)
    const vrms = rmsSpeed(28, 293)
    expect(vp).toBeLessThan(vmean)
    expect(vmean).toBeLessThan(vrms)
    expect(vrms).toBeCloseTo(511, 0)
    expect(rmsSpeed(32, 293)).toBeCloseTo(478, 0)
    expect(maxwellSpeedPdf(vp, 28, 293)).toBeGreaterThan(maxwellSpeedPdf(vp * 2, 28, 293))

    const ms = meanSquaredSpeed([3, 7, 9])
    const sm = squaredMeanSpeed([3, 7, 9])
    expect(ms).toBeGreaterThan(sm)
    expect(avgTranslationalKE(300)).toBeCloseTo(6.21e-21, 23)
    expect(idealGasInternalEnergy(1, 300, 1.5)).toBeCloseTo(3739.5, 0)
    expect(particleMassKg(12.011)).toBeCloseTo(0.012011 / AVOGADRO_NA, 30)
  })

  it('matches leaf transpiration Fick law example', () => {
    const mLeaf = fickDiffusedMass(2.4e-5, 8.0e-11, 0.011, 2.5e-5, 3600)
    expect(mLeaf).toBeCloseTo(3.04e-9, 10)
    expect(diffusionTransitTime(1, 1e-5)).toBeCloseTo(50000, 0)
    expect(ballisticTransitTime(1, 500)).toBeCloseTo(0.002, 4)
  })
})

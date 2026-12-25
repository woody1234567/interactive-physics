import { describe, expect, it } from 'vitest'
import {
  C_WATER_LIQUID,
  L_FUSION_WATER,
  adiabaticFinalPressure,
  adiabaticFinalTemp,
  adiabaticWork,
  carnotCopHeatPump,
  carnotCopRefrigerator,
  carnotEfficiency,
  checkEngineLaws,
  copHeatPump,
  copRefrigerator,
  engineEfficiency,
  engineRejectedHeatFromEff,
  firstLawDeltaU,
  heatTransferUniverseEntropy,
  idealGasDeltaU,
  isobaricWork,
  isothermalWork,
  molarHeatCapacities,
  naiveCelsiusEfficiency,
  phaseChangeEntropy,
  tempChangeEntropy,
  unavailableWork
} from '../utils/ch15Phys'

describe('ch15Phys First Law & thermal processes', () => {
  it('matches sign convention, isothermal argon, and ideal gas process examples', () => {
    expect(firstLawDeltaU(1500, 2200)).toBe(-700)
    expect(firstLawDeltaU(1500, -2200)).toBe(3700)
    expect(idealGasDeltaU(3.0, 540, 350, 3)).toBeCloseTo(-7105, -1)

    expect(isobaricWork(2.0e5, 0.01, 0.02)).toBeCloseTo(2000, 1)
    expect(isothermalWork(2.0, 298, 0.025, 0.05)).toBeCloseTo(3433, -1)

    const pF = adiabaticFinalPressure(1e5, 1, 0.5, 5 / 3)
    expect(pF).toBeGreaterThan(2e5) // steeper than isotherm!
    const tF = adiabaticFinalTemp(300, 1, 0.5, 5 / 3)
    expect(tF).toBeGreaterThan(300)
    expect(adiabaticWork(1, 400, 300, 3)).toBeCloseTo(1246.5, 0)

    const mono = molarHeatCapacities('monatomic')
    expect(mono.cP - mono.cV).toBeCloseTo(8.31, 4)
    expect(mono.gamma).toBeCloseTo(5 / 3, 5)
    const dia = molarHeatCapacities('diatomic')
    expect(dia.gamma).toBeCloseTo(7 / 5, 5)
  })
})

describe('ch15Phys engines, Carnot, COP & entropy', () => {
  it('matches auto engine, OTEC, refrigerators, and law checker', () => {
    expect(engineEfficiency(2510, 11410)).toBeCloseTo(0.22, 2)
    expect(engineRejectedHeatFromEff(2510, 0.22)).toBeCloseTo(8900, -1)
    expect(carnotEfficiency(298.2, 280.2)).toBeCloseTo(0.0604, 3)
    expect(naiveCelsiusEfficiency(25, 7)).toBeCloseTo(0.72, 2) // demonstrates °C mistake!

    expect(carnotCopHeatPump(300, 280)).toBeCloseTo(carnotCopRefrigerator(300, 280) + 1, 5)
    expect(copRefrigerator(400, 100)).toBe(4)
    expect(copHeatPump(500, 100)).toBe(5)

    expect(checkEngineLaws(500, 400, 100)).toBe('valid-irreversible')
    expect(checkEngineLaws(1000, 0, 1000, 600, 300)).toBe('violates-second')
    expect(checkEngineLaws(500, 300, 300)).toBe('violates-first')
    expect(checkEngineLaws(1000, 500, 500, 600, 300)).toBe('valid-reversible')
  })

  it('matches copper bar entropy increase, unavailable work, and ice melting', () => {
    const s = heatTransferUniverseEntropy(1200, 650, 350)
    expect(s.dSUniv).toBeCloseTo(1.582, 2)
    expect(unavailableWork(150, s.dSUniv)).toBeCloseTo(237.4, 0)
    expect(phaseChangeEntropy(2.3, L_FUSION_WATER, 273)).toBeCloseTo(2822, -1)
    expect(tempChangeEntropy(1, C_WATER_LIQUID, 300, 350)).toBeGreaterThan(0)
  })
})

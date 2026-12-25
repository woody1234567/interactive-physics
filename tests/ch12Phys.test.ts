import { describe, expect, it } from 'vitest'
import {
  WATER_CONSTANTS,
  YOUNG_MODULUS_STEEL,
  boilingPointWaterC,
  cToF,
  cToK,
  calorimetryFinalTemp,
  containerOverflow,
  convertLinearScale,
  deltaCToDeltaF,
  dewPointC,
  expandedDensity,
  fToC,
  gasThermometerPressure,
  iceDrinkEquilibrium,
  joulesToKcal,
  joulesToKwh,
  kToC,
  latentHeat,
  linearExpansion,
  relativeHumidityPct,
  sensibleHeat,
  sidewalkBuckleHeight,
  solveUnknownSpecificHeat,
  thermalStress,
  thermocoupleVoltageMv,
  volumeExpansion,
  waterDensityNear4C,
  waterHeatingState,
  waterSaturationVaporPressurePa
} from '../utils/ch12Phys'

describe('ch12Phys temperature scales', () => {
  it('converts between C, F, K and custom linear scales', () => {
    expect(fToC(98.6)).toBeCloseTo(37.0, 2)
    expect(cToF(-20.0)).toBeCloseTo(-4.0, 2)
    expect(cToK(0)).toBeCloseTo(273.15, 2)
    expect(kToC(373.15)).toBeCloseTo(100, 2)
    expect(deltaCToDeltaF(10)).toBeCloseTo(18, 2)
    expect(convertLinearScale(50, 20, 120)).toBeCloseTo(70, 2)
    expect(gasThermometerPressure(-273.15, 1000)).toBeCloseTo(0, 4)
    expect(thermocoupleVoltageMv(100)).toBeCloseTo(4.1, 2)
  })
})

describe('ch12Phys thermal expansion & stress', () => {
  it('matches sidewalk buckling, steel thermal stress, and radiator overflow', () => {
    const dL = linearExpansion(12e-6, 3.0, 13)
    expect(dL).toBeCloseTo(4.68e-4, 6)
    expect(sidewalkBuckleHeight(3.0, dL)).toBeCloseTo(0.053, 3)

    const stress = thermalStress(YOUNG_MODULUS_STEEL, 12e-6, 19)
    expect(stress).toBeCloseTo(4.56e7, -5)

    const overflow = containerOverflow(4.1e-4, 51e-6, 15, 86)
    expect(overflow).toBeCloseTo(0.463, 2)
    expect(volumeExpansion(36e-6, 1, 10)).toBeCloseTo(3.6e-4, 6)
    expect(expandedDensity(1000, 207e-6, 10)).toBeLessThan(1000)
  })

  it('shows anomalous water density peaking at 4 °C', () => {
    expect(waterDensityNear4C(4)).toBeGreaterThan(waterDensityNear4C(0))
    expect(waterDensityNear4C(4)).toBeGreaterThan(waterDensityNear4C(10))
  })
})

describe('ch12Phys specific heat, calorimetry & latent heat', () => {
  it('matches shower energy and calorimetry examples', () => {
    const qShower = sensibleHeat(WATER_CONSTANTS.cWater, 120, 46)
    expect(qShower).toBeCloseTo(2.31e7, -5)
    expect(joulesToKwh(qShower)).toBeCloseTo(6.42, 2)
    expect(joulesToKcal(4186)).toBeCloseTo(1, 4)

    const cUnknown = solveUnknownSpecificHeat(0.15, 900, 0.2, 4186, 18, 0.04, 97, 22)
    expect(cUnknown).toBeCloseTo(1296, -1)

    const tEq = calorimetryFinalTemp([
      { massKg: 1, c: 4186, initialTempC: 20 },
      { massKg: 1, c: 4186, initialTempC: 80 }
    ])
    expect(tEq).toBeCloseTo(50, 2)
  })

  it('tracks heating curve phases and lemonade ice melting', () => {
    const stIce = waterHeatingState(1, 10000, -30)
    expect(stIce.phase).toBe('ice')
    const stMelt = waterHeatingState(1, 100000, -30)
    expect(stMelt.phase).toBe('melting')
    expect(stMelt.tempC).toBe(0)
    const stLiq = waterHeatingState(1, 500000, -30)
    expect(stLiq.phase).toBe('liquid')
    const stBoil = waterHeatingState(1, 1000000, -30)
    expect(stBoil.phase).toBe('boiling')
    expect(stBoil.tempC).toBe(100)
    expect(latentHeat(1, WATER_CONSTANTS.lVapor)).toBe(2.26e6)

    const lem = iceDrinkEquilibrium(0.32, 27, 0.5, 0)
    expect(lem.allMelted).toBe(false)
    expect(lem.finalTempC).toBe(0)
    expect(lem.meltedIceKg).toBeCloseTo(0.108, 2)
  })
})

describe('ch12Phys phase equilibrium & humidity', () => {
  it('approximates water saturation vapor pressure and boiling point', () => {
    expect(waterSaturationVaporPressurePa(25)).toBeCloseTo(3169, -2)
    expect(waterSaturationVaporPressurePa(100)).toBeCloseTo(1.013e5, -3)
    expect(boilingPointWaterC(1.013e5)).toBeCloseTo(100, 0)
    expect(boilingPointWaterC(0.53e5)).toBeCloseTo(83, 0)
  })

  it('computes relative humidity and dew point accurately', () => {
    const rh32 = relativeHumidityPct(2000, 32)
    expect(rh32).toBeCloseTo(42, 0)
    const rh21 = relativeHumidityPct(2000, 21)
    expect(rh21).toBeCloseTo(80, 0)
    expect(dewPointC(waterSaturationVaporPressurePa(18))).toBeCloseTo(18, 1)
  })
})

import { describe, expect, it } from 'vitest'
import {
  ATM_PA,
  G_ACCEL,
  MERCURY_DENSITY,
  SEAWATER_DENSITY,
  WATER_DENSITY_4C,
  buildParabolicProfilePoints,
  calcAirfoilLift,
  calcApparentWeight,
  calcAreaCircle,
  calcBalloonPayload,
  calcBarometerHeight,
  calcBernoulliPressure,
  calcBernoulliTerms,
  calcBuoyantForce,
  calcContinuityRadiusRatio,
  calcContinuitySpeed,
  calcDamTotalForce,
  calcDensity,
  calcFloatingState,
  calcForceFromPressure,
  calcHydraulicLift,
  calcHydrostaticPressure,
  calcMaxSuctionHeight,
  calcPoiseuilleFlowRate,
  calcPoiseuillePressureDrop,
  calcPressure,
  calcRaftDraft,
  calcReynoldsNumber,
  calcSpecificGravity,
  calcStokesDrag,
  calcSubmergedFraction,
  calcTorricelliRange,
  calcTorricelliSpeed,
  calcViscousShearForce,
  calcVolumeFlowRate,
  calcWeightFromDensity,
  convertPressureUnits
} from '../utils/ch11Phys'

describe('ch11Phys constants & density/pressure', () => {
  it('computes blood weight and hand force examples accurately', () => {
    const bloodWeight = calcWeightFromDensity(1060, 5.2e-3)
    expect(bloodWeight).toBeCloseTo(54.02, 1)
    expect(calcSpecificGravity(1060)).toBeCloseTo(1.06, 3)
    expect(calcDensity(1060, 1)).toBe(1060)

    const handForce = calcForceFromPressure(1.2e5, 8.4e-3)
    expect(handForce).toBeCloseTo(1008, 0)
    expect(calcPressure(handForce, 8.4e-3)).toBeCloseTo(1.2e5, 0)
  })

  it('handles zero area gracefully', () => {
    expect(calcPressure(100, 0)).toBe(0)
    expect(calcDensity(10, 0)).toBe(0)
  })

  it('converts standard atmosphere accurately', () => {
    const conv = convertPressureUnits(ATM_PA)
    expect(conv.atm).toBeCloseTo(1, 3)
    expect(conv.mmHg).toBeCloseTo(760, 0)
    expect(conv.psi).toBeCloseTo(14.7, 1)
  })
})

describe('ch11Phys hydrostatics & gauges', () => {
  it('computes pool pressure at 5.5 m and standing blood pressure shift', () => {
    const poolP = calcHydrostaticPressure(1.01e5, WATER_DENSITY_4C, 5.5)
    expect(poolP).toBeCloseTo(1.549e5, -2)

    const footDeltaP = calcHydrostaticPressure(0, 1060, 1.35)
    expect(footDeltaP).toBeCloseTo(1.402e4, -2)
  })

  it('returns barometer height ~0.76 m for Hg and max suction ~10.3 m for water', () => {
    expect(calcBarometerHeight(ATM_PA, MERCURY_DENSITY)).toBeCloseTo(0.76, 2)
    expect(calcMaxSuctionHeight(ATM_PA, WATER_DENSITY_4C)).toBeCloseTo(10.34, 1)
  })

  it('reduces hydrostatic pressure to surface pressure at depth 0', () => {
    expect(calcHydrostaticPressure(ATM_PA, SEAWATER_DENSITY, 0)).toBe(ATM_PA)
    expect(calcDamTotalForce(10, 0)).toBe(0)
    expect(calcDamTotalForce(10, 20)).toBeCloseTo(0.5 * 1000 * G_ACCEL * 20 * 10 * 20, 0)
  })
})

describe('ch11Phys Pascal & Archimedes principles', () => {
  it('matches level and offset hydraulic lift examples', () => {
    const level = calcHydraulicLift(0.012, 0.15, 20500, 0, 800, 0.1)
    expect(level.inputForceN).toBeCloseTo(131.2, 1)
    expect(level.mechanicalAdvantage).toBeCloseTo(156.25, 2)
    expect(level.workInJ).toBeCloseTo(level.workOutJ, 5)

    const offset = calcHydraulicLift(0.012, 0.15, 20500, 1.1, 800, 0.1)
    expect(offset.inputForceN).toBeCloseTo(127.3, 1)
  })

  it('matches pine raft draft and helium blimp payload examples', () => {
    const raftVol = 4.0 * 4.0 * 0.3
    const raftW = calcWeightFromDensity(550, raftVol)
    const maxFb = calcBuoyantForce(WATER_DENSITY_4C, raftVol)
    expect(raftW).toBeCloseTo(25872, 0)
    expect(maxFb).toBeCloseTo(47040, 0)
    expect(calcFloatingState(550, WATER_DENSITY_4C)).toBe('float')
    expect(calcFloatingState(1000, WATER_DENSITY_4C)).toBe('neutral')
    expect(calcFloatingState(7860, WATER_DENSITY_4C)).toBe('sink')
    expect(calcSubmergedFraction(550, WATER_DENSITY_4C)).toBeCloseTo(0.55, 3)
    expect(calcRaftDraft(550, WATER_DENSITY_4C, 0.3)).toBeCloseTo(0.165, 3)

    const payload = calcBalloonPayload(5.4e3, 1.2, 0.179)
    expect(payload).toBeCloseTo(5.4e4, -2)

    expect(calcApparentWeight(2700, 1000, 0.001)).toBeCloseTo((2700 - 1000) * 0.001 * G_ACCEL, 3)
  })
})

describe('ch11Phys continuity, Bernoulli & viscous flow', () => {
  it('verifies continuity equation and blocked artery radius ratio', () => {
    const Q = 8.0e-3 / 30.0
    const v1 = Q / 2.85e-4
    expect(v1).toBeCloseTo(0.936, 2)
    expect(calcContinuitySpeed(2.85e-4, v1, 1.425e-4)).toBeCloseTo(v1 * 2, 3)
    expect(calcVolumeFlowRate(2.85e-4, v1)).toBeCloseTo(Q, 6)
    expect(calcContinuityRadiusRatio(3, 1)).toBeCloseTo(Math.sqrt(3), 4)
  })

  it('verifies Bernoulli reduction to hydrostatics when v1 = v2', () => {
    const p2 = calcBernoulliPressure(1.0e5, 2, 5, 2, 0, WATER_DENSITY_4C)
    expect(p2).toBeCloseTo(calcHydrostaticPressure(1.0e5, WATER_DENSITY_4C, 5), 3)

    const terms = calcBernoulliTerms(1e5, 1000, 2, 3)
    expect(terms.totalHead).toBeCloseTo(1e5 + 2000 + 29400, 2)

    const lift = calcAirfoilLift(70, 60, 1.29, 20)
    expect(lift.deltaP).toBeCloseTo(0.5 * 1.29 * (4900 - 3600), 2)
    expect(lift.liftN).toBeCloseTo(lift.deltaP * 20, 2)
  })

  it('verifies Torricelli speed and horizontal range', () => {
    expect(calcTorricelliSpeed(5)).toBeCloseTo(Math.sqrt(2 * G_ACCEL * 5), 4)
    // Max range occurs when depth == heightAboveFloor == H/2 => R = H
    expect(calcTorricelliRange(5, 5)).toBeCloseTo(10, 3)
  })

  it('verifies Poiseuille law R⁴ scaling and syringe example', () => {
    const q = 1.0e-6 / 3.0
    const dp = calcPoiseuillePressureDrop(q, 4.0e-4, 1.5e-3, 0.025)
    expect(dp).toBeCloseTo(1244, -1)
    expect(calcPoiseuilleFlowRate(4.0e-4, dp, 1.5e-3, 0.025)).toBeCloseTo(q, 8)

    // Halving radius reduces flow rate to 1/16
    const qFull = calcPoiseuilleFlowRate(1e-3, 1000, 1e-3, 0.1)
    const qHalf = calcPoiseuilleFlowRate(0.5e-3, 1000, 1e-3, 0.1)
    expect(qHalf / qFull).toBeCloseTo(1 / 16, 6)

    // Plunger force check
    expect(calcForceFromPressure(1900 + dp, 8.0e-5)).toBeCloseTo(0.251, 2)

    // Reynolds, Stokes, shear & profile checks
    expect(calcReynoldsNumber(0.2, 1060, 0.005, 4e-3)).toBeCloseTo(530, 1)
    expect(calcStokesDrag(1e-3, 1e-3, 1)).toBeCloseTo(6 * Math.PI * 1e-6, 9)
    expect(calcViscousShearForce(0.1, 2, 3, 0.05)).toBeCloseTo(12, 5)
    expect(calcAreaCircle(1)).toBeCloseTo(Math.PI, 6)

    const profile = buildParabolicProfilePoints(10)
    expect(profile.length).toBe(11)
    expect(profile[0].vNorm).toBeCloseTo(0, 6)
    expect(profile[5].vNorm).toBeCloseTo(1, 6)
    expect(profile[10].vNorm).toBeCloseTo(0, 6)
  })
})

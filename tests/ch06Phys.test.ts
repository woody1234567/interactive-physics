import { describe, expect, it } from 'vitest'
import {
  computeAveragePower,
  computeClimbHeightFromEnergy,
  computeDownhillSkiing,
  computeEnergyBalance,
  computeForceVelocityPower,
  computeGravitationalPE,
  computeGravityWork,
  computePathWorkComparison,
  computeRestEnergy,
  computeVariableForceWork,
  computeWorkConstantForce,
  computeWorkEnergyFinalSpeed,
  evaluateVariableForce,
  solveNonconservativeWork,
  WATTS_PER_HP
} from '../utils/ch06Phys'

describe('ch06Phys calculations', () => {
  it('computes constant-force work accurately (suitcase, weight lifting, truck crate)', () => {
    const suitcase = computeWorkConstantForce(45.0, 50.0, 75.0)
    expect(suitcase.work).toBeCloseTo(2169.41, 1)
    expect(suitcase.classification).toBe('positive')

    const liftUp = computeWorkConstantForce(710, 0, 0.65)
    expect(liftUp.work).toBeCloseTo(461.5, 1)
    expect(liftUp.classification).toBe('positive')

    const liftDown = computeWorkConstantForce(710, 180, 0.65)
    expect(liftDown.work).toBeCloseTo(-461.5, 1)
    expect(liftDown.classification).toBe('negative')

    const perp = computeWorkConstantForce(100, 90, 20)
    expect(perp.work).toBe(0)
    expect(perp.classification).toBe('zero')

    const noMove = computeWorkConstantForce(500, 0, 0)
    expect(noMove.work).toBe(0)
    expect(noMove.classification).toBe('zero')

    // Truck crate accelerated by static friction: f_s = 120 * 1.5 = 180 N over 65 m
    const crate = computeWorkConstantForce(120 * 1.5, 0, 65)
    expect(crate.work).toBeCloseTo(11700, 0)
  })

  it('verifies work-energy theorem examples (ion drive & downhill skiing)', () => {
    const ionWork = computeWorkConstantForce(5.6e-2, 0, 2.42e9).work
    const ion = computeWorkEnergyFinalSpeed(474, 275, ionWork)
    expect(ion.valid).toBe(true)
    expect(ion.vf).toBeCloseTo(804.64, 1)

    const ski = computeDownhillSkiing(58, 25, 3.6, 71, 57)
    expect(ski.netForce).toBeCloseTo(169.22, 1)
    expect(ski.vf).toBeCloseTo(18.6, 1)

    // Negative final KE should flag invalid
    const stop = computeWorkEnergyFinalSpeed(10, 2, -100)
    expect(stop.valid).toBe(false)
    expect(stop.vf).toBe(0)
  })

  it('computes variable-force work via Riemann sum and exact integral', () => {
    const spring = computeVariableForceWork('spring', 0.4, 20, 250)
    expect(spring.exactWork).toBeCloseTo(20, 5)
    expect(Math.abs(spring.riemannWork - spring.exactWork)).toBeLessThan(0.05)

    // Compound bow: peak 180 N around 0.306 m, let-off to 108 N at 0.500 m
    expect(evaluateVariableForce('compound-bow', 0.306)).toBeCloseTo(180, 1)
    expect(evaluateVariableForce('compound-bow', 0.5)).toBeCloseTo(108, 1)
    const bow = computeVariableForceWork('compound-bow', 0.5, 18)
    expect(bow.exactWork).toBeGreaterThan(55)
    expect(bow.exactWork).toBeLessThan(72)

    const mixed = computeVariableForceWork('mixed-step', 0.5, 10)
    // 0..0.2: 140*0.2=28; 0.2..0.35: 70*0.15=10.5; 0.35..0.5: -90*0.15=-13.5 => 25 J
    expect(mixed.exactWork).toBeCloseTo(25, 0)
  })

  it('verifies gravitational PE reference independence and conservative vs nonconservative work', () => {
    const peA = computeGravitationalPE(2, 10, 0)
    const peB = computeGravitationalPE(2, 3, 0)
    const peARef = computeGravitationalPE(2, 10, 5)
    const peBRef = computeGravitationalPE(2, 3, 5)
    expect(peA - peB).toBeCloseTo(peARef - peBRef, 6)
    expect(computeGravityWork(2, 10, 3)).toBeCloseTo(peA - peB, 6)

    const cmp = computePathWorkComparison(5, 4, 0, 6, 12, 0.8, 0.25)
    expect(cmp.gravityWorkRoundTrip).toBe(0)
    expect(cmp.frictionWorkPathB).toBeCloseTo(cmp.frictionWorkPathA * 2, 5)
    expect(cmp.frictionWorkRoundTripB).toBeLessThan(cmp.frictionWorkRoundTripA)
  })

  it('verifies conservation of mechanical energy and nonconservative work examples', () => {
    // Trampoline gymnast: h0=1.20 -> hf=4.80, vf=0 => v0=8.40 m/s
    const v0 = Math.sqrt(-2 * 9.8 * (1.2 - 4.8))
    expect(v0).toBeCloseTo(8.4, 2)

    // Daredevil motorcyclist: v0=38, h0=70 -> hf=35
    const moto = computeEnergyBalance(100, 70, 38, 35, 0)
    expect(moto.vf).toBeCloseTo(46.15, 1)

    // Kingda Ka ideal: dh=127, v0=6 -> vf ≈ 50.25 m/s
    const ideal = computeEnergyBalance(55, 127, 6, 0, 0)
    expect(ideal.vf).toBeCloseTo(50.25, 1)

    // Kingda Ka with friction: vf=45 => Wnc ≈ -13755.5 J
    const wnc = solveNonconservativeWork(55, 127, 6, 0, 45)
    expect(wnc).toBeCloseTo(-13755.5, 0)

    // Fireworks rocket: m=0.20, v0=0, dh=+29, Wnc=425 => vf ≈ 60.68 m/s
    const rocket = computeEnergyBalance(0.2, 0, 0, 29, 425)
    expect(rocket.vf).toBeCloseTo(60.68, 1)
  })

  it('verifies power, hp conversion, climb height, and mass-energy equivalence', () => {
    const p1 = computeAveragePower(WATTS_PER_HP * 10, 10)
    expect(p1.hp).toBeCloseTo(1, 5)

    const fv = computeForceVelocityPower(500, 20)
    expect(fv.watts).toBe(10000)
    expect(fv.hp).toBeCloseTo(10000 / WATTS_PER_HP, 3)

    // Climber with 1.0e6 J (≈ 250 Cal), m=65 kg, 50% efficiency
    const hHalf = computeClimbHeightFromEnergy(1.0e6, 65, 0.5)
    expect(hHalf).toBeCloseTo(784.9, 0)

    // E = mc^2 for 1 kg
    expect(computeRestEnergy(1)).toBeCloseTo(9.0e16, -12)
  })
})

import { describe, expect, it } from 'vitest'
import {
  CH19_ELEMENTARY_CHARGE,
  CH19_PROTON_MASS,
  computeAcceleratedSpeed,
  computeCapacitorState,
  computeFieldFromGradient,
  computeNetPotential,
  computePotentialWorkAndEnergy,
  computeSystemAssemblyEnergy,
  sampleActionPotentialMv
} from '../utils/ch19Phys'

describe('ch19Phys', () => {
  it('computes electric potential work, eV, and proton speed', () => {
    const res = computePotentialWorkAndEnergy(CH19_ELEMENTARY_CHARGE, 100, 0)
    expect(res.deltaV).toBe(-100)
    expect(res.deltaEpeEv).toBeCloseTo(-100, 5)
    expect(res.workByFieldJ).toBeGreaterThan(0)

    const vProton = computeAcceleratedSpeed(CH19_ELEMENTARY_CHARGE, CH19_PROTON_MASS, 100, 0)
    expect(vProton).toBeCloseTo(1.384e5, -2)
  })

  it('computes scalar potential superposition and assembly energy', () => {
    // Midpoint of equal opposite charges has zero potential!
    const vMid = computeNetPotential(0, 0, [
      { x: -1, y: 0, qC: 2e-6 },
      { x: 1, y: 0, qC: -2e-6 }
    ])
    expect(vMid).toBeCloseTo(0, 5)

    // Assembly energy of two +1 uC charges separated by 1 m
    const u = computeSystemAssemblyEnergy([
      { x: 0, y: 0, qC: 1e-6 },
      { x: 1, y: 0, qC: 1e-6 }
    ])
    expect(u).toBeCloseTo(8.988e-3, 5)
  })

  it('computes capacitor capacitance, dielectric effect, and stored energy', () => {
    // Computer keyboard pressed state: kappa=3.5, A=9.5e-5, d=1.5e-4 -> ~19.6 pF
    const pressed = computeCapacitorState({
      areaM2: 9.5e-5,
      separationM: 0.15e-3,
      kappa: 3.5,
      mode: 'constantV',
      batteryV: 5,
      fixedChargeC: 0
    })
    expect(pressed.capacitanceF * 1e12).toBeCloseTo(19.63, 1)

    // Isolated capacitor: inserting dielectric (kappa=2) halves V and doubles C
    const emptyIso = computeCapacitorState({
      areaM2: 0.01,
      separationM: 0.001,
      kappa: 1,
      mode: 'constantQ',
      batteryV: 0,
      fixedChargeC: 1e-9
    })
    const filledIso = computeCapacitorState({
      areaM2: 0.01,
      separationM: 0.001,
      kappa: 2,
      mode: 'constantQ',
      batteryV: 0,
      fixedChargeC: 1e-9
    })
    expect(filledIso.capacitanceF).toBeCloseTo(2 * emptyIso.capacitanceF, 15)
    expect(filledIso.voltageV).toBeCloseTo(0.5 * emptyIso.voltageV, 4)
    expect(filledIso.energyJ).toBeCloseTo(0.5 * emptyIso.energyJ, 12)
  })

  it('computes gradient field and action potential resting/peak values', () => {
    expect(computeFieldFromGradient(-100, 0.02)).toBeCloseTo(5000, 4)
    expect(sampleActionPotentialMv(0.2)).toBe(-70)
    expect(sampleActionPotentialMv(1.5)).toBeCloseTo(30, 0)
  })
})

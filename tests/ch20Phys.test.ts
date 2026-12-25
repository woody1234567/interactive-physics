import { describe, expect, it } from 'vitest'
import {
  computeAcRms,
  computeCapacitorCombos,
  computeComboSeriesParallel,
  computeCurrentFromCharge,
  computeOhmsLaw,
  computeParallelResistors,
  computeRcState,
  computeSeriesResistors,
  computeTerminalVoltage,
  computeWireResistance,
  solveTwoLoopKirchhoff
} from '../utils/ch20Phys'

describe('ch20Phys', () => {
  it('computes current, Ohm law, and wire resistance with temperature', () => {
    expect(computeCurrentFromCharge(0.612, 3600)).toBeCloseTo(0.17e-3, 6)
    const ohm = computeOhmsLaw(120, 15)
    expect(ohm.currentA).toBeCloseTo(8, 6)
    expect(ohm.powerW).toBeCloseTo(960, 4)

    // Copper wire resistance doubles when length doubles
    const w1 = computeWireResistance(1.72e-8, 0.00393, 20, 10, 1)
    const w2 = computeWireResistance(1.72e-8, 0.00393, 20, 20, 1)
    expect(w2.resistanceOhm).toBeCloseTo(2 * w1.resistanceOhm, 6)
  })

  it('computes AC RMS values and average power', () => {
    const ac = computeAcRms(170, 12)
    expect(ac.vRms).toBeCloseTo(120.2, 1)
    expect(ac.avgPowerW).toBeCloseTo(ac.peakPowerW / 2, 4)
  })

  it('analyzes series, parallel, and combo resistor networks', () => {
    const s = computeSeriesResistors(12, [2, 4, 6])
    expect(s.rEq).toBe(12)
    expect(s.currentA).toBeCloseTo(1, 6)
    expect(s.drops).toEqual([2, 4, 6])

    const p = computeParallelResistors(12, [6, 6, null])
    expect(p.rEq).toBeCloseTo(3, 6)
    expect(p.totalCurrentA).toBeCloseTo(4, 6)

    const combo = computeComboSeriesParallel(12, 2, 4, 4)
    expect(combo.r23).toBeCloseTo(2, 6)
    expect(combo.rEq).toBeCloseTo(4, 6)
    expect(combo.iTotal).toBeCloseTo(3, 6)
    expect(combo.i2).toBeCloseTo(1.5, 6)
  })

  it('computes battery terminal voltage and Kirchhoff junction/loop conservation', () => {
    // When R = r, terminal voltage = 0.5 * emf
    const batt = computeTerminalVoltage(12, 2, 2)
    expect(batt.terminalV).toBeCloseTo(6, 6)

    const k = solveTwoLoopKirchhoff(12, 6, 4, 6, 4)
    // Junction rule: I1 + I3 = I2
    expect(k.i1 + k.i3).toBeCloseTo(k.i2, 6)
    // Loop rules
    expect(12 - k.i1 * 4 - k.i2 * 6).toBeCloseTo(0, 6)
    expect(6 - k.i3 * 4 - k.i2 * 6).toBeCloseTo(0, 6)
  })

  it('computes capacitor combos and RC time constant milestones', () => {
    const cc = computeCapacitorCombos(6, 3)
    expect(cc.parallelUf).toBe(9)
    expect(cc.seriesUf).toBeCloseTo(2, 6)

    // Charging at t = tau reaches 63.2%
    const ch = computeRcState({ mode: 'charge', rOhm: 1000, cF: 2e-3, v0: 10, tS: 2.0 })
    expect(ch.tauS).toBeCloseTo(2.0, 6)
    expect(ch.vCapV / 10).toBeCloseTo(1 - Math.exp(-1), 4)

    // Discharging at t = tau falls to 36.8%
    const dis = computeRcState({ mode: 'discharge', rOhm: 1000, cF: 2e-3, v0: 10, tS: 2.0 })
    expect(dis.vCapV / 10).toBeCloseTo(Math.exp(-1), 4)
  })
})

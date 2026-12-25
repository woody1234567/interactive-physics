import { describe, expect, it } from 'vitest'
import {
  CH18_EPSILON_0,
  computeCoulombForceMag,
  computeCoulombForceVec,
  computeElectricFlux,
  computeElectronCount,
  computeEqualizedCharges,
  computeGaussFlux,
  computeNetElectricField,
  computeParallelPlateField,
  computeSphericalShellField
} from '../utils/ch18Phys'

describe('ch18Phys', () => {
  it('computes charge quantization and contact equalization', () => {
    // 1.00 C contains ~6.24e18 electrons
    expect(computeElectronCount(1.0)).toBeCloseTo(6.24e18, -16)
    // Four spheres: +1.6, +6.2, -4.8, -9.4 uC -> -1.6 uC each
    expect(computeEqualizedCharges([1.6, 6.2, -4.8, -9.4])).toBeCloseTo(-1.6, 5)
  })

  it('computes Coulomb force magnitude and vector directions', () => {
    // Two +1 uC charges separated by 1 m -> ~8.99e-3 N
    expect(computeCoulombForceMag(1e-6, 1e-6, 1)).toBeCloseTo(8.988e-3, 5)
    // Repulsive along +x
    const rep = computeCoulombForceVec({ x: 1, y: 0, qC: 1e-6 }, { x: 0, y: 0, qC: 1e-6 })
    expect(rep.fx).toBeGreaterThan(0)
    expect(rep.fy).toBeCloseTo(0, 8)
    // Attractive along -x
    const att = computeCoulombForceVec({ x: 1, y: 0, qC: -1e-6 }, { x: 0, y: 0, qC: 1e-6 })
    expect(att.fx).toBeLessThan(0)
  })

  it('computes zero electric field midpoint between equal positive charges', () => {
    const mid = computeNetElectricField(0, 0, [
      { x: -1, y: 0, qC: 2e-6 },
      { x: 1, y: 0, qC: 2e-6 }
    ])
    expect(mid.mag).toBeCloseTo(0, 5)
  })

  it('computes parallel plate field, flux angle dependence, and spherical shell Gauss law', () => {
    expect(computeParallelPlateField(CH18_EPSILON_0 * 100)).toBeCloseTo(100, 4)
    expect(computeElectricFlux(500, 2, 0)).toBeCloseTo(1000, 4)
    expect(computeElectricFlux(500, 2, 90)).toBeCloseTo(0, 6)

    // Shell radius 2 m: inside (1 m) = 0, outside (4 m) = point charge field
    expect(computeSphericalShellField(4e-6, 2, 1)).toBe(0)
    expect(computeSphericalShellField(4e-6, 2, 4)).toBeCloseTo(2247, 0)

    // Enclosed net charge +4 pC -> Gauss flux ~0.452 N·m^2/C
    expect(computeGaussFlux(4e-12)).toBeCloseTo(0.4518, 3)
  })
})

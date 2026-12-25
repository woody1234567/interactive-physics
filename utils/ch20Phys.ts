// Chapter 20: Electric Circuits — pure physics models

export const CH20_ELEMENTARY_CHARGE = 1.602176634e-19 // C

export interface ResistorMaterialPreset {
  id: string
  labelZh: string
  rho20: number // Ohm·m at 20°C
  alpha: number // 1/°C
}

export const CH20_MATERIALS: ResistorMaterialPreset[] = [
  { id: 'copper', labelZh: '銅（Copper）', rho20: 1.72e-8, alpha: 0.00393 },
  { id: 'aluminum', labelZh: '鋁（Aluminum）', rho20: 2.82e-8, alpha: 0.00391 },
  { id: 'tungsten', labelZh: '鎢（Tungsten）', rho20: 5.6e-8, alpha: 0.0045 },
  { id: 'iron', labelZh: '鐵（Iron）', rho20: 9.7e-8, alpha: 0.005 },
  { id: 'carbon', labelZh: '碳（Carbon）', rho20: 3.5e-5, alpha: -0.0005 },
  { id: 'nichrome', labelZh: '鎳鉻合金（Nichrome）', rho20: 1.1e-6, alpha: 0.0004 }
]

/** Current I = deltaQ / deltaT and electron count */
export function computeCurrentFromCharge(chargeC: number, timeS: number): number {
  if (timeS <= 0) return 0
  return chargeC / timeS
}

/** Ohm's law: I = V / R */
export function computeOhmsLaw(voltageV: number, resistanceOhm: number) {
  const r = Math.max(1e-6, resistanceOhm)
  const currentA = voltageV / r
  const powerW = voltageV * currentA
  return { currentA, powerW }
}

/** Wire resistance R = rho(T) * L / A */
export function computeWireResistance(
  rho20: number,
  alpha: number,
  tempC: number,
  lengthM: number,
  radiusMm: number
): { rhoT: number; areaM2: number; resistanceOhm: number } {
  const rhoT = rho20 * (1 + alpha * (tempC - 20))
  const rM = Math.max(1e-5, radiusMm * 1e-3)
  const areaM2 = Math.PI * rM * rM
  const resistanceOhm = (Math.max(1e-12, rhoT) * Math.max(1e-4, lengthM)) / areaM2
  return { rhoT, areaM2, resistanceOhm }
}

/** AC circuit peak and RMS values for purely resistive load */
export function computeAcRms(vPeak: number, resistanceOhm: number) {
  const r = Math.max(1e-6, resistanceOhm)
  const vRms = vPeak / Math.SQRT2
  const iPeak = vPeak / r
  const iRms = iPeak / Math.SQRT2
  const avgPowerW = vRms * iRms
  const peakPowerW = vPeak * iPeak
  return { vRms, iPeak, iRms, avgPowerW, peakPowerW }
}

/** Series resistors analysis */
export function computeSeriesResistors(voltageV: number, resistors: number[]) {
  const rEq = resistors.reduce((a, b) => a + Math.max(0, b), 0)
  const currentA = rEq > 0 ? voltageV / rEq : 0
  const drops = resistors.map((r) => currentA * r)
  const powers = resistors.map((r) => currentA * currentA * r)
  const totalPowerW = voltageV * currentA
  return { rEq, currentA, drops, powers, totalPowerW }
}

/** Parallel resistors analysis (skips null/open branches) */
export function computeParallelResistors(voltageV: number, branches: (number | null)[]) {
  let invSum = 0
  for (const r of branches) {
    if (r !== null && r > 0) invSum += 1 / r
  }
  const rEq = invSum > 0 ? 1 / invSum : Infinity
  const currents = branches.map((r) => (r !== null && r > 0 ? voltageV / r : 0))
  const totalCurrentA = currents.reduce((a, b) => a + b, 0)
  const totalPowerW = voltageV * totalCurrentA
  return { rEq, currents, totalCurrentA, totalPowerW }
}

/** Combo network: R1 in series with (R2 || R3) */
export function computeComboSeriesParallel(voltageV: number, r1: number, r2: number, r3: number) {
  const r23 = (r2 * r3) / Math.max(1e-6, r2 + r3)
  const rEq = r1 + r23
  const iTotal = voltageV / Math.max(1e-6, rEq)
  const v1 = iTotal * r1
  const v23 = iTotal * r23
  const i2 = v23 / Math.max(1e-6, r2)
  const i3 = v23 / Math.max(1e-6, r3)
  return { r23, rEq, iTotal, v1, v23, i2, i3 }
}

/** Real battery with internal resistance r: V_terminal = emf - I*r */
export function computeTerminalVoltage(emfV: number, internalR: number, loadR: number) {
  const totalR = Math.max(1e-6, internalR + loadR)
  const currentA = emfV / totalR
  const terminalV = emfV - currentA * internalR
  const loadPowerW = currentA * currentA * loadR
  const lostPowerW = currentA * currentA * internalR
  return { currentA, terminalV, loadPowerW, lostPowerW }
}

/**
 * Two-loop Kirchhoff solver for symmetric T-junction circuit:
 * Left branch: emf1 (+) up, resistor R1, current I1 up through left branch into top junction.
 * Middle branch: resistor R2, current I2 down from top junction to bottom.
 * Right branch: emf2 (+) up, resistor R3, current I3 up through right branch into top junction.
 * Equations:
 *   I1 + I3 = I2
 *   emf1 - I1*R1 - I2*R2 = 0
 *   emf2 - I3*R3 - I2*R2 = 0
 */
export function solveTwoLoopKirchhoff(
  emf1: number,
  emf2: number,
  r1: number,
  r2: number,
  r3: number
): { i1: number; i2: number; i3: number; vTop: number } {
  const g1 = 1 / Math.max(1e-6, r1)
  const g2 = 1 / Math.max(1e-6, r2)
  const g3 = 1 / Math.max(1e-6, r3)
  // Nodal analysis at top node (bottom node = 0 V):
  // (vTop - emf1)*g1 + vTop*g2 + (vTop - emf2)*g3 = 0
  const vTop = (emf1 * g1 + emf2 * g3) / (g1 + g2 + g3)
  const i1 = (emf1 - vTop) * g1
  const i3 = (emf2 - vTop) * g3
  const i2 = vTop * g2
  return { i1, i2, i3, vTop }
}

/** Equivalent capacitance in series and parallel */
export function computeCapacitorCombos(c1Uf: number, c2Uf: number) {
  const parallelUf = c1Uf + c2Uf
  const seriesUf = (c1Uf * c2Uf) / Math.max(1e-9, c1Uf + c2Uf)
  return { parallelUf, seriesUf }
}

/** RC circuit charging/discharging state at time t */
export function computeRcState(params: {
  mode: 'charge' | 'discharge'
  rOhm: number
  cF: number
  v0: number
  tS: number
}) {
  const tauS = Math.max(1e-9, params.rOhm * params.cF)
  const q0C = params.cF * params.v0
  const expFactor = Math.exp(-Math.max(0, params.tS) / tauS)
  const qC = params.mode === 'charge' ? q0C * (1 - expFactor) : q0C * expFactor
  const vCapV = params.mode === 'charge' ? params.v0 * (1 - expFactor) : params.v0 * expFactor
  const currentA = (params.v0 / Math.max(1e-6, params.rOhm)) * expFactor
  return { tauS, q0C, qC, vCapV, currentA }
}

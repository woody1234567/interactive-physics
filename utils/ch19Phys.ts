// Chapter 19: Electric Potential Energy and the Electric Potential — pure physics models

export const CH19_COULOMB_K = 8.9875517923e9 // N·m^2/C^2
export const CH19_EPSILON_0 = 8.8541878128e-12 // C^2/(N·m^2)
export const CH19_ELEMENTARY_CHARGE = 1.602176634e-19 // C
export const CH19_PROTON_MASS = 1.6726219e-27 // kg
export const CH19_ELECTRON_MASS = 9.1093837e-31 // kg

/** Work done by electric field W = q * (V_A - V_B) = -q * deltaV */
export function computePotentialWorkAndEnergy(qC: number, vA: number, vB: number) {
  const deltaV = vB - vA
  const deltaEpeJ = qC * deltaV
  const workByFieldJ = -deltaEpeJ
  const deltaEpeEv = deltaEpeJ / CH19_ELEMENTARY_CHARGE
  return { deltaV, deltaEpeJ, workByFieldJ, deltaEpeEv }
}

/** Final speed of particle accelerated from rest through deltaV magnitude (non-relativistic) */
export function computeAcceleratedSpeed(qC: number, massKg: number, vInitial: number, vFinal: number): number {
  const deltaKe = -qC * (vFinal - vInitial)
  if (deltaKe <= 0) return 0
  return Math.sqrt((2 * deltaKe) / massKg)
}

/** Scalar electric potential V = sum(k * q_i / r_i) */
export function computeNetPotential(
  px: number,
  py: number,
  charges: { x: number; y: number; qC: number }[]
): number {
  let total = 0
  for (const ch of charges) {
    const r = Math.max(0.05, Math.hypot(px - ch.x, py - ch.y))
    total += (CH19_COULOMB_K * ch.qC) / r
  }
  return total
}

/** Total electrostatic assembly potential energy U = sum_{i<j} k q_i q_j / r_ij */
export function computeSystemAssemblyEnergy(
  charges: { x: number; y: number; qC: number }[]
): number {
  let u = 0
  for (let i = 0; i < charges.length; i++) {
    for (let j = i + 1; j < charges.length; j++) {
      const r = Math.max(1e-6, Math.hypot(charges[i].x - charges[j].x, charges[i].y - charges[j].y))
      u += (CH19_COULOMB_K * charges[i].qC * charges[j].qC) / r
    }
  }
  return u
}

/** Average electric field magnitude from potential gradient E = |deltaV / deltaS| */
export function computeFieldFromGradient(deltaV: number, deltaS: number): number {
  return Math.abs(deltaV) / Math.max(1e-6, Math.abs(deltaS))
}

/** Parallel-plate capacitor state for battery-connected (constant V) or isolated (constant Q) */
export function computeCapacitorState(params: {
  areaM2: number
  separationM: number
  kappa: number
  mode: 'constantV' | 'constantQ'
  batteryV: number
  fixedChargeC: number
}) {
  const capacitanceF = (params.kappa * CH19_EPSILON_0 * params.areaM2) / Math.max(1e-6, params.separationM)
  const voltageV = params.mode === 'constantV' ? params.batteryV : params.fixedChargeC / capacitanceF
  const chargeC = params.mode === 'constantV' ? capacitanceF * params.batteryV : params.fixedChargeC
  const fieldVm = voltageV / Math.max(1e-6, params.separationM)
  const energyJ = 0.5 * capacitanceF * voltageV * voltageV
  const energyDensityJm3 = 0.5 * params.kappa * CH19_EPSILON_0 * fieldVm * fieldVm
  return { capacitanceF, voltageV, chargeC, fieldVm, energyJ, energyDensityJm3 }
}

/** Neuron action potential curve V(t) in mV for t in [0, 4.5] ms (illustrative educational waveform) */
export function sampleActionPotentialMv(tMs: number): number {
  if (tMs < 0.8) return -70
  if (tMs < 1.5) {
    // Rapid Na+ depolarization -70 -> +30 mV
    const u = (tMs - 0.8) / 0.7
    return -70 + 100 * Math.pow(Math.sin((u * Math.PI) / 2), 1.4)
  }
  if (tMs < 2.6) {
    // Repolarization +30 -> -80 mV (slight undershoot)
    const u = (tMs - 1.5) / 1.1
    return 30 - 110 * (0.5 - 0.5 * Math.cos(Math.PI * u))
  }
  if (tMs < 4.0) {
    // Recovery back to -70 mV
    const u = (tMs - 2.6) / 1.4
    return -80 + 10 * u
  }
  return -70
}

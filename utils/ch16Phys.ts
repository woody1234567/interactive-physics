// Chapter 16: Waves and Sound — pure physics models & SVG coordinate helpers

export const CH16_BOLTZMANN_K = 1.380649e-23 // J/K
export const ATOMIC_MASS_UNIT_KG = 1.6605390666e-27 // kg
export const THRESHOLD_OF_HEARING = 1.0e-12 // W/m^2
export const STANDARD_SOUND_SPEED_20C = 343 // m/s
export const CH16_SPEED_OF_LIGHT = 3.0e8 // m/s

export interface GasPreset {
  id: 'air' | 'helium' | 'co2' | 'oxygen'
  labelZh: string
  gamma: number
  molecularMassU: number
  descriptionZh: string
}

export const GAS_PRESETS: GasPreset[] = [
  {
    id: 'air',
    labelZh: '空氣（雙原子平均）',
    gamma: 7 / 5,
    molecularMassU: 28.9,
    descriptionZh: '氮氣與氧氣為主的混合氣體，20°C 時聲速約 343 m/s。'
  },
  {
    id: 'oxygen',
    labelZh: '氧氣 O₂',
    gamma: 7 / 5,
    molecularMassU: 32.0,
    descriptionZh: '分子較空氣略重，相同溫度下聲速略低（0°C 約 316 m/s）。'
  },
  {
    id: 'co2',
    labelZh: '二氧化碳 CO₂',
    gamma: 1.29,
    molecularMassU: 44.0,
    descriptionZh: '分子較重，0°C 時聲速約 259 m/s。'
  },
  {
    id: 'helium',
    labelZh: '氦氣 He',
    gamma: 5 / 3,
    molecularMassU: 4.0026,
    descriptionZh: '單原子且質量極輕，0°C 時聲速高達 965 m/s。'
  }
]

export interface MediumPreset {
  id: string
  labelZh: string
  category: 'gas' | 'liquid' | 'solid'
  speedMs: number
  noteZh: string
}

export const SOUND_MEDIUM_PRESETS: MediumPreset[] = [
  { id: 'air-0', labelZh: '空氣（0°C）', category: 'gas', speedMs: 331, noteZh: '低溫氣體碰撞較慢' },
  { id: 'air-20', labelZh: '空氣（20°C）', category: 'gas', speedMs: 343, noteZh: '室溫常用參考值' },
  { id: 'helium-0', labelZh: '氦氣（0°C）', category: 'gas', speedMs: 965, noteZh: '輕分子讓聲速大幅提升' },
  { id: 'water-20', labelZh: '淡水（20°C）', category: 'liquid', speedMs: 1482, noteZh: '液體壓縮性低，約空氣 4.3 倍' },
  { id: 'seawater-20', labelZh: '海水（20°C）', category: 'liquid', speedMs: 1522, noteZh: '聲納探測常用值' },
  { id: 'tissue', labelZh: '人體軟組織', category: 'liquid', speedMs: 1540, noteZh: '醫用超音波成像基準' },
  { id: 'copper', labelZh: '銅', category: 'solid', speedMs: 5010, noteZh: '固體原子鍵結強' },
  { id: 'steel', labelZh: '鋼', category: 'solid', speedMs: 5960, noteZh: '約空氣 17 倍快' }
]

/** Period and speed relations: f = 1/T, v = f * lambda */
export function computePeriodicWave(frequencyHz: number, wavelengthM: number) {
  const f = Math.max(0.01, frequencyHz)
  const lambda = Math.max(0.001, wavelengthM)
  return {
    frequencyHz: f,
    wavelengthM: lambda,
    periodS: 1 / f,
    speedMs: f * lambda,
    angularFreqRadS: 2 * Math.PI * f,
    waveNumberRadM: (2 * Math.PI) / lambda
  }
}

export function computeWavelength(speedMs: number, frequencyHz: number): number {
  if (frequencyHz <= 0) return 0
  return speedMs / frequencyHz
}

/** Speed of transverse wave on a stretched string: v = sqrt(F / mu) */
export function computeStringWaveSpeed(tensionN: number, linearDensityKgM: number): number {
  if (tensionN < 0 || linearDensityKgM <= 0) return 0
  return Math.sqrt(tensionN / linearDensityKgM)
}

/** Maximum transverse speed of a particle undergoing SHM: v_max = A * omega = 2*pi*f*A */
export function computeMaxParticleSpeed(amplitudeM: number, frequencyHz: number): number {
  return 2 * Math.PI * Math.max(0, frequencyHz) * Math.max(0, amplitudeM)
}

/**
 * Sinusoidal traveling wave displacement:
 * +x direction: y(x,t) = A sin(2*pi*f*t - 2*pi*x/lambda)
 * -x direction: y(x,t) = A sin(2*pi*f*t + 2*pi*x/lambda)
 */
export function computeWaveDisplacement(
  amplitudeM: number,
  frequencyHz: number,
  wavelengthM: number,
  xM: number,
  tS: number,
  direction: 'right' | 'left' = 'right'
): { yM: number; phaseRad: number } {
  const sign = direction === 'right' ? -1 : 1
  const phaseRad = 2 * Math.PI * frequencyHz * tS + sign * ((2 * Math.PI * xM) / wavelengthM)
  return {
    yM: amplitudeM * Math.sin(phaseRad),
    phaseRad
  }
}

/** Speed of sound in an ideal gas: v = sqrt(gamma * k * T / m) */
export function computeIdealGasSoundSpeed(
  tempC: number,
  gamma: number,
  molecularMassU: number
): number {
  const tempK = Math.max(1, tempC + 273.15)
  const massKg = Math.max(1e-30, molecularMassU * ATOMIC_MASS_UNIT_KG)
  return Math.sqrt((gamma * CH16_BOLTZMANN_K * tempK) / massKg)
}

/** Speed of sound in a liquid: v = sqrt(B_ad / rho) */
export function computeLiquidSoundSpeed(bulkModulusPa: number, densityKgM3: number): number {
  if (bulkModulusPa < 0 || densityKgM3 <= 0) return 0
  return Math.sqrt(bulkModulusPa / densityKgM3)
}

/** Speed of sound in a long slender solid bar: v = sqrt(Y / rho) */
export function computeSolidBarSoundSpeed(youngModulusPa: number, densityKgM3: number): number {
  if (youngModulusPa < 0 || densityKgM3 <= 0) return 0
  return Math.sqrt(youngModulusPa / densityKgM3)
}

/** Echo / sonar one-way distance: x = v * (t_roundTrip / 2) */
export function computeEchoDistance(speedMs: number, roundTripTimeS: number): number {
  return Math.max(0, speedMs) * Math.max(0, roundTripTimeS) * 0.5
}

/** Intensity from power and perpendicular area: I = P / A */
export function computeSoundIntensity(powerW: number, areaM2: number): number {
  if (areaM2 <= 0) return 0
  return Math.max(0, powerW) / areaM2
}

/** Spherically uniform radiation intensity: I = P / (4 * pi * r^2) */
export function computeSphericalIntensity(powerW: number, radiusM: number): number {
  const r = Math.max(1e-6, radiusM)
  return Math.max(0, powerW) / (4 * Math.PI * r * r)
}

/** Sound intensity level in decibels: beta = 10 * log10(I / I0) */
export function computeIntensityLevelDb(
  intensityWm2: number,
  referenceWm2: number = THRESHOLD_OF_HEARING
): number {
  if (intensityWm2 <= 0 || referenceWm2 <= 0) return -Infinity
  return 10 * Math.log10(intensityWm2 / referenceWm2)
}

/** Convert intensity level in dB back to intensity in W/m^2 */
export function intensityFromDb(
  betaDb: number,
  referenceWm2: number = THRESHOLD_OF_HEARING
): number {
  return referenceWm2 * Math.pow(10, betaDb / 10)
}

/** Ratio I2 / I1 corresponding to a decibel difference deltaBeta = beta2 - beta1 */
export function intensityRatioFromDbDiff(deltaBetaDb: number): number {
  return Math.pow(10, deltaBetaDb / 10)
}

/** Combined decibel level of N identical incoherent sources each producing singleDb */
export function combinedIdenticalSourcesDb(singleDb: number, count: number): number {
  const n = Math.max(1, count)
  return singleDb + 10 * Math.log10(n)
}

/**
 * General Doppler effect for sound in a stationary medium:
 * f_o = f_s * (1 +/- v_o/v) / (1 -/+ v_s/v)
 * observerTowardSource: +v_o in numerator if true, -v_o if false
 * sourceTowardObserver: -v_s in denominator if true, +v_s if false
 */
export function computeDopplerFrequency(
  sourceFreqHz: number,
  soundSpeedMs: number,
  sourceSpeedMs: number,
  observerSpeedMs: number,
  sourceTowardObserver: boolean,
  observerTowardSource: boolean
): {
  observedFreqHz: number
  observedWavelengthM: number
  sourceWavelengthM: number
  shiftHz: number
  isSonicBoom: boolean
} {
  const v = Math.max(1, soundSpeedMs)
  const vs = Math.max(0, sourceSpeedMs)
  const vo = Math.max(0, observerSpeedMs)
  const fs = Math.max(0.01, sourceFreqHz)
  const num = observerTowardSource ? 1 + vo / v : 1 - vo / v
  const den = sourceTowardObserver ? 1 - vs / v : 1 + vs / v
  const sourceWavelengthM = v / fs

  if (sourceTowardObserver && vs >= v) {
    return {
      observedFreqHz: Infinity,
      observedWavelengthM: 0,
      sourceWavelengthM,
      shiftHz: Infinity,
      isSonicBoom: true
    }
  }

  const observedFreqHz = Math.max(0, fs * (num / den))
  const observedWavelengthM = sourceTowardObserver
    ? (v - vs) / fs
    : (v + vs) / fs
  return {
    observedFreqHz,
    observedWavelengthM: Math.max(0, observedWavelengthM),
    sourceWavelengthM,
    shiftHz: observedFreqHz - fs,
    isSonicBoom: false
  }
}

/**
 * Approximate Fletcher–Munson equal-loudness contour dB levels at canonical frequencies
 * (used for educational SVG visualization of human ear sensitivity).
 */
export const FM_FREQUENCIES = [20, 50, 100, 200, 500, 1000, 2000, 3500, 5000, 10000, 15000]

export const FM_CONTOURS: { phon: number; labelZh: string; dbValues: number[] }[] = [
  {
    phon: 0,
    labelZh: '聽閾（0 phon）',
    dbValues: [74, 44, 27, 15, 4, 0, -2, -5, -1, 12, 24]
  },
  {
    phon: 40,
    labelZh: '輕聲（40 phon）',
    dbValues: [90, 66, 54, 46, 41, 40, 38, 34, 38, 48, 56]
  },
  {
    phon: 80,
    labelZh: '響亮（80 phon）',
    dbValues: [110, 93, 86, 82, 80, 80, 78, 74, 78, 86, 92]
  },
  {
    phon: 100,
    labelZh: '極響（100 phon）',
    dbValues: [122, 109, 104, 101, 100, 100, 98, 94, 97, 104, 109]
  }
]

/** Logarithmic x coordinate helper for frequency plots (20 Hz – 20 kHz) */
export function freqToLogX(freqHz: number, xMin: number, xMax: number, fMin = 20, fMax = 20000): number {
  const clamped = Math.min(fMax, Math.max(fMin, freqHz))
  const ratio = (Math.log10(clamped) - Math.log10(fMin)) / (Math.log10(fMax) - Math.log10(fMin))
  return xMin + ratio * (xMax - xMin)
}

/** Generate SVG polyline points for a sinusoidal curve y(x) = A sin(2*pi*f*t +/- 2*pi*x/lambda) */
export function buildWaveSvgPath(
  amplitudeM: number,
  frequencyHz: number,
  wavelengthM: number,
  tS: number,
  direction: 'right' | 'left',
  xDomainMaxM: number,
  svgWidth: number,
  svgCenterY: number,
  yScalePxPerM: number,
  samples = 120,
  xOffsetPx = 40
): string {
  const plotW = svgWidth - xOffsetPx - 20
  const pts: string[] = []
  for (let i = 0; i <= samples; i++) {
    const u = i / samples
    const xM = u * xDomainMaxM
    const { yM } = computeWaveDisplacement(amplitudeM, frequencyHz, wavelengthM, xM, tS, direction)
    const px = xOffsetPx + u * plotW
    const py = svgCenterY - yM * yScalePxPerM
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
}

/** Doppler medical blood-flow frequency shift estimate: delta_f ≈ 2 * f_0 * (v_blood / v_tissue) */
export function computeDopplerBloodFlowShift(
  transmitFreqHz: number,
  bloodSpeedMs: number,
  tissueSoundSpeedMs = 1540
): number {
  return (2 * transmitFreqHz * bloodSpeedMs) / tissueSoundSpeedMs
}

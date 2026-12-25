// Chapter 17: The Principle of Linear Superposition and Interference Phenomena
// Pure physics calculations & SVG coordinate helpers

export const DEFAULT_SOUND_SPEED = 343 // m/s at 20°C

/** Compute triangular pulse height centered at centerX with half-width halfW and peak height amp */
export function triangularPulse(x: number, centerX: number, halfW: number, amp: number): number {
  const dist = Math.abs(x - centerX)
  if (dist >= halfW) return 0
  return amp * (1 - dist / halfW)
}

/** Linear superposition of two traveling pulses */
export function superposePulses(
  x: number,
  t: number,
  speed: number,
  p1: { x0: number; halfW: number; amp: number; dir: 1 | -1 },
  p2: { x0: number; halfW: number; amp: number; dir: 1 | -1 }
): { y1: number; y2: number; yNet: number } {
  const y1 = triangularPulse(x, p1.x0 + p1.dir * speed * t, p1.halfW, p1.amp)
  const y2 = triangularPulse(x, p2.x0 + p2.dir * speed * t, p2.halfW, p2.amp)
  return { y1, y2, yNet: y1 + y2 }
}

/**
 * Two-source sound interference analysis at an observation point.
 */
export function computeTwoSourceInterference(
  d1M: number,
  d2M: number,
  frequencyHz: number,
  soundSpeedMs: number = DEFAULT_SOUND_SPEED,
  inPhase = true
): {
  wavelengthM: number
  pathDiffM: number
  wavelengthRatio: number
  kind: 'constructive' | 'destructive' | 'partial'
  relativeAmplitude: number // 0 to 2 (relative to single wave A)
} {
  const f = Math.max(1, frequencyHz)
  const wavelengthM = soundSpeedMs / f
  const pathDiffM = Math.abs(d1M - d2M)
  const wavelengthRatio = pathDiffM / wavelengthM

  // Phase difference in radians (add pi if sources are out of phase)
  const deltaPhi = 2 * Math.PI * wavelengthRatio + (inPhase ? 0 : Math.PI)
  const relativeAmplitude = 2 * Math.abs(Math.cos(deltaPhi / 2))

  let kind: 'constructive' | 'destructive' | 'partial' = 'partial'
  if (relativeAmplitude >= 1.85) kind = 'constructive'
  else if (relativeAmplitude <= 0.15) kind = 'destructive'

  return {
    wavelengthM,
    pathDiffM,
    wavelengthRatio,
    kind,
    relativeAmplitude
  }
}

/**
 * First-minimum diffraction angle:
 * Single slit: sin(theta) = lambda / D
 * Circular opening: sin(theta) = 1.22 * lambda / D
 */
export function computeDiffractionAngleDeg(
  wavelengthM: number,
  openingWidthM: number,
  shape: 'slit' | 'circular'
): {
  ratio: number
  sinTheta: number
  angleDeg: number | null // null means full 90+ wide dispersion
  dispersionLabel: string
} {
  const D = Math.max(0.01, openingWidthM)
  const factor = shape === 'circular' ? 1.22 : 1.0
  const ratio = wavelengthM / D
  const sinTheta = factor * ratio
  if (sinTheta >= 1) {
    return {
      ratio,
      sinTheta,
      angleDeg: null,
      dispersionLabel: '極寬擴散（幾乎涵蓋前方 180°）'
    }
  }
  const angleDeg = (Math.asin(sinTheta) * 180) / Math.PI
  let dispersionLabel = '中等擴散'
  if (angleDeg < 20) dispersionLabel = '窄束集中（高方向性）'
  else if (angleDeg > 50) dispersionLabel = '寬廣擴散（繞射明顯）'
  return { ratio, sinTheta, angleDeg, dispersionLabel }
}

/** Beat frequency between two sound frequencies: f_beat = |f1 - f2| */
export function computeBeatMetrics(f1Hz: number, f2Hz: number) {
  const beatFreqHz = Math.abs(f1Hz - f2Hz)
  const avgFreqHz = (f1Hz + f2Hz) / 2
  return {
    beatFreqHz,
    avgFreqHz,
    beatPeriodS: beatFreqHz > 0 ? 1 / beatFreqHz : Infinity
  }
}

/** Standing wave natural frequencies for string fixed at both ends or open-open tube */
export function computeHarmonicFrequency(
  n: number,
  speedMs: number,
  lengthM: number,
  boundary: 'both-fixed' | 'open-open' | 'open-closed'
): {
  frequencyHz: number
  wavelengthM: number
  isValid: boolean
} {
  const L = Math.max(0.05, lengthM)
  if (boundary === 'open-closed') {
    const isValid = n >= 1 && n % 2 === 1
    const wavelengthM = (4 * L) / n
    return { frequencyHz: (n * speedMs) / (4 * L), wavelengthM, isValid }
  }
  const isValid = n >= 1
  const wavelengthM = (2 * L) / n
  return { frequencyHz: (n * speedMs) / (2 * L), wavelengthM, isValid }
}

/** Guitar fret distance from bridge for k semitones above open string (12-TET): L_k = L_0 / 2^(k/12) */
export function computeFretDistanceFromBridge(openLengthM: number, semitone: number): number {
  return openLengthM / Math.pow(2, semitone / 12)
}

/** Complex waveform sample by summing harmonic amplitudes [a1, a2, a3, a4, a5] */
export function computeComplexWaveSample(tS: number, f1Hz: number, harmonicAmps: number[]): number {
  let sum = 0
  for (let i = 0; i < harmonicAmps.length; i++) {
    const n = i + 1
    sum += (harmonicAmps[i] ?? 0) * Math.sin(2 * Math.PI * n * f1Hz * tS)
  }
  return sum
}

/** Build normalized SVG polyline for standing wave envelope on [0, L] */
export function buildStandingWavePolyline(
  n: number,
  boundary: 'both-fixed' | 'open-open' | 'open-closed',
  phaseFactor: number, // cos(omega * t) in [-1, 1]
  xStart: number,
  xEnd: number,
  centerY: number,
  ampPx: number,
  samples = 100
): string {
  const pts: string[] = []
  for (let i = 0; i <= samples; i++) {
    const u = i / samples // 0 to 1
    let spatial = 0
    if (boundary === 'both-fixed') {
      spatial = Math.sin(n * Math.PI * u)
    } else if (boundary === 'open-open') {
      spatial = Math.cos(n * Math.PI * u)
    } else {
      // closed at u=0 (node), open at u=1 (antinode)
      spatial = Math.sin((n * Math.PI * u) / 2)
    }
    const px = xStart + u * (xEnd - xStart)
    const py = centerY - ampPx * spatial * phaseFactor
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
}

export interface UnitSystemRow {
  quantityZh: string
  quantityEn: string
  si: string
  cgs: string
  be: string
}

export const UNIT_SYSTEM_ROWS: UnitSystemRow[] = [
  {
    quantityZh: '長度',
    quantityEn: 'Length',
    si: '公尺 (m)',
    cgs: '公分 (cm)',
    be: '英尺 (ft)'
  },
  {
    quantityZh: '質量',
    quantityEn: 'Mass',
    si: '公斤 (kg)',
    cgs: '公克 (g)',
    be: '斯勒格 (sl)'
  },
  {
    quantityZh: '時間',
    quantityEn: 'Time',
    si: '秒 (s)',
    cgs: '秒 (s)',
    be: '秒 (s)'
  }
]

export interface MetricPrefix {
  nameZh: string
  nameEn: string
  symbol: string
  exponent: number
}

export const METRIC_PREFIXES: MetricPrefix[] = [
  { nameZh: '兆（太）', nameEn: 'tera', symbol: 'T', exponent: 12 },
  { nameZh: '吉（十億）', nameEn: 'giga', symbol: 'G', exponent: 9 },
  { nameZh: '百萬（兆）', nameEn: 'mega', symbol: 'M', exponent: 6 },
  { nameZh: '千', nameEn: 'kilo', symbol: 'k', exponent: 3 },
  { nameZh: '百', nameEn: 'hecto', symbol: 'h', exponent: 2 },
  { nameZh: '十', nameEn: 'deka', symbol: 'da', exponent: 1 },
  { nameZh: '基本單位', nameEn: 'base', symbol: '—', exponent: 0 },
  { nameZh: '分（十分之一）', nameEn: 'deci', symbol: 'd', exponent: -1 },
  { nameZh: '厘（百分之一）', nameEn: 'centi', symbol: 'c', exponent: -2 },
  { nameZh: '毫（千分之一）', nameEn: 'milli', symbol: 'm', exponent: -3 },
  { nameZh: '微（百萬分之一）', nameEn: 'micro', symbol: 'μ', exponent: -6 },
  { nameZh: '奈（十億分之一）', nameEn: 'nano', symbol: 'n', exponent: -9 },
  { nameZh: '皮（兆分之一）', nameEn: 'pico', symbol: 'p', exponent: -12 },
  { nameZh: '飛（千兆分之一）', nameEn: 'femto', symbol: 'f', exponent: -15 }
]

export interface ScaleExample {
  exponent: number
  labelZh: string
  detailZh: string
  category: 'macro' | 'human' | 'micro'
}

export const LENGTH_SCALE_EXAMPLES: ScaleExample[] = [
  { exponent: -15, labelZh: '質子直徑', detailZh: '約 1.7 fm，原子核內部的極微尺度', category: 'micro' },
  { exponent: -12, labelZh: 'X 射線波長', detailZh: '約 10 pm，可解析晶體原子排列', category: 'micro' },
  { exponent: -9, labelZh: 'DNA 雙股螺旋／晶片製程', detailZh: 'DNA 直徑約 2 nm；現代電晶體閘極為數 nm', category: 'micro' },
  { exponent: -6, labelZh: '紅血球直徑', detailZh: '約 7 μm，需透過光學顯微鏡觀察', category: 'micro' },
  { exponent: -3, labelZh: '細砂粒或信用卡厚度', detailZh: '約 0.8–1 mm，肉眼剛能清楚辨識', category: 'human' },
  { exponent: -2, labelZh: '手指寬度', detailZh: '約 1.5 cm，日常尺規常用刻度', category: 'human' },
  { exponent: 0, labelZh: '成人跨步／公尺標準尺', detailZh: '光在真空中 1/299,792,458 秒行進的距離', category: 'human' },
  { exponent: 3, labelZh: '世界最高瀑布落差／公里', detailZh: '安赫爾瀑布約 979 m（將近 1 km）', category: 'human' },
  { exponent: 6, labelZh: '台灣南北直線距離／地球半徑', detailZh: '地球半徑約 6.38 Mm（6,380 km）', category: 'macro' },
  { exponent: 9, labelZh: '太陽直徑', detailZh: '約 1.39 Gm（1.39 × 10⁹ m）', category: 'macro' },
  { exponent: 12, labelZh: '土星軌道半徑', detailZh: '約 1.4 Tm（1.4 × 10¹² m）', category: 'macro' }
]

export interface QuantityBreakdown {
  id: string
  nameZh: string
  nameEn: string
  kind: 'base' | 'derived'
  symbol: string
  unit: string
  formulaNote: string
}

export const QUANTITY_BREAKDOWNS: QuantityBreakdown[] = [
  { id: 'length', nameZh: '長度', nameEn: 'Length', kind: 'base', symbol: 'x, L', unit: 'm', formulaNote: 'SI 基本單位：以真空光速定義' },
  { id: 'mass', nameZh: '質量', nameEn: 'Mass', kind: 'base', symbol: 'm', unit: 'kg', formulaNote: 'SI 基本單位：衡量物體慣性的大小' },
  { id: 'time', nameZh: '時間', nameEn: 'Time', kind: 'base', symbol: 't', unit: 's', formulaNote: 'SI 基本單位：以銫-133 原子鐘振盪定義' },
  { id: 'speed', nameZh: '速率', nameEn: 'Speed', kind: 'derived', symbol: 'v', unit: 'm/s', formulaNote: '衍生單位：長度 ÷ 時間' },
  { id: 'accel', nameZh: '加速度', nameEn: 'Acceleration', kind: 'derived', symbol: 'a', unit: 'm/s²', formulaNote: '衍生單位：速度 ÷ 時間 = m ÷ s²' },
  { id: 'force', nameZh: '力', nameEn: 'Force', kind: 'derived', symbol: 'F', unit: 'N = kg·m/s²', formulaNote: '衍生單位：質量 × 加速度' },
  { id: 'energy', nameZh: '能量／功', nameEn: 'Energy / Work', kind: 'derived', symbol: 'E, W', unit: 'J = kg·m²/s²', formulaNote: '衍生單位：力 × 位移 = N·m' }
]

export function getNearestScaleExample(exponent: number): ScaleExample {
  let best = LENGTH_SCALE_EXAMPLES[0]!
  let bestDiff = Math.abs(exponent - best.exponent)
  for (const ex of LENGTH_SCALE_EXAMPLES) {
    const diff = Math.abs(exponent - ex.exponent)
    if (diff < bestDiff) {
      best = ex
      bestDiff = diff
    }
  }
  return best
}

export function getMetricPrefixForExponent(exponent: number): MetricPrefix {
  let best = METRIC_PREFIXES[0]!
  let bestDiff = Math.abs(exponent - best.exponent)
  for (const p of METRIC_PREFIXES) {
    const diff = Math.abs(exponent - p.exponent)
    if (diff < bestDiff) {
      best = p
      bestDiff = diff
    }
  }
  return best
}

export function toSuperscript(n: number): string {
  const map: Record<string, string> = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
    '-': '⁻'
  }
  return String(n)
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
}

export function formatPowerOfTen(exponent: number): string {
  return `10${toSuperscript(exponent)}`
}

// ---------------------------------------------------------------------------
// Unit Conversion (Factor-Label Method)
// ---------------------------------------------------------------------------

export interface ConversionFactor {
  id: string
  numValue: number
  numUnit: string
  numUnitToken: string
  numPower: number
  denValue: number
  denUnit: string
  denUnitToken: string
  denPower: number
  labelZh: string
}

export interface ConversionScenario {
  id: string
  titleZh: string
  subtitleZh: string
  defaultValue: number
  min: number
  max: number
  step: number
  inputUnitLabel: string
  inputNumTokens: Record<string, number>
  targetUnitLabel: string
  targetNumTokens: Record<string, number>
  factors: ConversionFactor[]
  precision: number
}

export const CONVERSION_SCENARIOS: ConversionScenario[] = [
  {
    id: 'waterfall',
    titleZh: '瀑布落差：公尺 → 英尺',
    subtitleZh: '單一換算因子：利用 3.281 ft = 1 m，消去公尺並留下英尺。',
    defaultValue: 979,
    min: 10,
    max: 1500,
    step: 1,
    inputUnitLabel: 'm',
    inputNumTokens: { m: 1 },
    targetUnitLabel: 'ft',
    targetNumTokens: { ft: 1 },
    factors: [
      {
        id: 'm-to-ft',
        numValue: 3.281,
        numUnit: 'ft',
        numUnitToken: 'ft',
        numPower: 1,
        denValue: 1,
        denUnit: 'm',
        denUnitToken: 'm',
        denPower: 1,
        labelZh: '長度因子'
      }
    ],
    precision: 0
  },
  {
    id: 'speed',
    titleZh: '公路限速：mi/h → m/s',
    subtitleZh: '多步驟連鎖換算：先將英里換成英尺、小時換成秒，再換為公尺。',
    defaultValue: 65,
    min: 5,
    max: 120,
    step: 1,
    inputUnitLabel: 'mi/h',
    inputNumTokens: { mi: 1, h: -1 },
    targetUnitLabel: 'm/s',
    targetNumTokens: { m: 1, s: -1 },
    factors: [
      {
        id: 'mi-to-ft',
        numValue: 5280,
        numUnit: 'ft',
        numUnitToken: 'ft',
        numPower: 1,
        denValue: 1,
        denUnit: 'mi',
        denUnitToken: 'mi',
        denPower: 1,
        labelZh: '英里→英尺'
      },
      {
        id: 'h-to-s',
        numValue: 1,
        numUnit: 'h',
        numUnitToken: 'h',
        numPower: 1,
        denValue: 3600,
        denUnit: 's',
        denUnitToken: 's',
        denPower: 1,
        labelZh: '小時→秒'
      },
      {
        id: 'ft-to-m',
        numValue: 1,
        numUnit: 'm',
        numUnitToken: 'm',
        numPower: 1,
        denValue: 3.281,
        denUnit: 'ft',
        denUnitToken: 'ft',
        denPower: 1,
        labelZh: '英尺→公尺'
      }
    ],
    precision: 1
  },
  {
    id: 'area',
    titleZh: '公寓面積：ft² → m²',
    subtitleZh: '面積單位含二次方，換算因子也必須平方，才能完全消去 ft²。',
    defaultValue: 1330,
    min: 100,
    max: 3000,
    step: 10,
    inputUnitLabel: 'ft²',
    inputNumTokens: { ft: 2 },
    targetUnitLabel: 'm²',
    targetNumTokens: { m: 2 },
    factors: [
      {
        id: 'ft-to-m-sq',
        numValue: 1,
        numUnit: 'm²',
        numUnitToken: 'm',
        numPower: 2,
        denValue: 3.281 ** 2,
        denUnit: 'ft²',
        denUnitToken: 'ft',
        denPower: 2,
        labelZh: '長度因子平方'
      }
    ],
    precision: 1
  },
  {
    id: 'viscosity',
    titleZh: '黏滯係數：kg/(s·m) → g/(s·cm)',
    subtitleZh: 'SI 轉 CGS 單位：同時處理分子質量與分母長度。',
    defaultValue: 0.00178,
    min: 0.0005,
    max: 0.01,
    step: 0.0001,
    inputUnitLabel: 'kg/(s·m)',
    inputNumTokens: { kg: 1, s: -1, m: -1 },
    targetUnitLabel: 'g/(s·cm)',
    targetNumTokens: { g: 1, s: -1, cm: -1 },
    factors: [
      {
        id: 'kg-to-g',
        numValue: 1000,
        numUnit: 'g',
        numUnitToken: 'g',
        numPower: 1,
        denValue: 1,
        denUnit: 'kg',
        denUnitToken: 'kg',
        denPower: 1,
        labelZh: '公斤→公克'
      },
      {
        id: 'm-to-cm',
        numValue: 1,
        numUnit: 'm',
        numUnitToken: 'm',
        numPower: 1,
        denValue: 100,
        denUnit: 'cm',
        denUnitToken: 'cm',
        denPower: 1,
        labelZh: '公尺→公分'
      }
    ],
    precision: 4
  }
]

export interface ConversionResult {
  value: number
  remainingTokens: Record<string, number>
  formattedUnit: string
  isValid: boolean
}

function addToken(map: Record<string, number>, token: string, delta: number) {
  const next = (map[token] ?? 0) + delta
  if (next === 0) {
    delete map[token]
  } else {
    map[token] = next
  }
}

export function formatUnitTokens(tokens: Record<string, number>): string {
  const pos: string[] = []
  const neg: string[] = []
  for (const [unit, power] of Object.entries(tokens)) {
    if (power > 0) {
      pos.push(power === 1 ? unit : `${unit}${toSuperscript(power)}`)
    } else if (power < 0) {
      const absP = Math.abs(power)
      neg.push(absP === 1 ? unit : `${unit}${toSuperscript(absP)}`)
    }
  }
  const numStr = pos.length > 0 ? pos.join('·') : '1'
  if (neg.length === 0) return numStr
  return neg.length === 1 ? `${numStr}/${neg[0]}` : `${numStr}/(${neg.join('·')})`
}

export function evaluateConversionScenario(
  inputValue: number,
  scenario: ConversionScenario,
  flippedIds: string[]
): ConversionResult {
  const tokens: Record<string, number> = { ...scenario.inputNumTokens }
  let value = inputValue
  const flippedSet = new Set(flippedIds)

  for (const f of scenario.factors) {
    const isFlipped = flippedSet.has(f.id)
    if (!isFlipped) {
      value *= f.numValue / f.denValue
      addToken(tokens, f.numUnitToken, f.numPower)
      addToken(tokens, f.denUnitToken, -f.denPower)
    } else {
      value *= f.denValue / f.numValue
      addToken(tokens, f.denUnitToken, f.denPower)
      addToken(tokens, f.numUnitToken, -f.numPower)
    }
  }

  const targetKeys = Object.keys(scenario.targetNumTokens)
  const actualKeys = Object.keys(tokens)
  const isValid =
    targetKeys.length === actualKeys.length &&
    targetKeys.every((k) => tokens[k] === scenario.targetNumTokens[k])

  return {
    value,
    remainingTokens: tokens,
    formattedUnit: formatUnitTokens(tokens),
    isValid
  }
}

export const BMI_IMPERIAL_FACTOR = 703.0

export function computeBmiMetric(massKg: number, heightM: number): number {
  if (heightM <= 0) return 0
  return massKg / (heightM * heightM)
}

export function computeBmiImperial(weightLb: number, heightIn: number): number {
  if (heightIn <= 0) return 0
  return (BMI_IMPERIAL_FACTOR * weightLb) / (heightIn * heightIn)
}

export function classifyBmi(bmi: number): { labelZh: string; color: 'info' | 'success' | 'warning' | 'error' } {
  if (bmi < 18.5) return { labelZh: '過輕', color: 'info' }
  if (bmi < 25.0) return { labelZh: '正常範圍', color: 'success' }
  if (bmi < 30.0) return { labelZh: '過重', color: 'warning' }
  return { labelZh: '肥胖', color: 'error' }
}

// ---------------------------------------------------------------------------
// Dimensional Analysis
// ---------------------------------------------------------------------------

export interface DimensionVector {
  M: number
  L: number
  T: number
}

export function addDims(a: DimensionVector, b: DimensionVector): DimensionVector {
  return { M: a.M + b.M, L: a.L + b.L, T: a.T + b.T }
}

export function scaleDims(a: DimensionVector, factor: number): DimensionVector {
  return { M: a.M * factor, L: a.L * factor, T: a.T * factor }
}

export function dimsEqual(a: DimensionVector, b: DimensionVector): boolean {
  return Math.abs(a.M - b.M) < 1e-9 && Math.abs(a.L - b.L) < 1e-9 && Math.abs(a.T - b.T) < 1e-9
}

export function formatDimension(d: DimensionVector): string {
  const parts: string[] = []
  if (Math.abs(d.M) > 1e-9) {
    parts.push(Math.abs(d.M - 1) < 1e-9 ? '[M]' : `[M]${toSuperscript(d.M)}`)
  }
  if (Math.abs(d.L) > 1e-9) {
    parts.push(Math.abs(d.L - 1) < 1e-9 ? '[L]' : `[L]${toSuperscript(d.L)}`)
  }
  if (Math.abs(d.T) > 1e-9) {
    parts.push(Math.abs(d.T - 1) < 1e-9 ? '[T]' : `[T]${toSuperscript(d.T)}`)
  }
  return parts.length === 0 ? '[1]（無因次）' : parts.join('·')
}

export const DIM_LENGTH: DimensionVector = { M: 0, L: 1, T: 0 }
export const DIM_TIME: DimensionVector = { M: 0, L: 0, T: 1 }
export const DIM_MASS: DimensionVector = { M: 1, L: 0, T: 0 }
export const DIM_SPEED: DimensionVector = { M: 0, L: 1, T: -1 }
export const DIM_ACCEL: DimensionVector = { M: 0, L: 1, T: -2 }
export const DIM_SPRING_K: DimensionVector = { M: 1, L: 0, T: -2 }
export const DIM_FLOW_RATE: DimensionVector = { M: 0, L: 3, T: -1 }
export const DIM_PRESSURE: DimensionVector = { M: 1, L: -1, T: -2 }
export const DIM_VISCOSITY: DimensionVector = { M: 1, L: -1, T: -1 }

export interface DimFormulaPreset {
  id: string
  expression: string
  labelZh: string
  lhsLabel: string
  lhs: DimensionVector
  rhsLabel: string
  rhs: DimensionVector
  noteZh: string
}

export const DIM_FORMULA_PRESETS: DimFormulaPreset[] = [
  {
    id: 'x-half-vt',
    expression: 'x = ½ v t',
    labelZh: '位移與平均速度',
    lhsLabel: 'x',
    lhs: DIM_LENGTH,
    rhsLabel: 'v · t',
    rhs: addDims(DIM_SPEED, DIM_TIME),
    noteZh: '純數值 ½ 無因次；右側 [L/T] × [T] = [L]，與左側完全一致！'
  },
  {
    id: 'x-half-vt2',
    expression: 'x = ½ v t²',
    labelZh: '錯誤範例（時間多乘一次）',
    lhsLabel: 'x',
    lhs: DIM_LENGTH,
    rhsLabel: 'v · t²',
    rhs: addDims(DIM_SPEED, scaleDims(DIM_TIME, 2)),
    noteZh: '右側多了一個 [T] 因次，變成 [L·T]，與長度 [L] 不相容，因此一定錯誤！'
  },
  {
    id: 'x-vt-at2',
    expression: 'x = v₀ t + ½ a t²',
    labelZh: '等加速位移公式（每一項）',
    lhsLabel: 'x',
    lhs: DIM_LENGTH,
    rhsLabel: 'a · t²',
    rhs: addDims(DIM_ACCEL, scaleDims(DIM_TIME, 2)),
    noteZh: '加減法的每一項都必須同因次：v₀t 為 [L]，at² 也為 [L/T²] × [T²] = [L]。'
  },
  {
    id: 'v-at3',
    expression: 'v = a t + ½ a t³',
    labelZh: '錯誤範例（第二項因次不合）',
    lhsLabel: 'v',
    lhs: DIM_SPEED,
    rhsLabel: 'a · t³',
    rhs: addDims(DIM_ACCEL, scaleDims(DIM_TIME, 3)),
    noteZh: '雖然第一項 at 正確，但第二項 at³ 的因次是 [L·T]，無法與速度 [L/T] 相加！'
  },
  {
    id: 't-sqrt-2xa',
    expression: 't = √(2x / a)',
    labelZh: '由靜止加速所需時間',
    lhsLabel: 't',
    lhs: DIM_TIME,
    rhsLabel: '(x / a)¹/²',
    rhs: scaleDims(addDims(DIM_LENGTH, scaleDims(DIM_ACCEL, -1)), 0.5),
    noteZh: 'x/a 因次為 [T²]，開根號後恰為 [T]，通過因次檢驗。'
  },
  {
    id: 'T-spring',
    expression: 'T = 2π √(m / k)',
    labelZh: '彈簧簡諧振盪週期',
    lhsLabel: 'T',
    lhs: DIM_TIME,
    rhsLabel: '(m / k)¹/²',
    rhs: scaleDims(addDims(DIM_MASS, scaleDims(DIM_SPRING_K, -1)), 0.5),
    noteZh: '彈性常數 k 的因次是 [M/T²]；m/k 消去質量後得到 [T²]，開根號即為 [T]。'
  }
]

export function evaluatePoiseuilleDimension(radiusExponent: number): {
  lhs: DimensionVector
  rhs: DimensionVector
  isValid: boolean
} {
  // Q = (pi * R^n * dP) / (8 * eta * L)
  const rhs = addDims(
    addDims(scaleDims(DIM_LENGTH, radiusExponent), DIM_PRESSURE),
    addDims(scaleDims(DIM_VISCOSITY, -1), scaleDims(DIM_LENGTH, -1))
  )
  return {
    lhs: DIM_FLOW_RATE,
    rhs,
    isValid: dimsEqual(DIM_FLOW_RATE, rhs)
  }
}

export function balanceTiltDeg(lhs: DimensionVector, rhs: DimensionVector): number {
  const diff = (lhs.M - rhs.M) * 4 + (lhs.L - rhs.L) * 4 + (lhs.T - rhs.T) * 5
  return Math.max(-14, Math.min(14, diff))
}

// ---------------------------------------------------------------------------
// Trigonometry & Pythagorean Theorem
// ---------------------------------------------------------------------------

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180
}

export function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI
}

export interface RightTriangleMetrics {
  angleDeg: number
  complementDeg: number
  opposite: number
  adjacent: number
  hypotenuse: number
  sinVal: number
  cosVal: number
  tanVal: number
  hSquared: number
  sumLegSquares: number
}

export function solveRightTriangleFromAngleAndAdjacent(
  angleDeg: number,
  adjacent: number
): RightTriangleMetrics {
  const clampedAngle = Math.max(1, Math.min(89, angleDeg))
  const rad = degToRad(clampedAngle)
  const opposite = adjacent * Math.tan(rad)
  const hypotenuse = Math.hypot(adjacent, opposite)
  return {
    angleDeg: clampedAngle,
    complementDeg: 90 - clampedAngle,
    opposite,
    adjacent,
    hypotenuse,
    sinVal: opposite / hypotenuse,
    cosVal: adjacent / hypotenuse,
    tanVal: opposite / adjacent,
    hSquared: hypotenuse * hypotenuse,
    sumLegSquares: opposite * opposite + adjacent * adjacent
  }
}

export function solveRightTriangleFromSides(
  opposite: number,
  adjacent: number
): RightTriangleMetrics {
  const safeAdj = Math.max(1e-6, adjacent)
  const safeOpp = Math.max(0, opposite)
  const hypotenuse = Math.hypot(safeAdj, safeOpp)
  const angleDeg = radToDeg(Math.atan2(safeOpp, safeAdj))
  return {
    angleDeg,
    complementDeg: 90 - angleDeg,
    opposite: safeOpp,
    adjacent: safeAdj,
    hypotenuse,
    sinVal: safeOpp / hypotenuse,
    cosVal: safeAdj / hypotenuse,
    tanVal: safeOpp / safeAdj,
    hSquared: hypotenuse * hypotenuse,
    sumLegSquares: safeOpp * safeOpp + safeAdj * safeAdj
  }
}

export function computeHorizonDistance(
  eyeHeightM: number,
  earthRadiusM = 6.38e6
): number {
  const h = Math.max(0, eyeHeightM)
  return Math.sqrt(2 * earthRadiusM * h + h * h)
}

export function computeGradeAngleDeg(gradePercent: number): number {
  return radToDeg(Math.atan(gradePercent / 100))
}

// ---------------------------------------------------------------------------
// 2D Vectors, Rotation & Component Addition
// ---------------------------------------------------------------------------

export interface Vector2D {
  x: number
  y: number
}

export function vectorFromPolar(magnitude: number, angleDeg: number): Vector2D {
  const rad = degToRad(angleDeg)
  return {
    x: magnitude * Math.cos(rad),
    y: magnitude * Math.sin(rad)
  }
}

export function vectorMagnitude(v: Vector2D): number {
  return Math.hypot(v.x, v.y)
}

export function vectorAngleDeg(v: Vector2D): number {
  if (vectorMagnitude(v) < 1e-9) return 0
  let deg = radToDeg(Math.atan2(v.y, v.x))
  if (deg < 0) deg += 360
  return deg
}

export function vectorAngleSignedDeg(v: Vector2D): number {
  if (vectorMagnitude(v) < 1e-9) return 0
  return radToDeg(Math.atan2(v.y, v.x))
}

export function negateVector(v: Vector2D): Vector2D {
  return { x: -v.x, y: -v.y }
}

export function addVectors(a: Vector2D, b: Vector2D): Vector2D {
  return { x: a.x + b.x, y: a.y + b.y }
}

export function subtractVectors(a: Vector2D, b: Vector2D): Vector2D {
  return { x: a.x - b.x, y: a.y - b.y }
}

export function sumVectors(vectors: Vector2D[]): Vector2D {
  return vectors.reduce((acc, v) => ({ x: acc.x + v.x, y: acc.y + v.y }), { x: 0, y: 0 })
}

export function triangleInequalityBounds(magA: number, magB: number): { min: number; max: number } {
  return {
    min: Math.abs(magA - magB),
    max: magA + magB
  }
}

/**
 * Returns the scalar components (x', y') of vector `v` in a coordinate system
 * rotated counterclockwise by `axisRotationDeg` relative to the original (x, y) axes.
 */
export function rotateVectorToAxes(v: Vector2D, axisRotationDeg: number): Vector2D {
  const rad = degToRad(axisRotationDeg)
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  return {
    x: v.x * cos + v.y * sin,
    y: -v.x * sin + v.y * cos
  }
}

export function formatCompassDirection(angleDeg: number): string {
  const norm = ((angleDeg % 360) + 360) % 360
  const eps = 0.05
  if (Math.abs(norm) < eps || Math.abs(norm - 360) < eps) return '正東 (+x)'
  if (Math.abs(norm - 90) < eps) return '正北 (+y)'
  if (Math.abs(norm - 180) < eps) return '正西 (−x)'
  if (Math.abs(norm - 270) < eps) return '正南 (−y)'
  if (norm < 90) return `東偏北 ${norm.toFixed(1)}°`
  if (norm < 180) return `西偏北 ${(180 - norm).toFixed(1)}°`
  if (norm < 270) return `西偏南 ${(norm - 180).toFixed(1)}°`
  return `東偏南 ${(360 - norm).toFixed(1)}°`
}

export function getQuadrantLabel(v: Vector2D): string {
  const eps = 1e-6
  if (Math.abs(v.x) < eps && Math.abs(v.y) < eps) return '零向量（原點）'
  if (Math.abs(v.y) < eps) return v.x > 0 ? '+x 軸上' : '−x 軸上'
  if (Math.abs(v.x) < eps) return v.y > 0 ? '+y 軸上' : '−y 軸上'
  if (v.x > 0 && v.y > 0) return '第一象限 (+, +)'
  if (v.x < 0 && v.y > 0) return '第二象限 (−, +)'
  if (v.x < 0 && v.y < 0) return '第三象限 (−, −)'
  return '第四象限 (+, −)'
}

export function computeVectorSvgScale(
  points: Vector2D[],
  maxHalfExtentPx: number,
  minScaleDomain = 10
): number {
  let maxCoord = minScaleDomain
  for (const p of points) {
    maxCoord = Math.max(maxCoord, Math.abs(p.x), Math.abs(p.y))
  }
  return maxHalfExtentPx / (maxCoord * 1.15)
}

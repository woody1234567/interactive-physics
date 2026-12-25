<script setup lang="ts">
import { computeCurveTangent, formatSigned } from '~/utils/ch02Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'curve' | 'trip'>('curve')

// Curve mode: x(t) = v0*t + 0.5*a*t^2
const v0 = ref(0)
const accel = ref(0.26)
const tangentT = ref(20)

const tan = computed(() => computeCurveTangent(v0.value, accel.value, tangentT.value))

const curvePoints = computed(() => {
  const pts: { t: number; x: number; v: number }[] = []
  for (let i = 0; i <= 40; i++) {
    const t = (25 * i) / 40
    pts.push({ t, ...computeCurveTangent(v0.value, accel.value, t) })
  }
  return pts
})

const xRange = computed(() => {
  const vals = curvePoints.value.map((p) => p.x)
  const minV = Math.min(0, ...vals)
  const maxV = Math.max(20, ...vals)
  return { minV, maxV: maxV === minV ? minV + 20 : maxV }
})
const vRange = computed(() => {
  const vals = curvePoints.value.map((p) => p.v)
  const minV = Math.min(-2, ...vals)
  const maxV = Math.max(6, ...vals)
  return { minV, maxV: maxV === minV ? minV + 8 : maxV }
})

function tx(t: number): number {
  return 44 + (t / 25) * 336
}
function xy(x: number): number {
  return 162 - ((x - xRange.value.minV) / (xRange.value.maxV - xRange.value.minV)) * 125
}
function vy(v: number): number {
  return 162 - ((v - vRange.value.minV) / (vRange.value.maxV - vRange.value.minV)) * 125
}

const xtPath = computed(() =>
  curvePoints.value.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.t).toFixed(1)} ${xy(p.x).toFixed(1)}`).join(' ')
)
const vtPath = computed(() =>
  curvePoints.value.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.t).toFixed(1)} ${vy(p.v).toFixed(1)}`).join(' ')
)

const tangentLine = computed(() => {
  const t1 = Math.max(0, tangentT.value - 5)
  const t2 = Math.min(25, tangentT.value + 5)
  return {
    x1: tx(t1),
    y1: xy(tan.value.x + tan.value.v * (t1 - tangentT.value)),
    x2: tx(t2),
    y2: xy(tan.value.x + tan.value.v * (t2 - tangentT.value))
  }
})

// Trip mode (piecewise 3 segments)
const vSeg1 = ref(2)
const vSeg3 = ref(-1)
const tripPts = computed(() => {
  const x1 = vSeg1.value * 600
  const x2 = x1
  const x3 = x2 + vSeg3.value * 800
  return [
    { t: 0, x: 0 },
    { t: 600, x: x1 },
    { t: 1000, x: x2 },
    { t: 1800, x: x3 }
  ]
})
const tripYBounds = computed(() => {
  const xs = tripPts.value.map((p) => p.x)
  return { minX: Math.min(-200, ...xs), maxX: Math.max(1400, ...xs) }
})
function trx(t: number): number {
  return 44 + (t / 1800) * 336
}
function tryY(x: number): number {
  const { minX, maxX } = tripYBounds.value
  return 162 - ((x - minX) / (maxX - minX)) * 125
}
const tripPath = computed(() =>
  tripPts.value.map((p, i) => `${i === 0 ? 'M' : 'L'} ${trx(p.t).toFixed(1)} ${tryY(p.x).toFixed(1)}`).join(' ')
)

function resetDefaults() {
  v0.value = 0
  accel.value = 0.26
  tangentT.value = 20
  vSeg1.value = 2
  vSeg3.value = -1
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          x–t 與 v–t 圖形斜率與切線解析
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          拖動時間滑桿觀察 x–t 曲線的切線斜率如何同步對應 v–t 圖的高度！
        </p>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto shrink-0"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 看懂一張線圖，就像看懂整段運動影片
      </div>
      騎單車去郊遊、途中停下來喝水休息再折返，把位置對時間畫成線圖（x–t 圖），你不需要文字就能讀懂整趟行程：<strong>斜率就是速度</strong>（水平＝靜止、向下斜＝返程）。同理，把速度對時間畫成線圖（v–t 圖），<strong>斜率就是加速度</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="sm" :color="mode === 'curve' ? 'primary' : 'neutral'" :variant="mode === 'curve' ? 'solid' : 'soft'" @click="mode = 'curve'; emit('complete')">
        拋物線 x–t 與直線 v–t（切線斜率）
      </UButton>
      <UButton size="sm" :color="mode === 'trip' ? 'primary' : 'neutral'" :variant="mode === 'trip' ? 'solid' : 'soft'" @click="mode = 'trip'; emit('complete')">
        單車三段行程折線圖
      </UButton>
    </div>

    <div v-if="mode === 'curve'" class="space-y-4">
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <!-- x-t Graph -->
        <div class="min-w-0 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 410 192" class="h-auto w-full max-w-full select-none" role="img" aria-label="位置時間曲線與切線斜率圖">
            <text x="205" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">x–t 圖（切線斜率 ＝ 瞬時速度 v）</text>
            <line x1="44" y1="28" x2="44" y2="165" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="44" :y1="xy(0)" x2="386" :y2="xy(0)" stroke="var(--phys-svg-axis)" stroke-width="1.2" />
            <path :d="xtPath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="2.8" />
            <!-- Tangent line -->
            <line :x1="tangentLine.x1" :y1="tangentLine.y1" :x2="tangentLine.x2" :y2="tangentLine.y2" stroke="var(--phys-svg-amber-text)" stroke-width="2.4" stroke-dasharray="5 3" />
            <circle :cx="tx(tangentT)" :cy="xy(tan.x)" r="5" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />
            <text x="205" y="184" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              t = {{ tangentT.toFixed(1) }} s ｜ x = {{ formatSigned(tan.x, 1) }} m ｜ 切線斜率 = {{ formatSigned(tan.v, 2) }} m/s
            </text>
          </svg>
        </div>

        <!-- v-t Graph -->
        <div class="min-w-0 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 410 192" class="h-auto w-full max-w-full select-none" role="img" aria-label="速度時間圖與斜率加速度圖">
            <text x="205" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">v–t 圖（直線斜率 ＝ 加速度 a）</text>
            <line x1="44" y1="28" x2="44" y2="165" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="44" :y1="vy(0)" x2="386" :y2="vy(0)" stroke="var(--phys-svg-axis)" stroke-width="1.2" />
            <path :d="vtPath" fill="none" stroke="var(--phys-svg-emerald-text)" stroke-width="2.8" />
            <circle :cx="tx(tangentT)" :cy="vy(tan.v)" r="5" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />
            <text x="205" y="184" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              t = {{ tangentT.toFixed(1) }} s ｜ v = {{ formatSigned(tan.v, 2) }} m/s ｜ 直線斜率 a = {{ formatSigned(accel, 2) }} m/s²
            </text>
          </svg>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">觀察時刻 t</span><span class="font-mono">{{ tangentT.toFixed(1) }} s</span></div>
          <USlider v-model="tangentT" :min="0" :max="25" :step="0.5" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">初速度 v₀</span><span class="font-mono">{{ formatSigned(v0, 1) }} m/s</span></div>
          <USlider v-model="v0" :min="-3" :max="6" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs"><span class="font-semibold text-emerald-700 dark:text-emerald-300">加速度 a</span><span class="font-mono">{{ formatSigned(accel, 2) }} m/s²</span></div>
          <USlider v-model="accel" :min="-0.4" :max="0.6" :step="0.02" color="success" @update:model-value="emit('complete')" />
        </label>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 410 192" class="h-auto w-full max-w-full select-none" role="img" aria-label="單車三段行程折線圖">
          <text x="205" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">三段行程 x–t 折線圖（去程 → 停留 → 返程）</text>
          <line x1="44" y1="28" x2="44" y2="165" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="44" :y1="tryY(0)" x2="386" :y2="tryY(0)" stroke="var(--phys-svg-axis)" stroke-width="1.2" />
          <path :d="tripPath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />
          <circle v-for="(pt, idx) in tripPts" :key="idx" :cx="trx(pt.t)" :cy="tryY(pt.x)" r="4.5" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.5" />
          <text x="100" y="184" text-anchor="middle" font-size="10" fill="var(--phys-svg-emerald-text)">① {{ formatSigned(vSeg1, 1) }} m/s</text>
          <text x="210" y="184" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">② 0.0 m/s（休息）</text>
          <text x="320" y="184" text-anchor="middle" font-size="10" fill="var(--phys-svg-rose-text)">③ {{ formatSigned(vSeg3, 1) }} m/s</text>
        </svg>
      </div>
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-emerald-700 dark:text-emerald-300">去程速度（0–600 s）</span><span class="font-mono">{{ formatSigned(vSeg1, 1) }} m/s</span></div>
          <USlider v-model="vSeg1" :min="0.5" :max="4" :step="0.5" color="success" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-rose-700 dark:text-rose-300">返程速度（1000–1800 s）</span><span class="font-mono">{{ formatSigned(vSeg3, 1) }} m/s</span></div>
          <USlider v-model="vSeg3" :min="-3" :max="1" :step="0.5" color="error" @update:model-value="emit('complete')" />
        </label>
        <UAlert
          color="primary"
          variant="subtle"
          icon="i-lucide-activity"
          title="斜率判讀總結"
          :description="`第 1 段向上斜（+${vSeg1.toFixed(1)} m/s），第 2 段水平（靜止），第 3 段斜率為 ${formatSigned(vSeg3, 1)} m/s。最終位置 x = ${formatSigned(tripPts[3]!.x, 0)} m。`"
        />
      </div>
    </div>
  </section>
</template>

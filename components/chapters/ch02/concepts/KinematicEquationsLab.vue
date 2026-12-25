<script setup lang="ts">
import { formatSigned, kinematicStateAtTime } from '~/utils/ch02Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const v0 = ref(6)
const accel = ref(2)
const duration = ref(8)
const missingVar = ref<'x' | 'v' | 'a' | 't'>('x')

const result = computed(() => kinematicStateAtTime(v0.value, accel.value, duration.value))
const xUniform = computed(() => v0.value * duration.value)
const xAccelPart = computed(() => 0.5 * accel.value * duration.value * duration.value)

const equations = [
  { id: 'v', missing: 'x', formula: 'v = v₀ + a·t', hint: '不含位移 x' },
  { id: 'x-avg', missing: 'a', formula: 'x = ½(v₀ + v)·t', hint: '不含加速度 a' },
  { id: 'x', missing: 'v', formula: 'x = v₀·t + ½a·t²', hint: '不含末速度 v' },
  { id: 'v2', missing: 't', formula: 'v² = v₀² + 2a·x', hint: '不含時間 t' }
]

const samples = computed(() => {
  const pts: { t: number; x: number; v: number }[] = []
  const steps = 40
  for (let i = 0; i <= steps; i++) {
    const t = (duration.value * i) / steps
    const s = kinematicStateAtTime(v0.value, accel.value, t)
    pts.push({ t, ...s })
  }
  return pts
})

const svgBounds = computed(() => {
  const xs = samples.value.map((p) => p.x)
  const minX = Math.min(0, ...xs)
  const maxX = Math.max(10, ...xs)
  return { minX, maxX: maxX === minX ? minX + 10 : maxX }
})

function px(t: number): number {
  return 44 + (t / Math.max(1, duration.value)) * 340
}
function py(x: number): number {
  const { minX, maxX } = svgBounds.value
  return 165 - ((x - minX) / (maxX - minX)) * 130
}

const curvePath = computed(() =>
  samples.value.map((p, i) => `${i === 0 ? 'M' : 'L'} ${px(p.t).toFixed(1)} ${py(p.x).toFixed(1)}`).join(' ')
)
const uniformPath = computed(() =>
  `M ${px(0).toFixed(1)} ${py(0).toFixed(1)} L ${px(duration.value).toFixed(1)} ${py(xUniform.value).toFixed(1)}`
)

function resetDefaults() {
  v0.value = 6
  accel.value = 2
  duration.value = 8
  missingVar.value = 'x'
}

const missingOptions = [
  { id: 'x', label: '想求位移 x' },
  { id: 'v', label: '想求末速 v' },
  { id: 'a', label: '缺加速度 a' },
  { id: 't', label: '沒有時間 t' }
] as const
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          等加速運動四大公式與位移拆解
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整初速 v₀、加速度 a 與時間 t，視覺化拆解 x = v₀t（等速部分）＋ ½at²（加速增量）。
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 快艇衝刺 8 秒後能跑多遠？
      </div>
      假設一艘快艇原本就以 +6.0 m/s 前進，接著啟動 +2.0 m/s² 的穩定加速。如果沒有加速，8 秒內只會前進 v₀t = 48 m；因為持續加速，還額外多推進了 ½at² = 64 m，總共達到 +112 m！只要從五個變數裡找出「缺哪一個」，就能秒選對應的等加速公式。
    </div>

    <!-- Formula Selector Helper -->
    <div class="space-y-2.5">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="opt in missingOptions"
          :key="opt.id"
          size="xs"
          :color="missingVar === opt.id ? 'primary' : 'neutral'"
          :variant="missingVar === opt.id ? 'solid' : 'soft'"
          @click="missingVar = opt.id; emit('complete')"
        >
          {{ opt.label }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="eq in equations"
          :key="eq.id"
          class="rounded-xl border p-3 transition-colors"
          :class="
            (missingVar === 'x' && eq.id === 'x') ||
              (missingVar === 'v' && eq.id === 'v') ||
              (missingVar === 'a' && eq.id === 'x-avg') ||
              (missingVar === 't' && eq.id === 'v2')
              ? 'border-indigo-400 bg-indigo-50/80 dark:border-indigo-500 dark:bg-indigo-950/40'
              : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/30'
          "
        >
          <div class="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">{{ eq.formula }}</div>
          <div class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{{ eq.hint }}</div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <!-- Curve SVG -->
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="等加速運動位移曲線拆解圖">
          <!-- Axes -->
          <line x1="44" y1="25" x2="44" y2="175" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="44" :y1="py(0)" x2="395" :y2="py(0)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <text x="398" :y="py(0) + 4" font-size="11" fill="var(--phys-svg-muted)">t (s)</text>
          <text x="48" y="22" font-size="11" fill="var(--phys-svg-muted)">x (m)</text>

          <!-- Dashed uniform motion v0*t -->
          <path :d="uniformPath" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="2" stroke-dasharray="5 4" />
          <!-- Actual parabolic x(t) -->
          <path :d="curvePath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />

          <!-- End markers -->
          <line
            :x1="px(duration)"
            :y1="py(xUniform)"
            :x2="px(duration)"
            :y2="py(result.x)"
            stroke="var(--phys-svg-emerald-text)"
            stroke-width="2.5"
            stroke-dasharray="3 2"
          />
          <circle :cx="px(duration)" :cy="py(result.x)" r="5" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <circle :cx="px(duration)" :cy="py(xUniform)" r="4" fill="var(--phys-svg-amber-text)" />

          <!-- Legend -->
          <line x1="56" y1="194" x2="78" y2="194" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />
          <text x="84" y="198" font-size="10" fill="var(--phys-svg-text)">實際位移 x = v₀t + ½at²</text>
          <line x1="215" y1="194" x2="237" y2="194" stroke="var(--phys-svg-amber-text)" stroke-width="2" stroke-dasharray="4 3" />
          <text x="243" y="198" font-size="10" fill="var(--phys-svg-text)">等速項 v₀t</text>
          <line x1="312" y1="194" x2="334" y2="194" stroke="var(--phys-svg-emerald-text)" stroke-width="2.5" stroke-dasharray="3 2" />
          <text x="340" y="198" font-size="10" fill="var(--phys-svg-text)">½at² 差額</text>
        </svg>
      </div>

      <!-- Sliders & Readouts -->
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">初速度 v₀</span>
            <span class="font-mono">{{ formatSigned(v0, 1) }} m/s</span>
          </div>
          <USlider v-model="v0" :min="-10" :max="20" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-emerald-700 dark:text-emerald-300">等加速度 a</span>
            <span class="font-mono">{{ formatSigned(accel, 1) }} m/s²</span>
          </div>
          <USlider v-model="accel" :min="-4" :max="6" :step="0.5" color="success" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">經過時間 t</span>
            <span class="font-mono">{{ duration.toFixed(1) }} s</span>
          </div>
          <USlider v-model="duration" :min="1" :max="12" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">總位移 x</div>
            <div class="mt-1 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ formatSigned(result.x, 1) }} m</div>
          </div>
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
            <div class="text-xs text-slate-600 dark:text-slate-400">末速度 v</div>
            <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-slate-100">{{ formatSigned(result.v, 1) }} m/s</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">等速貢獻 v₀t</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ formatSigned(xUniform, 1) }} m</div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">加速貢獻 ½at²</div>
            <div class="mt-1 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ formatSigned(xAccelPart, 1) }} m</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

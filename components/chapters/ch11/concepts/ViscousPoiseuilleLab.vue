<script setup lang="ts">
import {
  COMMON_VISCOSITIES,
  buildParabolicProfilePoints,
  calcPoiseuilleFlowRate,
  calcPoiseuillePressureDrop,
  calcReynoldsNumber,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const fluidId = ref('injection')
const radiusMm = ref(0.4)
const lengthCm = ref(2.5)
const deltaPKpa = ref(1.2)

const fluid = computed(
  () => COMMON_VISCOSITIES.find((f) => f.id === fluidId.value) ?? COMMON_VISCOSITIES[2]
)

const flowRateM3s = computed(() =>
  calcPoiseuilleFlowRate(radiusMm.value / 1000, deltaPKpa.value * 1000, fluid.value.viscosity, lengthCm.value / 100)
)
const flowRateMlS = computed(() => flowRateM3s.value * 1e6)
const meanSpeed = computed(() => {
  const area = Math.PI * Math.pow(radiusMm.value / 1000, 2)
  return area > 0 ? flowRateM3s.value / area : 0
})
const reynolds = computed(() =>
  calcReynoldsNumber(meanSpeed.value, fluid.value.density, radiusMm.value / 1000, fluid.value.viscosity)
)
const dpIfHalfRadius = computed(() =>
  calcPoiseuillePressureDrop(flowRateM3s.value, (radiusMm.value / 2) / 1000, fluid.value.viscosity, lengthCm.value / 100)
)

const profilePts = computed(() => buildParabolicProfilePoints(20))
const profilePath = computed(() => {
  const xBase = 110
  const maxLen = Math.min(220, 48 + Math.log10(flowRateMlS.value * 10 + 1.1) * 90)
  const pipeH = 26 + Math.min(46, radiusMm.value * 24)
  return profilePts.value
    .map((p, i) => {
      const y = 118 + p.rNorm * pipeH
      const x = xBase + p.vNorm * maxLen
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
})

const pipeH = computed(() => 26 + Math.min(46, radiusMm.value * 24))

function resetDefaults() {
  fluidId.value = 'injection'
  radiusMm.value = 0.4
  lengthCm.value = 2.5
  deltaPKpa.value = 1.2
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          黏性層流與帕肅葉定律（Q ∝ R⁴）實驗室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較理想平坦流速剖面與黏性拋物線剖面，體驗血管半徑微小縮窄引發的 16 倍壓降震撼。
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
        背景故事 · 為什麼半徑只縮一半，心臟卻要花 16 倍的力氣？
      </div>
      真實流體具有內部摩擦（黏滯係數 η），緊貼管壁的流體層會停在原地（無滑移），管心流體跑得最快，形成優雅的拋物線速度分布。帕肅葉定律告訴我們：<strong>Q = πR⁴ΔP / (8ηL)</strong>——流量竟然與半徑的<strong>四次方</strong>成正比！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in COMMON_VISCOSITIES.filter((f) => ['water', 'injection', 'blood', 'oil', 'glycerin'].includes(f.id))"
        :key="item.id"
        size="xs"
        :color="fluidId === item.id ? 'primary' : 'neutral'"
        :variant="fluidId === item.id ? 'solid' : 'outline'"
        @click="fluidId = item.id; emit('complete')"
      >
        {{ item.nameZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 235" class="h-auto w-full max-w-full select-none" role="img" aria-label="圓管拋物線層流速度剖面示意圖">
          <!-- Pipe walls -->
          <rect x="44" :y="118 - pipeH" width="352" :height="pipeH * 2" fill="var(--phys-svg-area-sky)" stroke="var(--phys-svg-axis)" stroke-width="2.5" />

          <!-- Ideal flat comparison line -->
          <line x1="176" :y1="118 - pipeH + 4" x2="176" :y2="118 + pipeH - 4" stroke="var(--phys-svg-muted)" stroke-width="1.5" stroke-dasharray="5 4" />
          <text x="176" :y="118 - pipeH - 8" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">理想平坦剖面</text>

          <!-- Parabolic velocity profile -->
          <line x1="110" :y1="118 - pipeH" x2="110" :y2="118 + pipeH" stroke="var(--phys-svg-indigo-text)" stroke-width="1.5" />
          <path :d="profilePath" fill="none" stroke="var(--phys-svg-emerald-text)" stroke-width="3" />
          <text x="290" :y="118 - pipeH - 8" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">
            黏性層流拋物線剖面（v_wall = 0）
          </text>

          <!-- Center arrow -->
          <line x1="110" y1="118" :x2="110 + Math.min(200, 48 + Math.log10(flowRateMlS * 10 + 1.1) * 86)" y2="118" stroke="var(--phys-svg-indigo-text)" stroke-width="2" />
          <text x="220" y="216" text-anchor="middle" font-size="11" font-weight="700" :fill="reynolds < 2000 ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-rose-text)'">
            雷諾數 Re = {{ formatCompact(reynolds, 0) }}（{{ reynolds < 2000 ? '層流範圍：定律適用' : '已逾 2000：可能轉為紊流！' }}）
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-3.5">
          <label class="block space-y-1">
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">管內半徑 R</span>
              <span class="font-mono">{{ radiusMm.toFixed(2) }} mm</span>
            </div>
            <USlider v-model="radiusMm" :min="0.2" :max="2.0" :step="0.05" color="primary" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">壓差 ΔP = P₂ − P₁</span>
              <span class="font-mono">{{ deltaPKpa.toFixed(1) }} kPa</span>
            </div>
            <USlider v-model="deltaPKpa" :min="0.5" :max="10" :step="0.5" color="warning" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-semibold text-emerald-700 dark:text-emerald-300">管長 L</span>
              <span class="font-mono">{{ lengthCm.toFixed(1) }} cm</span>
            </div>
            <USlider v-model="lengthCm" :min="1" :max="20" :step="0.5" color="success" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">體積流率 Q</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ formatCompact(flowRateMlS, 3) }} mL/s</div>
          </div>
          <div class="rounded-xl bg-rose-50/70 p-3 border border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50">
            <div class="text-xs text-rose-700 dark:text-rose-300">半徑減半維持同 Q 需 ΔP</div>
            <div class="mt-0.5 text-base font-bold font-mono text-rose-700 dark:text-rose-300">{{ formatCompact(dpIfHalfRadius / 1000, 1) }} kPa</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

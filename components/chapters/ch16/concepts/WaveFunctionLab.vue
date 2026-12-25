<script setup lang="ts">
import { buildWaveSvgPath, computeWaveDisplacement } from '~/utils/ch16Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const direction = ref<'right' | 'left'>('right')
const amplitude = ref(1.0)
const frequency = ref(1.0) // T = 1.0 s
const wavelength = ref(4.0)
const timeS = ref(0.0)
const probeX = ref(1.0)

const periodS = computed(() => 1 / frequency.value)
const speedMs = computed(() => frequency.value * wavelength.value)

const svgPoints = computed(() =>
  buildWaveSvgPath(amplitude.value, frequency.value, wavelength.value, timeS.value, direction.value, 8.0, 440, 105, 42, 120, 40)
)
const refPoints = computed(() =>
  buildWaveSvgPath(amplitude.value, frequency.value, wavelength.value, 0, direction.value, 8.0, 440, 105, 42, 120, 40)
)

const probeState = computed(() =>
  computeWaveDisplacement(amplitude.value, frequency.value, wavelength.value, probeX.value, timeS.value, direction.value)
)
const probePx = computed(() => 40 + (probeX.value / 8.0) * 380)
const probePy = computed(() => 105 - probeState.value.yM * 42)

// Track crest originally at x = lambda/4 when t = 0
const trackedX = computed(() => {
  const x0 = wavelength.value / 4
  const shift = speedMs.value * timeS.value
  return direction.value === 'right' ? x0 + shift : x0 - shift
})
const trackedVisible = computed(() => trackedX.value >= 0 && trackedX.value <= 8.0)
const trackedPx = computed(() => 40 + (trackedX.value / 8.0) * 380)

function setQuarterTime(mult: number) {
  timeS.value = Number(((mult / 4) * periodS.value).toFixed(3))
  emit('complete')
}

function resetDefaults() {
  direction.value = 'right'
  amplitude.value = 1.0
  frequency.value = 1.0
  wavelength.value = 4.0
  timeS.value = 0.0
  probeX.value = 1.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            正弦波函數探索器：看懂「∓」號與弧度相位角
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            逐步推動時間 t，觀察相位相同的波峰如何往 +x 或 −x 方向移動，並探測任意位置 x 的位移。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 為何向右移動反而是減號？
        </div>
        當波向右（+x）移動時，遠處 x 的質點必須等波傳到才能振動，所以它比原點晚了 <strong>Δt = x/v</strong> 秒。代入簡諧公式便成為 <code>y = A sin[2πf(t − x/v)] = A sin(2πft − 2πx/λ)</code>！計算時別忘記括號內的相位角單位是<strong>弧度（rad）</strong>，不是角度。
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <UButton
          size="xs"
          :color="direction === 'right' ? 'primary' : 'neutral'"
          :variant="direction === 'right' ? 'solid' : 'outline'"
          @click="direction = 'right'; emit('complete')"
        >
          向右 +x：sin(2πft − 2πx/λ)
        </UButton>
        <UButton
          size="xs"
          :color="direction === 'left' ? 'primary' : 'neutral'"
          :variant="direction === 'left' ? 'solid' : 'outline'"
          @click="direction = 'left'; emit('complete')"
        >
          向左 −x：sin(2πft + 2πx/λ)
        </UButton>
        <span class="mx-1 text-xs text-slate-400">|</span>
        <UButton v-for="q in [0, 1, 2, 3, 4]" :key="q" size="xs" variant="soft" color="warning" @click="setQuarterTime(q)">
          t = {{ q === 0 ? '0' : q === 4 ? 'T' : `${q}T/4` }}
        </UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 440 205" class="w-full h-auto max-w-full select-none" aria-label="正弦行進波函數圖">
          <line x1="40" y1="25" x2="40" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <line x1="40" y1="105" x2="425" y2="105" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <!-- Reference t=0 dashed curve -->
          <polyline :points="refPoints" fill="none" stroke="var(--phys-svg-muted)" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.55" />
          <!-- Active wave -->
          <polyline :points="svgPoints" fill="none" stroke-width="3" class="stroke-indigo-600 dark:stroke-indigo-400" />
          <!-- Tracked crest square -->
          <rect
            v-if="trackedVisible"
            :x="trackedPx - 5"
            :y="105 - amplitude * 42 - 5"
            width="10"
            height="10"
            rx="2"
            class="fill-amber-500 stroke-white dark:stroke-slate-900"
            stroke-width="1.5"
          />
          <!-- Probe marker -->
          <line :x1="probePx" y1="105" :x2="probePx" :y2="probePy" stroke="var(--phys-svg-rose-text)" stroke-width="2" />
          <circle :cx="probePx" :cy="probePy" r="5.5" class="fill-rose-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
          <text :x="probePx" y="192" text-anchor="middle" class="text-[11px] font-semibold fill-rose-600 dark:fill-rose-400">
            探針 x = {{ probeX.toFixed(1) }} m
          </text>
          <text x="422" y="122" text-anchor="end" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">x (m)</text>
          <text x="46" y="34" class="text-[10px] fill-slate-500 dark:fill-slate-400">虛線：t = 0 s 基準波形　■ 橘色方塊：追蹤同一波峰</text>
        </svg>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            <span>時間 t（T = {{ periodS.toFixed(2) }} s）</span>
            <span class="font-bold text-amber-600 dark:text-amber-400">{{ timeS.toFixed(2) }} s</span>
          </div>
          <USlider v-model="timeS" :min="0" :max="1.5" :step="0.02" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            <span>探針位置 x</span>
            <span class="font-bold text-rose-600 dark:text-rose-400">{{ probeX.toFixed(1) }} m</span>
          </div>
          <USlider v-model="probeX" :min="0" :max="8.0" :step="0.1" color="error" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            <span>波長 λ（v = {{ speedMs.toFixed(1) }} m/s）</span>
            <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ wavelength.toFixed(1) }} m</span>
          </div>
          <USlider v-model="wavelength" :min="2.0" :max="6.0" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </div>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 text-xs sm:text-sm font-mono flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <span class="text-slate-700 dark:text-slate-200">
          φ = 2π({{ frequency.toFixed(1) }})({{ timeS.toFixed(2) }}) {{ direction === 'right' ? '−' : '+' }} 2π({{ probeX.toFixed(1) }})/({{ wavelength.toFixed(1) }}) =
          <strong class="text-indigo-600 dark:text-indigo-400">{{ probeState.phaseRad.toFixed(2) }} rad</strong>
        </span>
        <span class="text-slate-900 dark:text-slate-100">
          y = <strong class="text-rose-600 dark:text-rose-400">{{ probeState.yM.toFixed(3) }} m</strong>
        </span>
      </div>
    </section>
  </div>
</template>

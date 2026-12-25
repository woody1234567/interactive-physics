<script setup lang="ts">
import {
  buildStandingWavePolyline,
  computeFretDistanceFromBridge,
  computeHarmonicFrequency
} from '~/utils/ch17Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const harmonicN = ref(1)
const tensionN = ref(226)
const stringLengthM = ref(0.628)
const linearDensityGm = ref(5.28)
const phase = ref(0)
const isPlaying = ref(true)

let rafId: number | null = null
let lastTs = 0
function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  if (isPlaying.value) {
    phase.value += dt * (2.5 + harmonicN.value * 0.9)
  }
  rafId = requestAnimationFrame(tick)
}
onMounted(() => { rafId = requestAnimationFrame(tick) })
onBeforeUnmount(() => { if (rafId !== null) cancelAnimationFrame(rafId) })

const waveSpeed = computed(() => Math.sqrt(tensionN.value / (linearDensityGm.value * 1e-3)))
const harm = computed(() => computeHarmonicFrequency(harmonicN.value, waveSpeed.value, stringLengthM.value, 'both-fixed'))
const f1 = computed(() => computeHarmonicFrequency(1, waveSpeed.value, stringLengthM.value, 'both-fixed').frequencyHz)

const activePath = computed(() =>
  buildStandingWavePolyline(harmonicN.value, 'both-fixed', Math.cos(phase.value), 36, 404, 100, 48, 120)
)
const envTop = computed(() => buildStandingWavePolyline(harmonicN.value, 'both-fixed', 1, 36, 404, 100, 48, 120))
const envBot = computed(() => buildStandingWavePolyline(harmonicN.value, 'both-fixed', -1, 36, 404, 100, 48, 120))

const nodePositions = computed(() => {
  const list: number[] = []
  for (let i = 0; i <= harmonicN.value; i++) {
    list.push(36 + (i / harmonicN.value) * (404 - 36))
  }
  return list
})

const fretXs = computed(() => {
  const list: { k: number; x: number }[] = []
  for (let k = 1; k <= 14; k++) {
    const distFromBridge = computeFretDistanceFromBridge(stringLengthM.value, k)
    const u = 1 - distFromBridge / stringLengthM.value
    list.push({ k, x: 36 + u * (404 - 36) })
  }
  return list
})

function resetDefaults() {
  harmonicN.value = 1
  tensionN.value = 226
  stringLengthM.value = 0.628
  linearDensityGm.value = 5.28
  isPlaying.value = true
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            弦上橫波駐波與吉他琴格幾何室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換諧波階數 n（1–6）、張力與弦長，觀察波節 N、波腹 A 與越靠近琴橋越密的琴格間距。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
          <UButton size="xs" color="primary" variant="soft" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="isPlaying = !isPlaying; emit('complete')">
            {{ isPlaying ? '暫停' : '播放' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設預設值
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 為何吉他琴格不是等間距排列？
        </div>
        駐波是兩道完全相同卻反向行進的波互相疊加的結果。每升高一個八度，頻率必須加倍，所以有效弦長必須<strong>減半</strong>（0.628 m → 0.314 m → 0.157 m）。正因如此，每個半音琴格的距離越靠近琴橋（右端）就越窄！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="n in [1, 2, 3, 4, 5, 6]"
          :key="n"
          size="xs"
          :color="harmonicN === n ? 'warning' : 'neutral'"
          :variant="harmonicN === n ? 'solid' : 'outline'"
          @click="harmonicN = n; emit('complete')"
        >
          n = {{ n }}{{ n === 1 ? '（基頻）' : `（第 ${n - 1} 泛音）` }}
        </UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4 space-y-2">
        <svg viewBox="0 0 440 210" class="w-full h-auto max-w-full select-none" aria-label="橫波駐波與吉他琴格圖">
          <!-- Fixed ends -->
          <rect x="28" y="45" width="8" height="110" rx="2" class="fill-slate-600 dark:fill-slate-400" />
          <rect x="404" y="45" width="8" height="110" rx="2" class="fill-slate-600 dark:fill-slate-400" />
          <!-- Axis -->
          <line x1="36" y1="100" x2="404" y2="100" stroke="var(--phys-svg-grid)" stroke-dasharray="4,4" stroke-width="1.2" />
          <!-- Envelope -->
          <polyline :points="envTop" fill="none" stroke-width="1.5" stroke-dasharray="4,3" class="stroke-amber-500/60" />
          <polyline :points="envBot" fill="none" stroke-width="1.5" stroke-dasharray="4,3" class="stroke-amber-500/60" />
          <!-- Active string -->
          <polyline :points="activePath" fill="none" stroke-width="3.2" class="stroke-indigo-600 dark:stroke-indigo-400" />
          <!-- Nodes -->
          <circle v-for="(nx, i) in nodePositions" :key="i" :cx="nx" cy="100" r="4.5" class="fill-rose-500 stroke-white dark:stroke-slate-900" stroke-width="1.5" />
          <text x="220" y="24" text-anchor="middle" class="text-[11px] font-bold fill-indigo-700 dark:fill-indigo-300">
            第 {{ harmonicN }} 諧波 · f = {{ harm.frequencyHz.toFixed(1) }} Hz · λ = {{ harm.wavelengthM.toFixed(3) }} m（{{ harmonicN + 1 }} 個波節）
          </text>

          <!-- Guitar fretboard comparison strip -->
          <rect x="36" y="172" width="368" height="16" rx="3" class="fill-amber-100 dark:fill-amber-950/50 stroke-amber-400/70" stroke-width="1" />
          <line v-for="fr in fretXs" :key="fr.k" :x1="fr.x" y1="172" :x2="fr.x" y2="188" class="stroke-amber-800 dark:stroke-amber-300" stroke-width="1.4" />
          <text x="220" y="203" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
            下方對照吉他 1–14 琴格位置（第 12 格恰好位於弦長中點，頻率加倍！）
          </text>
        </svg>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            <span>張力 F</span>
            <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ tensionN }} N</span>
          </div>
          <USlider v-model="tensionN" :min="60" :max="400" :step="2" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            <span>弦長 L</span>
            <span class="font-bold text-amber-600 dark:text-amber-400">{{ stringLengthM.toFixed(3) }} m</span>
          </div>
          <USlider v-model="stringLengthM" :min="0.25" :max="1.0" :step="0.01" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div class="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3 flex flex-col justify-center text-xs space-y-1">
          <div>波速 v = <strong>{{ waveSpeed.toFixed(1) }} m/s</strong></div>
          <div>基頻 f₁ = <strong>{{ f1.toFixed(1) }} Hz</strong></div>
        </div>
      </div>
    </section>
  </div>
</template>

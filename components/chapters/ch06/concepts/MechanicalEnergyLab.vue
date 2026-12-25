<script setup lang="ts">
import {
  buildPolylinePoints,
  computeEnergyBalance,
  evaluateCoasterHeight
} from '~/utils/ch06Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const scenario = ref<'ideal' | 'friction' | 'rocket'>('ideal')
const progressT = ref(0.15)
const hStart = ref(127)
const v0 = ref(6)
const wncTotal = ref(0)
const isPlaying = ref(false)

let rafId: number | null = null
let lastTs = 0

const massKg = 55

const activeWnc = computed(() => {
  if (scenario.value === 'ideal') return 0
  if (scenario.value === 'friction') return wncTotal.value * progressT.value
  return 425 * progressT.value
})

const curHeight = computed(() => {
  if (scenario.value === 'rocket') return 29 * progressT.value
  return evaluateCoasterHeight(progressT.value, hStart.value)
})

const balance = computed(() => {
  if (scenario.value === 'rocket') {
    return computeEnergyBalance(0.2, 0, 0, curHeight.value, activeWnc.value)
  }
  return computeEnergyBalance(massKg, hStart.value, v0.value, curHeight.value, activeWnc.value)
})

const eScaleMax = computed(() => {
  if (scenario.value === 'rocket') return 450
  return Math.max(1, balance.value.e0 * 1.05)
})

// Coaster SVG points
const trackPoints = computed(() => {
  const pts: Array<[number, number]> = []
  for (let i = 0; i <= 60; i++) {
    const t = i / 60
    const x = 28 + t * 384
    const h = evaluateCoasterHeight(t, hStart.value)
    const y = 200 - (h / Math.max(1, hStart.value)) * 165
    pts.push([x, y])
  }
  return buildPolylinePoints(pts)
})

const carPos = computed(() => {
  const x = 28 + progressT.value * 384
  const h = evaluateCoasterHeight(progressT.value, hStart.value)
  const y = 200 - (h / Math.max(1, hStart.value)) * 165
  return { x, y }
})

function mark() {
  emit('complete')
}

function selectScenario(next: 'ideal' | 'friction' | 'rocket') {
  scenario.value = next
  progressT.value = next === 'rocket' ? 0.5 : 0.25
  if (next === 'ideal') wncTotal.value = 0
  if (next === 'friction') wncTotal.value = -13755
  mark()
}

function tick(ts: number) {
  if (!isPlaying.value) return
  if (!lastTs) lastTs = ts
  const dt = (ts - lastTs) / 1000
  lastTs = ts
  progressT.value += dt * 0.28
  if (progressT.value >= 1) {
    progressT.value = 1
    isPlaying.value = false
    rafId = null
    return
  }
  rafId = requestAnimationFrame(tick)
}

function togglePlay() {
  if (isPlaying.value) {
    isPlaying.value = false
    if (rafId !== null) cancelAnimationFrame(rafId)
    rafId = null
  } else {
    if (progressT.value >= 0.99) progressT.value = 0
    isPlaying.value = true
    lastTs = 0
    rafId = requestAnimationFrame(tick)
    mark()
  }
}

function resetDefaults() {
  isPlaying.value = false
  if (rafId !== null) cancelAnimationFrame(rafId)
  rafId = null
  scenario.value = 'ideal'
  progressT.value = 0.15
  hStart.value = 127
  v0.value = 6
  wncTotal.value = 0
}

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
})
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            力學能守恆與修正模擬器：雲霄飛車與煙火火箭
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            即時追蹤動能 KE、重力位能 PE 與總力學能 E = KE + PE，觀察 W_nc 如何改變總能。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto">
          <UButton :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" color="primary" size="xs" @click="togglePlay">
            {{ isPlaying ? '暫停' : '播放動畫' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 127 公尺俯衝的真實與理想
        </div>
        巨型雲霄飛車從 127 m 高處以 6.0 m/s 俯衝而下，在完全沒有阻力的理想狀況下，谷底車速應達 <strong>50.3 m/s</strong>；但真實測得約 45.0 m/s，那消失的約 1.4 萬焦耳（對一位 55 kg 乘客而言）去哪了？全被空氣阻力與軌道摩擦轉成熱能了！相反地，煙火火箭燃燒推進劑做正功，總力學能則不斷上升。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="scenario === 'ideal' ? 'success' : 'neutral'" :variant="scenario === 'ideal' ? 'solid' : 'outline'" @click="selectScenario('ideal')">
          理想無摩擦 (W_nc = 0)
        </UButton>
        <UButton size="xs" :color="scenario === 'friction' ? 'error' : 'neutral'" :variant="scenario === 'friction' ? 'solid' : 'outline'" @click="selectScenario('friction')">
          真實阻力損耗 (W_nc &lt; 0)
        </UButton>
        <UButton size="xs" :color="scenario === 'rocket' ? 'primary' : 'neutral'" :variant="scenario === 'rocket' ? 'solid' : 'outline'" @click="selectScenario('rocket')">
          煙火火箭推進 (W_nc &gt; 0)
        </UButton>
      </div>

      <div class="space-y-1.5">
        <div class="flex justify-between text-xs font-semibold">
          <span>行程進度（拖曳任意位置檢視能量）</span>
          <span class="font-mono">{{ (progressT * 100).toFixed(0) }}%</span>
        </div>
        <input v-model.number="progressT" type="range" min="0" max="1" step="0.01" class="phys-slider" @input="mark">
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <!-- SVG Track or Rocket -->
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg v-if="scenario !== 'rocket'" viewBox="0 0 440 225" class="w-full h-auto max-w-full select-none" role="img" aria-label="雲霄飛車軌道能量轉換模擬">
            <line x1="20" y1="200" x2="420" y2="200" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <polyline :points="trackPoints" fill="none" stroke="var(--phys-svg-axis)" stroke-width="3" />
            <line :x1="carPos.x" :y1="carPos.y" :x2="carPos.x" y2="200" stroke="var(--phys-svg-muted)" stroke-dasharray="4 3" />
            <circle :cx="carPos.x" :cy="carPos.y" r="9" fill="#4f46e5" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text x="220" y="218" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              高度 h = {{ curHeight.toFixed(1) }} m　｜　速率 v = {{ balance.vf.toFixed(1) }} m/s
            </text>
          </svg>
          <svg v-else viewBox="0 0 440 225" class="w-full h-auto max-w-full select-none" role="img" aria-label="煙火火箭推進升空示意圖">
            <line x1="40" y1="195" x2="400" y2="195" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <line x1="220" y1="35" x2="220" y2="195" stroke="var(--phys-svg-grid)" stroke-dasharray="4 4" />
            <g :transform="`translate(220, ${185 - progressT * 145})`">
              <polygon points="0,-20 -10,4 10,4" fill="#e11d48" />
              <rect x="-8" y="4" width="16" height="16" fill="#4f46e5" rx="2" />
              <polygon points="-5,20 5,20 0,34" fill="#f59e0b" />
            </g>
            <text x="220" y="218" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              高度 h = {{ curHeight.toFixed(1) }} m　｜　速率 v = {{ balance.vf.toFixed(1) }} m/s
            </text>
          </svg>
        </div>

        <!-- Live Energy Bar Readouts -->
        <div class="min-w-0 lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
          <div class="text-xs font-bold text-slate-700 dark:text-slate-200">
            即時能量分配（{{ scenario === 'rocket' ? 'm = 0.20 kg' : 'm = 55 kg' }}）
          </div>
          <div class="space-y-3 text-xs">
            <div>
              <div class="flex justify-between mb-1">
                <span>動能 KE</span>
                <span class="font-mono font-semibold">{{ balance.keF.toFixed(0) }} J</span>
              </div>
              <div class="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-full bg-indigo-500 rounded-full transition-all" :style="{ width: `${Math.min(100, (balance.keF / eScaleMax) * 100)}%` }" />
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>重力位能 PE</span>
                <span class="font-mono font-semibold">{{ balance.peF.toFixed(0) }} J</span>
              </div>
              <div class="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-full bg-amber-500 rounded-full transition-all" :style="{ width: `${Math.min(100, (balance.peF / eScaleMax) * 100)}%` }" />
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>總力學能 E = KE + PE</span>
                <span class="font-mono font-bold text-emerald-700 dark:text-emerald-300">{{ balance.eF.toFixed(0) }} J</span>
              </div>
              <div class="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div class="h-full bg-emerald-500 rounded-full transition-all" :style="{ width: `${Math.min(100, (balance.eF / eScaleMax) * 100)}%` }" />
              </div>
            </div>
            <div class="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between font-mono text-xs">
              <span>累積非保守功 W_nc</span>
              <span :class="balance.wnc < 0 ? 'text-rose-600 dark:text-rose-400' : balance.wnc > 0 ? 'text-emerald-600 dark:text-emerald-400' : ''">
                {{ balance.wnc > 0 ? `+${balance.wnc.toFixed(0)}` : balance.wnc.toFixed(0) }} J
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

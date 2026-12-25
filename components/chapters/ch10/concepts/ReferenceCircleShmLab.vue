<script setup lang="ts">
import { computeShmState } from '~/utils/ch10Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const ampM = ref(0.5)
const freqHz = ref(0.5)
const tSim = ref(0.25)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

const state = computed(() => computeShmState(ampM.value, freqHz.value, tSim.value))
const phaseRad = computed(() => state.value.omega * tSim.value)

const rPx = 56
const refCx = 95
const refCy = 95
const dotX = computed(() => refCx + rPx * Math.cos(phaseRad.value))
const dotY = computed(() => refCy - rPx * Math.sin(phaseRad.value))

function wavePath(fn: (t: number) => number, scaleY: number, baseY: number): string {
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const t = (i / 60) * 4
    const x = 185 + (i / 60) * 235
    const y = baseY - fn(t) * scaleY
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

const xWave = computed(() => wavePath((t) => computeShmState(ampM.value, freqHz.value, t).x, 34, 65))
const vWave = computed(() => {
  const vMax = Math.max(0.01, state.value.vMax)
  return wavePath((t) => computeShmState(ampM.value, freqHz.value, t).vx / vMax, 20, 145)
})

function mark() {
  emit('complete')
}

function tick(ts: number) {
  if (!isPlaying.value) return
  if (!lastTs) lastTs = ts
  tSim.value = (tSim.value + (ts - lastTs) / 1000) % 4
  lastTs = ts
  rafId = requestAnimationFrame(tick)
}

function togglePlay() {
  if (isPlaying.value) {
    isPlaying.value = false
    if (rafId !== null) cancelAnimationFrame(rafId)
    rafId = null
  } else {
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
  ampM.value = 0.5
  freqHz.value = 0.5
  tSim.value = 0.25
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
            參考圓投影與簡諧運動波形
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            觀察等速圓周運動的水平投影如何產生完美的餘弦位移 x(t) 與正弦速度 vₓ(t)。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto">
          <UButton :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" color="primary" size="xs" @click="togglePlay">
            {{ isPlaying ? '暫停' : '播放振盪' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">重設</UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 喇叭振膜承受 800g 的極限
        </div>
        播放 1 kHz 音頻時，喇叭振膜雖然前後只動 0.2 mm，但因加速度 <strong>a_max = A(2πf)²</strong> 與頻率平方成正比，瞬間加速度竟高達近 <strong>7900 m/s²（超過 800g！）</strong>。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>振幅 A</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ ampM.toFixed(2) }} m</span>
            </div>
            <input v-model.number="ampM" type="range" min="0.2" max="1" step="0.05" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>頻率 f</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ freqHz.toFixed(2) }} Hz</span>
            </div>
            <input v-model.number="freqHz" type="range" min="0.2" max="1.5" step="0.05" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>時間 t</span>
              <span class="font-mono">{{ tSim.toFixed(2) }} s</span>
            </div>
            <input v-model.number="tSim" type="range" min="0" max="4" step="0.05" class="phys-slider-emerald" @input="mark">
          </div>
          <div class="text-xs font-mono space-y-1 pt-1 text-slate-700 dark:text-slate-300">
            <div>x = {{ state.x.toFixed(2) }} m</div>
            <div>v_max = {{ state.vMax.toFixed(2) }} m/s</div>
            <div>a_max = {{ state.aMax.toFixed(2) }} m/s²</div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-8 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 435 190" class="w-full h-auto max-w-full select-none">
            <!-- Reference Circle -->
            <circle :cx="refCx" :cy="refCy" :r="rPx" fill="none" stroke="var(--phys-svg-grid)" stroke-width="2" />
            <line :x1="refCx - rPx - 8" :y1="refCy" :x2="refCx + rPx + 8" :y2="refCy" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line :x1="refCx" :y1="refCy" :x2="dotX" :y2="dotY" stroke="#4f46e5" stroke-width="2.5" />
            <line :x1="dotX" :y1="dotY" :x2="dotX" :y2="refCy" stroke="var(--phys-svg-muted)" stroke-dasharray="3 3" />
            <circle :cx="dotX" :cy="dotY" r="6" fill="#4f46e5" />
            <circle :cx="dotX" :cy="refCy" r="5" fill="#d97706" />
            <text :x="refCx" y="176" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-muted)">參考圓投影</text>

            <!-- Waveforms -->
            <line x1="185" y1="65" x2="420" y2="65" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <polyline :points="xWave" fill="none" stroke="#4f46e5" stroke-width="2.5" />
            <text x="188" y="25" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">位移 x(t)</text>

            <line x1="185" y1="145" x2="420" y2="145" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <polyline :points="vWave" fill="none" stroke="#d97706" stroke-width="2.5" />
            <text x="188" y="118" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">速度 vₓ(t)（相位領先 90°）</text>

            <!-- Current time cursor -->
            <line :x1="185 + (tSim / 4) * 235" y1="22" :x2="185 + (tSim / 4) * 235" y2="178" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3" />
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>

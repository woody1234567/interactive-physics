<script setup lang="ts">
import { circularSpeedFromPeriod, fmtCirc, periodFromRpm } from '~/utils/ch05Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const radius = ref(0.29)
const rpm = ref(60)
const angle = ref(0)
const isPlaying = ref(true)
let rafId: number | null = null
let lastTs = 0

const period = computed(() => periodFromRpm(rpm.value))
const speed = computed(() => circularSpeedFromPeriod(radius.value, period.value))

const cx = 190
const cy = 110
const rSvg = computed(() => 34 + radius.value * 45)
const bx = computed(() => cx + rSvg.value * Math.cos(angle.value))
const by = computed(() => cy + rSvg.value * Math.sin(angle.value))
// Tangent vector perpendicular to radius (counter-clockwise on screen -> angle - pi/2)
const vx = computed(() => -Math.sin(angle.value) * Math.min(58, 22 + speed.value * 4))
const vy = computed(() => Math.cos(angle.value) * Math.min(58, 22 + speed.value * 4))

function stopLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function startLoop() {
  stopLoop()
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    if (isPlaying.value) {
      const omegaVisual = Math.min(8, (rpm.value / 60) * 1.6)
      angle.value = (angle.value - omegaVisual * dt) % (Math.PI * 2)
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
  emit('complete')
}

function resetDefaults() {
  radius.value = 0.29
  rpm.value = 60
  isPlaying.value = true
}

onMounted(startLoop)
onBeforeUnmount(stopLoop)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          等速圓周運動：半徑、週期 T 與切線速率 v
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整半徑 r 與轉速（rpm），即時觀察 v = 2πr / T 的切線速度向量長度與方向變化！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 輪胎每分鐘轉 830 圈，外緣其實跑得多快？
      </div>
      繞一圈的距離是圓周長 2πr，花費的時間是週期 T。只要套用 <strong>v = 2πr / T</strong>，就會發現半徑只有 29 cm 的汽車輪胎在平衡機上高速旋轉時，胎緣速率竟高達 <strong>25 m/s（時速 90 km/h）</strong>！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 space-y-3">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 380 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="等速圓周運動與切線速度動畫圖">
            <defs>
              <marker id="ch05-c1-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
              </marker>
            </defs>
            <circle :cx="cx" :cy="cy" :r="rSvg" fill="none" stroke="var(--phys-svg-grid)" stroke-width="2" stroke-dasharray="5 4" />
            <line :x1="cx" :y1="cy" :x2="bx" :y2="by" stroke="var(--phys-svg-indigo-text)" stroke-width="2" />
            <line :x1="bx" :y1="by" :x2="bx - vx" :y2="by - vy" stroke="var(--phys-svg-emerald-text)" stroke-width="3" marker-end="url(#ch05-c1-v)" />
            <circle :cx="cx" :cy="cy" r="4" fill="var(--phys-svg-axis)" />
            <circle :cx="bx" :cy="by" r="7" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text x="190" y="210" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">速率 v 恆定，但切線速度向量 v⃗ 方向不斷改變</text>
          </svg>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton size="sm" color="primary" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="togglePlay">
            {{ isPlaying ? '暫停' : '繼續旋轉' }}
          </UButton>
          <UButton size="sm" variant="soft" color="warning" @click="radius = 0.29; rpm = 830; emit('complete')">輪胎平衡機 (830 rpm)</UButton>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">半徑 r</span><span class="font-mono">{{ radius.toFixed(2) }} m</span></div>
          <USlider v-model="radius" :min="0.1" :max="1.0" :step="0.01" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">轉速（RPM）</span><span class="font-mono">{{ rpm }} rpm</span></div>
          <USlider v-model="rpm" :min="15" :max="830" :step="5" color="warning" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">週期 T</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ fmtCirc(period, 3) }} s</div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">切線速率 v</div>
            <div class="mt-0.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ fmtCirc(speed, 1) }} m/s</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

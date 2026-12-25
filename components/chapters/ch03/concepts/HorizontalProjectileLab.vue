<script setup lang="ts">
import { G_EARTH, formatVal, horizontalProjectileMetrics } from '~/utils/ch03Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const v0x = ref(115)
const height = ref(1050)
const t = ref(0)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

const metrics = computed(() => horizontalProjectileMetrics(v0x.value, height.value, G_EARTH))

const curX = computed(() => v0x.value * t.value)
const curY = computed(() => Math.max(0, height.value - 0.5 * G_EARTH * t.value * t.value))
const curVy = computed(() => -G_EARTH * t.value)

function sx(x: number): number {
  const maxR = Math.max(1500, metrics.value.rangeX * 1.1)
  return 58 + (x / maxR) * 330
}
function sy(y: number): number {
  const maxH = Math.max(1200, height.value * 1.12)
  return 185 - (y / maxH) * 150
}

const arcPath = computed(() => {
  const pts: string[] = []
  const steps = 36
  for (let i = 0; i <= steps; i++) {
    const ti = (metrics.value.fallTime * i) / steps
    const xi = v0x.value * ti
    const yi = Math.max(0, height.value - 0.5 * G_EARTH * ti * ti)
    pts.push(`${i === 0 ? 'M' : 'L'} ${sx(xi).toFixed(1)} ${sy(yi).toFixed(1)}`)
  }
  return pts.join(' ')
})

function stopAnim() {
  isPlaying.value = false
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function togglePlay() {
  emit('complete')
  if (isPlaying.value) {
    stopAnim()
    return
  }
  if (t.value >= metrics.value.fallTime) t.value = 0
  isPlaying.value = true
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    t.value = Math.min(metrics.value.fallTime, t.value + dt * 4)
    if (t.value >= metrics.value.fallTime) {
      stopAnim()
      return
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function resetDefaults() {
  stopAnim()
  v0x.value = 115
  height.value = 1050
  t.value = 0
}

onBeforeUnmount(stopAnim)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          水平拋射空投與自由落體同時落地
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          播放動畫觀察：拋出的包裹 A（藍）與原地落下的包裹 B（橘）始終處於同一高度，並同時觸地！
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 飛機拋下救濟物資，物資會留在飛機正下方嗎？
      </div>
      忽略空氣阻力時，包裹一離開機艙就保有與飛機完全相同的水平速度 v₀ₓ，所以飛行員往正下方看，會驚訝地發現包裹始終跟在飛機正下方！同時它的垂直掉落進度也與原地自由落體一模一樣。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 space-y-3">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 420 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="水平空投與自由落體同步對照圖">
            <!-- Ground -->
            <line x1="25" y1="185" x2="398" y2="185" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <!-- Dashed trajectory -->
            <path :d="arcPath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="2" stroke-dasharray="5 4" />
            <!-- Vertical alignment line from plane to package A -->
            <line :x1="sx(curX)" :y1="sy(height)" :x2="sx(curX)" :y2="sy(curY)" stroke="var(--phys-svg-grid)" stroke-dasharray="3 3" stroke-width="1.5" />
            <!-- Horizontal same-height guide between B and A -->
            <line :x1="sx(0)" :y1="sy(curY)" :x2="sx(curX)" :y2="sy(curY)" stroke="var(--phys-svg-amber-text)" stroke-dasharray="4 3" stroke-width="1.3" />

            <!-- Airplane -->
            <rect :x="sx(curX) - 16" :y="sy(height) - 8" width="32" height="10" rx="4" fill="var(--phys-svg-axis)" />
            <text :x="sx(curX)" :y="sy(height) - 14" text-anchor="middle" font-size="10" fill="var(--phys-svg-text)">飛機</text>

            <!-- Package B (pure vertical drop) -->
            <circle :cx="sx(0)" :cy="sy(curY)" r="6" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />
            <text :x="sx(0) - 10" :y="sy(curY) + 4" text-anchor="end" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">B</text>

            <!-- Package A (horizontal projectile) -->
            <circle :cx="sx(curX)" :cy="sy(curY)" r="6.5" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="1.8" />
            <text :x="sx(curX) + 10" :y="sy(curY) + 4" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">A</text>

            <text x="210" y="203" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              t = {{ t.toFixed(1) }} s ｜ y = {{ formatVal(curY, 0) }} m ｜ vᵧ = {{ formatVal(curVy, 1) }} m/s（A、B 完全相同）
            </text>
          </svg>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton size="sm" color="primary" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="togglePlay">
            {{ isPlaying ? '暫停' : '同步空投播放' }}
          </UButton>
          <UButton size="sm" variant="soft" color="neutral" @click="stopAnim(); t = 0">回到釋放點</UButton>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-indigo-700 dark:text-indigo-300">水平初速 v₀ₓ</span><span class="font-mono">{{ v0x }} m/s</span></div>
          <USlider v-model="v0x" :min="40" :max="160" :step="5" color="primary" @update:model-value="stopAnim(); t = 0; emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm"><span class="font-semibold text-amber-700 dark:text-amber-300">飛行高度 H</span><span class="font-mono">{{ height }} m</span></div>
          <USlider v-model="height" :min="200" :max="1500" :step="50" color="warning" @update:model-value="stopAnim(); t = 0; emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">落地時間 t（同 B）</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ formatVal(metrics.fallTime, 1) }} s</div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">水平射程 x</div>
            <div class="mt-1 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ formatVal(metrics.rangeX, 0) }} m</div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">A 著地速率</div>
            <div class="mt-1 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ formatVal(metrics.impactSpeed, 0) }} m/s</div>
          </div>
          <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
            <div class="text-xs text-rose-700 dark:text-rose-300">著地俯角 θ</div>
            <div class="mt-1 font-mono text-base font-bold text-rose-900 dark:text-rose-100">{{ formatVal(metrics.impactAngleBelowDeg, 1) }}°</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

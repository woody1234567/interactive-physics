<script setup lang="ts">
import { computeAverageSpeed, computeAverageVelocity, formatSigned } from '~/utils/ch02Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

// Non-uniform 1D motion model: x(t) = 18*t - 1.5*t^2  (m), t in [0, 12] s
const tMax = 12
const totalTime = ref(10)
const windowDt = ref(4)
const focusT = ref(4)
const currentT = ref(0)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

function posAt(t: number): number {
  return 18 * t - 1.5 * t * t
}
function velAt(t: number): number {
  return 18 - 3 * t
}
function distAt(t: number): number {
  // Turns around at t = 6 s, x_max = 54 m
  if (t <= 6) return posAt(t)
  return 54 + (54 - posAt(t))
}

const windowEnd = computed(() => Math.min(tMax, focusT.value + windowDt.value))
const avgVelTrip = computed(() => computeAverageVelocity(0, posAt(totalTime.value), totalTime.value))
const avgSpeedTrip = computed(() => computeAverageSpeed(distAt(totalTime.value), totalTime.value))
const avgVelWindow = computed(() =>
  computeAverageVelocity(posAt(focusT.value), posAt(windowEnd.value), Math.max(0.05, windowEnd.value - focusT.value))
)
const instVel = computed(() => velAt(focusT.value))

const currentPos = computed(() => posAt(currentT.value))
function trackX(xVal: number): number {
  // Map -20..60 m to 36..384
  return 36 + ((xVal - -20) / 80) * 348
}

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
  if (currentT.value >= totalTime.value) currentT.value = 0
  isPlaying.value = true
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    currentT.value = Math.min(totalTime.value, currentT.value + dt * 2)
    if (currentT.value >= totalTime.value) {
      stopAnim()
      return
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function resetDefaults() {
  stopAnim()
  totalTime.value = 10
  windowDt.value = 4
  focusT.value = 4
  currentT.value = 0
}

onBeforeUnmount(stopAnim)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          平均速率、平均速度與瞬時速度極限
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          播放折返跑車動畫，並將測量時間窗 Δt 逐漸縮小，觀察平均速度如何逼近瞬時速度。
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
        背景故事 · 儀表板上的數字，為什麼不等於整趟平均速度？
      </div>
      一部測試車先向前衝到 +54 m（t = 6 s），接著倒車折返。整趟旅程的<strong>平均速率（Average Speed）</strong>看「總路程 ÷ 總時間」，永遠是正的；<strong>平均速度（Average Velocity）</strong>看「位移 ÷ 時間」，可能為 0 甚至負值！若把測量區間 Δt 縮到極小，就會得到儀表板當下顯示的<strong>瞬時速度（Instantaneous Velocity）</strong>。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 space-y-3">
        <!-- Animated Track SVG -->
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 420 155" class="h-auto w-full max-w-full select-none" role="img" aria-label="折返小車軌道與瞬時速度模擬">
            <defs>
              <marker id="ch02-c2-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
              </marker>
            </defs>

            <text x="210" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              t = {{ currentT.toFixed(1) }} s ｜ 位置 x = {{ formatSigned(currentPos, 1) }} m ｜ 當下速度 v = {{ formatSigned(velAt(currentT), 1) }} m/s
            </text>

            <!-- Track -->
            <line x1="28" y1="90" x2="392" y2="90" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <g v-for="m in [-20, 0, 20, 40, 60]" :key="m">
              <line :x1="trackX(m)" y1="84" :x2="trackX(m)" y2="96" stroke="var(--phys-svg-axis)" stroke-width="1.2" />
              <text :x="trackX(m)" y="112" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">{{ m }} m</text>
            </g>

            <!-- Turnaround Marker -->
            <line :x1="trackX(54)" y1="45" :x2="trackX(54)" y2="90" stroke="var(--phys-svg-amber-text)" stroke-dasharray="3 3" stroke-width="1.5" />
            <text :x="trackX(54)" y="40" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-amber-text)">折返 x=+54m</text>

            <!-- Car -->
            <rect :x="trackX(currentPos) - 14" y="66" width="28" height="16" rx="4" fill="var(--phys-svg-indigo-text)" />
            <circle :cx="trackX(currentPos) - 8" cy="85" r="4" fill="var(--phys-svg-axis)" />
            <circle :cx="trackX(currentPos) + 8" cy="85" r="4" fill="var(--phys-svg-axis)" />

            <!-- Instantaneous velocity vector -->
            <line
              v-if="Math.abs(velAt(currentT)) > 0.5"
              :x1="trackX(currentPos)"
              y1="56"
              :x2="trackX(currentPos) + velAt(currentT) * 2.2"
              y2="56"
              stroke="var(--phys-svg-emerald-text)"
              stroke-width="3"
              marker-end="url(#ch02-c2-v)"
            />

            <!-- Focus window highlight -->
            <line
              :x1="trackX(posAt(focusT))"
              y1="132"
              :x2="trackX(posAt(windowEnd))"
              y2="132"
              stroke="var(--phys-svg-indigo-text)"
              stroke-width="4"
              stroke-linecap="round"
            />
            <circle :cx="trackX(posAt(focusT))" cy="132" r="4" fill="var(--phys-svg-rose-text)" />
            <text x="210" y="148" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              測量區間：[{{ focusT.toFixed(1) }} s, {{ windowEnd.toFixed(1) }} s]（Δt = {{ (windowEnd - focusT).toFixed(2) }} s）
            </text>
          </svg>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton
            size="sm"
            color="primary"
            :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'"
            @click="togglePlay"
          >
            {{ isPlaying ? '暫停模擬' : '播放折返動畫' }}
          </UButton>
          <UButton size="sm" variant="soft" color="neutral" @click="stopAnim(); currentT = 0">
            回到 t = 0 s
          </UButton>
          <UButton size="sm" variant="soft" color="warning" @click="windowDt = 0.1; emit('complete')">
            縮小 Δt → 0.1 s
          </UButton>
        </div>
      </div>

      <!-- Sliders & Comparison Cards -->
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-slate-700 dark:text-slate-200">整趟觀察時間 T</span>
            <span class="font-mono">{{ totalTime.toFixed(0) }} s</span>
          </div>
          <USlider v-model="totalTime" :min="2" :max="12" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">瞬時觀察點 t₀</span>
            <span class="font-mono">{{ focusT.toFixed(1) }} s</span>
          </div>
          <USlider v-model="focusT" :min="0" :max="11" :step="0.5" color="error" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">平均測量區間 Δt</span>
            <span class="font-mono">{{ windowDt.toFixed(2) }} s</span>
          </div>
          <USlider v-model="windowDt" :min="0.05" :max="6" :step="0.05" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">整趟平均速率</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-900 dark:text-amber-100">
              {{ avgSpeedTrip.toFixed(2) }} m/s
            </div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">整趟平均速度</div>
            <div class="mt-1 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">
              {{ formatSigned(avgVelTrip, 2) }} m/s
            </div>
          </div>
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
            <div class="text-xs text-slate-600 dark:text-slate-400">區間平均 Δx/Δt</div>
            <div class="mt-1 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
              {{ formatSigned(avgVelWindow, 2) }} m/s
            </div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">t₀ 瞬時速度 v</div>
            <div class="mt-1 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">
              {{ formatSigned(instVel, 2) }} m/s
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

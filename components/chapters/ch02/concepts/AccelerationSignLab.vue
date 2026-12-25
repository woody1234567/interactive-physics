<script setup lang="ts">
import { classifyVelocityAcceleration, formatSigned, kinematicStateAtTime } from '~/utils/ch02Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const v0 = ref(28)
const accel = ref(-5)
const elapsed = ref(0)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

const state = computed(() => kinematicStateAtTime(v0.value, accel.value, elapsed.value))
const trend = computed(() => classifyVelocityAcceleration(state.value.v, accel.value))

function applyPreset(initV: number, a: number) {
  stopAnim()
  v0.value = initV
  accel.value = a
  elapsed.value = 0
  emit('complete')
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
  if (elapsed.value >= 5) elapsed.value = 0
  isPlaying.value = true
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    elapsed.value = Math.min(5, elapsed.value + dt)
    if (elapsed.value >= 5) {
      stopAnim()
      return
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function resetDefaults() {
  applyPreset(28, -5)
}

const arrowScale = 2.6
const speedBars = computed(() => {
  return [0, 1, 2, 3].map((sec) => {
    const v = v0.value + accel.value * sec
    return { sec, v }
  })
})

onBeforeUnmount(stopAnim)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          加速度正負號與「減速」判定實驗室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          自由切換初速 v₀ 與加速度 a 的方向，親眼確認：只要 v⃗ 與 a⃗ 同向就變快，反向就減速！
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

    <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-rose-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
        背景故事 · 負加速度一定代表車子變慢嗎？
      </div>
      很多人直覺把「負號」當成「煞車」。其實，如果一輛車正朝<strong>左邊（−x 方向）</strong>高速倒車，同時又受到<strong>向左（−x）</strong>的推力加速，它的加速度是負的，卻會越來越快！相反地，向左行駛時踩煞車，加速度反而是正的。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(28, -5)">右行減速（賽車煞車傘）</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(-28, 5)">左行減速（a 為正卻變慢）</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(-10, -5)">左行加速（a 為負卻變快）</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0, 6)">靜止向右起飛</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 space-y-3">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 420 190" class="h-auto w-full max-w-full select-none" role="img" aria-label="速度與加速度方向向量對照圖">
            <defs>
              <marker id="ch02-c3-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
              </marker>
              <marker id="ch02-c3-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
              </marker>
            </defs>

            <!-- Center Reference Line -->
            <line x1="210" y1="25" x2="210" y2="170" stroke="var(--phys-svg-grid)" stroke-dasharray="4 4" stroke-width="1.5" />
            <text x="20" y="180" font-size="11" fill="var(--phys-svg-muted)">← −x 方向（左）</text>
            <text x="400" y="180" text-anchor="end" font-size="11" fill="var(--phys-svg-muted)">+x 方向（右） →</text>

            <!-- Velocity Vector -->
            <text x="210" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
              瞬時速度 v(t={{ elapsed.toFixed(1) }}s) = {{ formatSigned(state.v, 1) }} m/s
            </text>
            <line
              v-if="Math.abs(state.v) > 0.3"
              x1="210"
              y1="54"
              :x2="Math.max(24, Math.min(396, 210 + state.v * arrowScale))"
              y2="54"
              stroke="var(--phys-svg-indigo-text)"
              stroke-width="4"
              marker-end="url(#ch02-c3-v)"
            />
            <circle v-else cx="210" cy="54" r="5" fill="var(--phys-svg-indigo-text)" />

            <!-- Acceleration Vector -->
            <text x="210" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">
              加速度 a = {{ formatSigned(accel, 1) }} m/s²
            </text>
            <line
              v-if="Math.abs(accel) > 0.2"
              x1="210"
              y1="116"
              :x2="Math.max(24, Math.min(396, 210 + accel * 11))"
              y2="116"
              stroke="var(--phys-svg-rose-text)"
              stroke-width="4"
              marker-end="url(#ch02-c3-a)"
            />
            <circle v-else cx="210" cy="116" r="5" fill="var(--phys-svg-rose-text)" />

            <!-- Speed magnitude indicator -->
            <text x="210" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="var(--phys-svg-text)">
              當下速率 |v| = {{ Math.abs(state.v).toFixed(1) }} m/s
            </text>
          </svg>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton size="sm" color="primary" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="togglePlay">
            {{ isPlaying ? '暫停' : '模擬 5 秒變化' }}
          </UButton>
          <UButton size="sm" variant="soft" color="neutral" @click="stopAnim(); elapsed = 0">
            回到 t = 0 s
          </UButton>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">初速度 v₀</span>
            <span class="font-mono">{{ formatSigned(v0, 0) }} m/s</span>
          </div>
          <USlider v-model="v0" :min="-35" :max="35" :step="1" color="primary" @update:model-value="stopAnim(); elapsed = 0; emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">等加速度 a</span>
            <span class="font-mono">{{ formatSigned(accel, 1) }} m/s²</span>
          </div>
          <USlider v-model="accel" :min="-10" :max="10" :step="0.5" color="error" @update:model-value="stopAnim(); elapsed = 0; emit('complete')" />
        </label>

        <UAlert
          :color="trend.trend === 'speeding-up' ? 'success' : trend.trend === 'slowing-down' ? 'warning' : 'primary'"
          variant="subtle"
          :icon="trend.trend === 'speeding-up' ? 'i-lucide-trending-up' : trend.trend === 'slowing-down' ? 'i-lucide-trending-down' : 'i-lucide-minus'"
          :title="trend.labelZh"
          :description="trend.explanationZh"
        />

        <!-- Second-by-second table -->
        <div class="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-xs">
            <thead class="bg-slate-50 dark:bg-slate-800/70">
              <tr>
                <th class="px-3 py-2 text-left font-semibold text-slate-600 dark:text-slate-300">時刻 t</th>
                <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">速度 v</th>
                <th class="px-3 py-2 text-right font-semibold text-slate-600 dark:text-slate-300">速率 |v|</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              <tr v-for="row in speedBars" :key="row.sec">
                <td class="px-3 py-1.5 font-mono text-slate-700 dark:text-slate-300">{{ row.sec }}.0 s</td>
                <td class="px-3 py-1.5 text-right font-mono text-indigo-700 dark:text-indigo-300">{{ formatSigned(row.v, 1) }} m/s</td>
                <td class="px-3 py-1.5 text-right font-mono text-slate-700 dark:text-slate-200">{{ Math.abs(row.v).toFixed(1) }} m/s</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

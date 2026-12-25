<script setup lang="ts">
import {
  GRAVITY_EARTH,
  GRAVITY_MOON,
  formatSigned,
  freeFallMetrics,
  freeFallStateAtTime,
  simulateVerticalDropWithDrag
} from '~/utils/ch02Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const planet = ref<'earth' | 'moon'>('earth')
const v0 = ref(12)
const airDragOn = ref(false)
const t = ref(0)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

const g = computed(() => (planet.value === 'earth' ? GRAVITY_EARTH : GRAVITY_MOON))
const metrics = computed(() => freeFallMetrics(v0.value, g.value, 0))
const state = computed(() => freeFallStateAtTime(v0.value, g.value, Math.min(t.value, metrics.value.totalFlightTime), 0))

const rockDrop = computed(() => simulateVerticalDropWithDrag(25, g.value, 0, 7))
const paperDrop = computed(() => simulateVerticalDropWithDrag(25, g.value, airDragOn.value ? 0.4 : 0, 7))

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
  if (t.value >= metrics.value.totalFlightTime) t.value = 0
  isPlaying.value = true
  lastTs = performance.now()
  const step = (ts: number) => {
    const dt = (ts - lastTs) / 1000
    lastTs = ts
    t.value = Math.min(metrics.value.totalFlightTime, t.value + dt)
    if (t.value >= metrics.value.totalFlightTime) {
      stopAnim()
      return
    }
    rafId = requestAnimationFrame(step)
  }
  rafId = requestAnimationFrame(step)
}

function ySvg(yVal: number): number {
  const maxH = Math.max(20, metrics.value.maxHeightAboveLaunch * 1.15)
  return 185 - (Math.max(0, yVal) / maxH) * 150
}

const dropT = computed(() => Math.min(6, t.value))
function sampleDropY(series: { t: number; y: number }[], time: number): number {
  for (let i = series.length - 1; i >= 0; i--) {
    if (series[i]!.t <= time) return series[i]!.y
  }
  return 25
}
function dropSvgY(y: number): number {
  return 35 + ((25 - y) / 25) * 150
}

function resetDefaults() {
  stopAnim()
  planet.value = 'earth'
  v0.value = 12
  airDragOn.value = false
  t.value = 0
}

onBeforeUnmount(stopAnim)
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          自由落體、最高點迷思與空氣阻力對照
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          左圖觀察鉛直上拋的對稱性與最高點加速度；右圖對比「石頭與羽毛」在真空與空氣中的下落速度。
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
        背景故事 · 最高點速度為 0，加速度也歸零了嗎？
      </div>
      把硬幣垂直往上拋，升到最高點的那一瞬間它停住了（v = 0 m/s），但它並不會飄在半空中！因為地球重力從頭到尾都向下拉著它，加速度恆為 <strong>a = −9.80 m/s²</strong>。而在沒有空氣的月球上，鐵鎚和羽毛更會以完全相同的加速度同時落地。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        size="xs"
        :color="planet === 'earth' ? 'primary' : 'neutral'"
        :variant="planet === 'earth' ? 'solid' : 'soft'"
        @click="stopAnim(); planet = 'earth'; t = 0; emit('complete')"
      >
        地球 (g = 9.80 m/s²)
      </UButton>
      <UButton
        size="xs"
        :color="planet === 'moon' ? 'primary' : 'neutral'"
        :variant="planet === 'moon' ? 'solid' : 'soft'"
        @click="stopAnim(); planet = 'moon'; t = 0; emit('complete')"
      >
        月球 (g = 1.62 m/s²)
      </UButton>
      <UButton
        size="xs"
        :color="airDragOn ? 'warning' : 'success'"
        variant="soft"
        @click="airDragOn = !airDragOn; emit('complete')"
      >
        {{ airDragOn ? '右管狀態：有空氣阻力' : '右管狀態：真空管（無阻力）' }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <!-- Dual SVG -->
      <div class="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <!-- Toss SVG -->
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 210 215" class="h-auto w-full max-w-[260px] mx-auto select-none" role="img" aria-label="鉛直上拋對稱性與加速度示意圖">
            <defs>
              <marker id="ch02-c6-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
              </marker>
              <marker id="ch02-c6-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
              </marker>
            </defs>
            <text x="105" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">鉛直上拋（忽略阻力）</text>
            <line x1="25" y1="185" x2="185" y2="185" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <!-- Apex guide -->
            <line x1="40" :y1="ySvg(metrics.maxHeightAboveLaunch)" x2="170" :y2="ySvg(metrics.maxHeightAboveLaunch)" stroke="var(--phys-svg-amber-text)" stroke-dasharray="4 3" stroke-width="1.2" />
            <text x="172" :y="ySvg(metrics.maxHeightAboveLaunch) + 4" font-size="10" fill="var(--phys-svg-amber-text)">H</text>

            <!-- Ball -->
            <circle cx="95" :cy="ySvg(state.y)" r="9" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <!-- Velocity arrow -->
            <line
              v-if="Math.abs(state.v) > 0.3"
              x1="74"
              :y1="ySvg(state.y)"
              x2="74"
              :y2="ySvg(state.y) - Math.max(-36, Math.min(36, state.v * 2.2))"
              stroke="var(--phys-svg-indigo-text)"
              stroke-width="2.5"
              marker-end="url(#ch02-c6-v)"
            />
            <text x="67" :y="ySvg(state.y) + 4" text-anchor="end" font-size="10" fill="var(--phys-svg-indigo-text)">v⃗</text>

            <!-- Constant Gravity arrow -->
            <line x1="118" :y1="ySvg(state.y) - 10" x2="118" :y2="ySvg(state.y) + 18" stroke="var(--phys-svg-rose-text)" stroke-width="2.5" marker-end="url(#ch02-c6-a)" />
            <text x="125" :y="ySvg(state.y) + 8" font-size="10" fill="var(--phys-svg-rose-text)">a⃗=−g</text>

            <text x="105" y="205" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              v = {{ formatSigned(state.v, 1) }} m/s ｜ a = −{{ g.toFixed(2) }} m/s²
            </text>
          </svg>
        </div>

        <!-- Vacuum vs Air Tube SVG -->
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 210 215" class="h-auto w-full max-w-[260px] mx-auto select-none" role="img" aria-label="石頭與羽毛真空落體對照管">
            <text x="105" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
              {{ airDragOn ? '空氣管：阻力拉慢紙片' : '真空管：同時落地！' }}
            </text>
            <rect x="42" y="26" width="126" height="162" rx="10" fill="none" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
            <line x1="42" y1="185" x2="168" y2="185" stroke="var(--phys-svg-axis)" stroke-width="2" />

            <!-- Rock -->
            <circle cx="80" :cy="dropSvgY(sampleDropY(rockDrop, dropT))" r="9" fill="var(--phys-svg-axis)" />
            <text x="80" y="204" text-anchor="middle" font-size="10" fill="var(--phys-svg-text)">石頭</text>

            <!-- Paper/Feather -->
            <rect x="118" :y="dropSvgY(sampleDropY(paperDrop, dropT)) - 4" width="24" height="8" rx="3" fill="var(--phys-svg-amber-text)" />
            <text x="130" y="204" text-anchor="middle" font-size="10" fill="var(--phys-svg-amber-text)">紙片</text>
          </svg>
        </div>
      </div>

      <!-- Controls -->
      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">鉛直上拋初速 v₀</span>
            <span class="font-mono">+{{ v0 }} m/s</span>
          </div>
          <USlider v-model="v0" :min="4" :max="20" :step="1" color="primary" @update:model-value="stopAnim(); t = 0; emit('complete')" />
        </label>

        <div class="flex flex-wrap gap-2">
          <UButton size="sm" color="primary" :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" @click="togglePlay">
            {{ isPlaying ? '暫停' : '播放運動' }}
          </UButton>
          <UButton size="sm" variant="soft" color="warning" @click="stopAnim(); t = metrics.timeToApex; emit('complete')">
            跳至最高點 (v = 0)
          </UButton>
          <UButton size="sm" variant="soft" color="neutral" @click="stopAnim(); t = 0">
            重來
          </UButton>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">最大高度 H</div>
            <div class="mt-1 font-mono text-base font-bold text-amber-900 dark:text-amber-100">
              {{ metrics.maxHeightAboveLaunch.toFixed(2) }} m
            </div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">上升時間 t_up</div>
            <div class="mt-1 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">
              {{ metrics.timeToApex.toFixed(2) }} s
            </div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">總滯空時間 2t_up</div>
            <div class="mt-1 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">
              {{ metrics.totalFlightTime.toFixed(2) }} s
            </div>
          </div>
          <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
            <div class="text-xs text-rose-700 dark:text-rose-300">落回原點速度</div>
            <div class="mt-1 font-mono text-base font-bold text-rose-900 dark:text-rose-100">
              {{ formatSigned(metrics.impactVelocity, 1) }} m/s
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

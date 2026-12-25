<script setup lang="ts">
import {
  WATER_DENSITY_4C,
  calcAreaCircle,
  calcContinuitySpeed,
  calcMassFlowRate,
  calcVolumeFlowRate,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const r1Cm = ref(6.0)
const r2Cm = ref(3.0)
const v1Ms = ref(1.0)
const playing = ref(true)
const phase = ref(0)

const a1 = computed(() => calcAreaCircle(r1Cm.value / 100))
const a2 = computed(() => calcAreaCircle(r2Cm.value / 100))
const v2Ms = computed(() => calcContinuitySpeed(a1.value, v1Ms.value, a2.value))
const volRateLps = computed(() => calcVolumeFlowRate(a1.value, v1Ms.value) * 1000)
const massRateKgS = computed(() => calcMassFlowRate(WATER_DENSITY_4C, a1.value, v1Ms.value))

// Visual half-heights for pipe
const h1 = computed(() => 22 + (r1Cm.value / 8) * 52)
const h2 = computed(() => 14 + (r2Cm.value / 8) * 52)

// Animation loop for streamline particles
let rafId = 0
let lastTs = 0
function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  if (playing.value) {
    phase.value = (phase.value + dt * 0.45) % 1
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
})

function pipeHalfHeightAtX(x: number): number {
  if (x <= 150) return h1.value
  if (x >= 260) return h2.value
  const t = (x - 150) / 110
  const s = 0.5 - 0.5 * Math.cos(Math.PI * t)
  return h1.value + (h2.value - h1.value) * s
}

// Compute particle positions advancing strictly proportional to local speed v(x) ~ 1/h(x)^2
const particleXs = computed(() => {
  const list: Array<{ x: number; y: number }> = []
  const lanes = [-0.68, -0.34, 0, 0.34, 0.68]
  for (let i = 0; i < 6; i++) {
    const raw = (phase.value + i / 6) % 1
    // Approximate mapping so particles visibly speed up in narrow section
    const x = raw < 0.62 ? 20 + (raw / 0.62) * 185 : 205 + ((raw - 0.62) / 0.38) * 215
    const hh = pipeHalfHeightAtX(x)
    for (const lane of lanes) {
      list.push({ x, y: 118 + lane * (hh - 5) })
    }
  }
  return list
})

function resetDefaults() {
  r1Cm.value = 6.0
  r2Cm.value = 3.0
  v1Ms.value = 1.0
  playing.value = true
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          連續方程式：變徑管流線與流速動畫
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整兩段水管半徑與入口流速，觀察窄段流線變密、粒子加速，並驗證 A₁v₁ = A₂v₂。
        </p>
      </div>
      <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
        <UButton
          size="xs"
          color="primary"
          variant="soft"
          :icon="playing ? 'i-lucide-pause' : 'i-lucide-play'"
          @click="playing = !playing; emit('complete')"
        >
          {{ playing ? '暫停' : '播放' }}
        </UButton>
        <UButton
          icon="i-lucide-rotate-ccw"
          variant="soft"
          color="neutral"
          size="xs"
          @click="resetDefaults"
        >
          重設預設值
        </UButton>
      </div>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 用手指壓扁花園水管，水為何噴得更遠？
      </div>
      每秒流入水管的水量不會憑空消失。當水從寬管進入窄段時，截面積 A = πr² 縮小，水流必須加速才能讓「每秒通過的體積」維持不變：<strong>Q = A₁v₁ = A₂v₂</strong>。同理，動脈斑塊造成血管局部變窄時，該處的血液流速會急劇飆升！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 235" class="h-auto w-full max-w-full select-none" role="img" aria-label="變徑管流線動畫示意圖">
          <!-- Pipe interior -->
          <path
            :d="`M 20 ${118 - h1} L 150 ${118 - h1} C 195 ${118 - h1}, 215 ${118 - h2}, 260 ${118 - h2} L 420 ${118 - h2} L 420 ${118 + h2} L 260 ${118 + h2} C 215 ${118 + h2}, 195 ${118 + h1}, 150 ${118 + h1} L 20 ${118 + h1} Z`"
            fill="var(--phys-svg-area-sky)"
            stroke="var(--phys-svg-axis)"
            stroke-width="2.5"
          />

          <!-- Streamlines -->
          <path
            v-for="lane in [-0.68, -0.34, 0, 0.34, 0.68]"
            :key="lane"
            :d="`M 20 ${118 + lane * (h1 - 5)} L 150 ${118 + lane * (h1 - 5)} C 195 ${118 + lane * (h1 - 5)}, 215 ${118 + lane * (h2 - 5)}, 260 ${118 + lane * (h2 - 5)} L 420 ${118 + lane * (h2 - 5)}`"
            fill="none"
            stroke="var(--phys-svg-sky-text)"
            stroke-width="1"
            opacity="0.45"
          />

          <!-- Animated fluid tracer dots -->
          <circle
            v-for="(p, idx) in particleXs"
            :key="idx"
            :cx="p.x"
            :cy="p.y"
            r="2.8"
            fill="var(--phys-svg-indigo-text)"
          />

          <!-- Annotations -->
          <text x="85" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            寬段 1：r₁ = {{ r1Cm.toFixed(1) }} cm
          </text>
          <text x="85" y="44" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-indigo-text)">
            v₁ = {{ v1Ms.toFixed(2) }} m/s
          </text>

          <text x="340" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            窄段 2：r₂ = {{ r2Cm.toFixed(1) }} cm
          </text>
          <text x="340" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">
            v₂ = {{ formatCompact(v2Ms, 2) }} m/s
          </text>

          <text x="220" y="218" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
            速度比 v₂ / v₁ = (r₁ / r₂)² = {{ ((r1Cm / r2Cm) ** 2).toFixed(2) }}× · 穩定流體流線永不相交
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">入口半徑 r₁</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ r1Cm.toFixed(1) }} cm</span>
            </div>
            <USlider v-model="r1Cm" :min="2" :max="8" :step="0.2" color="primary" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-emerald-700 dark:text-emerald-300">出口半徑 r₂</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ r2Cm.toFixed(1) }} cm</span>
            </div>
            <USlider v-model="r2Cm" :min="1.5" :max="8" :step="0.2" color="success" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">入口流速 v₁</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ v1Ms.toFixed(2) }} m/s</span>
            </div>
            <USlider v-model="v1Ms" :min="0.2" :max="4" :step="0.1" color="warning" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">體積流率 Q = Av</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ formatCompact(volRateLps, 2) }} L/s</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">質量流率 Δm/Δt</div>
            <div class="mt-0.5 text-base font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ formatCompact(massRateKgS, 2) }} kg/s</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

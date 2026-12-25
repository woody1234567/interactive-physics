<script setup lang="ts">
import { computeRollingSpeedAtBottom } from '~/utils/ch09Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const heightM = ref(3.0)
const raceT = ref(0)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

const racers = [
  { id: 'block', label: '無摩擦滑塊', c: 0, color: '#64748b' },
  { id: 'solid-sphere', label: '實心球 (⅖MR²)', c: 0.4, color: '#059669' },
  { id: 'solid-disk', label: '實心圓柱 (½MR²)', c: 0.5, color: '#4f46e5' },
  { id: 'hollow-sphere', label: '空心球殼 (⅔MR²)', c: 2 / 3, color: '#d97706' },
  { id: 'hoop', label: '薄壁圓環 (MR²)', c: 1.0, color: '#e11d48' }
]

const racerData = computed(() =>
  racers.map((r) => {
    const res = computeRollingSpeedAtBottom(heightM.value, r.c)
    // Position progress proportional to speed ratio squared (constant acceleration along ramp)
    const speedRatio = res.vFinal / computeRollingSpeedAtBottom(heightM.value, 0).vFinal
    const progress = Math.min(1, raceT.value * speedRatio)
    return { ...r, ...res, progress }
  })
)

function mark() {
  emit('complete')
}

function tick(ts: number) {
  if (!isPlaying.value) return
  if (!lastTs) lastTs = ts
  raceT.value += (ts - lastTs) / 1400
  lastTs = ts
  if (raceT.value >= 1.42) {
    isPlaying.value = false
    rafId = null
    return
  }
  rafId = requestAnimationFrame(tick)
}

function startRace() {
  if (rafId !== null) cancelAnimationFrame(rafId)
  raceT.value = 0
  isPlaying.value = true
  lastTs = 0
  rafId = requestAnimationFrame(tick)
  mark()
}

function resetDefaults() {
  isPlaying.value = false
  if (rafId !== null) cancelAnimationFrame(rafId)
  rafId = null
  heightM.value = 3.0
  raceT.value = 0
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
            斜面滾動大賽：形狀係數 c 如何決定勝負？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            五名選手同時從斜坡頂端靜止釋放——為什麼質量與半徑都無關緊要？
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto">
          <UButton icon="i-lucide-play" color="primary" size="xs" @click="startRace">開始競速</UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">重設</UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 誰會搶走重力位能？
        </div>
        當物體無滑動滾下斜坡時，重力位能 <strong>mgh</strong> 必須分給「前進平移 ½mv²」與「原地旋轉 ½Iω²」兩個帳戶！圓環把 <strong>50%</strong> 能量拿去旋轉，前進自然最慢；實心球只分了 28.6% 給旋轉，因此一路領先所有圓形選手！
      </div>

      <div class="space-y-1">
        <div class="flex justify-between text-xs font-semibold">
          <span>斜坡垂直高度 h₀</span>
          <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ heightM.toFixed(1) }} m</span>
        </div>
        <input v-model.number="heightM" type="range" min="1" max="10" step="0.5" class="phys-slider" @input="mark">
      </div>

      <div class="space-y-3">
        <div
          v-for="r in racerData"
          :key="r.id"
          class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-slate-800 dark:text-slate-200">{{ r.label }}</span>
            <span class="font-mono text-slate-600 dark:text-slate-400">
              末速 {{ r.vFinal.toFixed(2) }} m/s ｜ 平移 {{ r.transSharePct.toFixed(0) }}% / 轉動 {{ r.rotSharePct.toFixed(0) }}%
            </span>
          </div>
          <div class="relative h-5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-75"
              :style="{ width: `${Math.max(4, r.progress * 100)}%`, backgroundColor: r.color }"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

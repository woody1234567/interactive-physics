<script setup lang="ts">
import { CH20_ELEMENTARY_CHARGE } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const viewMode = ref<'conventional' | 'electron'>('conventional')
const currentType = ref<'dc' | 'ac'>('dc')
const voltageV = ref(3.0)
const currentMa = ref(170)
const durationS = ref(60)
const phase = ref(0)

let rafId: number | null = null
let lastTs = 0
function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts
  const speed = currentType.value === 'dc' ? 1.4 : 2.6
  phase.value += dt * speed
  rafId = requestAnimationFrame(tick)
}
onMounted(() => { rafId = requestAnimationFrame(tick) })
onBeforeUnmount(() => { if (rafId !== null) cancelAnimationFrame(rafId) })

const totalChargeC = computed(() => (currentMa.value * 1e-3) * durationS.value)
const totalEnergyJ = computed(() => totalChargeC.value * voltageV.value)
const electronCount = computed(() => totalChargeC.value / CH20_ELEMENTARY_CHARGE)

const chargeDots = computed(() => {
  const dots: { x: number; y: number }[] = []
  const dir = viewMode.value === 'conventional' ? 1 : -1
  for (let i = 0; i < 10; i++) {
    let u: number
    if (currentType.value === 'dc') {
      u = (((i / 10) + dir * phase.value * 0.25) % 1 + 1) % 1
    } else {
      u = i / 10 + 0.04 * Math.sin(phase.value * 2) * dir
    }
    dots.push({ x: 52 + u * 320, y: 82 })
  }
  return dots
})
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電動勢與電流視覺室：傳統電流 vs 電子流、DC vs AC
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換電流視角與直流／交流模式，計算 I = Δq/Δt 累積電量與電池輸送能量。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 電池不是「裝滿電子」，而是提供能量的幫浦
        </div>
        電池內部化學反應維持正負極的電位差（電動勢 <strong>ℰ</strong>，單位 V = J/C），推動自由電子在導線中逆向漂移；習慣上我們仍沿用正電荷由正極流向負極的<strong>傳統電流</strong>來分析電路。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="viewMode === 'conventional' ? 'error' : 'neutral'" :variant="viewMode === 'conventional' ? 'solid' : 'outline'" @click="viewMode = 'conventional'; emit('complete')">
          傳統電流（正電荷 →）
        </UButton>
        <UButton size="xs" :color="viewMode === 'electron' ? 'primary' : 'neutral'" :variant="viewMode === 'electron' ? 'solid' : 'outline'" @click="viewMode = 'electron'; emit('complete')">
          實際電子流（e⁻ ←）
        </UButton>
        <span class="mx-1 text-xs text-slate-400">|</span>
        <UButton size="xs" :color="currentType === 'dc' ? 'warning' : 'neutral'" :variant="currentType === 'dc' ? 'solid' : 'outline'" @click="currentType = 'dc'; emit('complete')">直流電 DC</UButton>
        <UButton size="xs" :color="currentType === 'ac' ? 'warning' : 'neutral'" :variant="currentType === 'ac' ? 'solid' : 'outline'" @click="currentType = 'ac'; emit('complete')">交流電 AC</UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 430 140" class="w-full h-auto max-w-full select-none" aria-label="導線電荷流動動畫圖">
          <rect x="44" y="62" width="340" height="40" rx="18" class="fill-slate-200 dark:fill-slate-700 stroke-slate-400" stroke-width="2" />
          <!-- Cross section surface -->
          <ellipse cx="215" cy="82" rx="10" ry="20" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="1.8" stroke-dasharray="3,2" />
          <text x="215" y="42" text-anchor="middle" class="text-[11px] font-bold fill-amber-700 dark:fill-amber-300">截面 I = Δq / Δt = {{ currentMa }} mA</text>
          <circle
            v-for="(d, idx) in chargeDots"
            :key="idx"
            :cx="d.x"
            :cy="d.y"
            r="7"
            :class="viewMode === 'conventional' ? 'fill-rose-500' : 'fill-indigo-600'"
            class="stroke-white dark:stroke-slate-900"
            stroke-width="1.5"
          />
          <text x="215" y="126" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
            {{ currentType === 'dc' ? (viewMode === 'conventional' ? '傳統電流：正電荷持續單向向右流過' : '實際電子流：負電子持續單向向左漂移') : '交流電：載子在平衡點附近週期性來回振盪' }}
          </text>
        </svg>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>電流 I</span><span class="font-bold text-indigo-600">{{ currentMa }} mA</span></div>
            <USlider v-model="currentMa" :min="10" :max="1000" :step="10" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>電源電壓 ℰ</span><span class="font-bold text-amber-600">{{ voltageV.toFixed(1) }} V</span></div>
            <USlider v-model="voltageV" :min="1.5" :max="12" :step="0.5" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>
        <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 p-3 text-center">
            <div class="text-[11px] text-indigo-700 dark:text-indigo-300">60 秒通過電量</div>
            <div class="text-lg font-extrabold text-indigo-800 dark:text-indigo-200">{{ totalChargeC.toFixed(1) }} C</div>
          </div>
          <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 p-3 text-center">
            <div class="text-[11px] text-amber-800 dark:text-amber-300">輸送總能量</div>
            <div class="text-lg font-extrabold text-amber-700 dark:text-amber-200">{{ totalEnergyJ.toFixed(1) }} J</div>
          </div>
          <div class="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-center">
            <div class="text-[11px] text-emerald-800 dark:text-emerald-300">經過電子數</div>
            <div class="text-sm font-extrabold text-emerald-700 dark:text-emerald-200">{{ electronCount.toExponential(1) }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

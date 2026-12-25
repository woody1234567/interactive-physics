<script setup lang="ts">
import { waterHeatingState } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const heatKj = ref(1200) // for 1.0 kg ice starting at -30 °C
const state = computed(() => waterHeatingState(1.0, heatKj.value * 1000, -30))

const maxQ = computed(() => state.value.qTotalSteam130 / 1000) // ~3134 kJ
const qx = (kj: number) => 46 + (kj / maxQ.value) * 370
const ty = (c: number) => 182 - ((c + 30) / 160) * 144

const curvePath = computed(() => {
  const s = state.value
  const q1 = s.q1 / 1000
  const q2 = (s.q1 + s.q2) / 1000
  const q3 = (s.q1 + s.q2 + s.q3) / 1000
  const q4 = (s.q1 + s.q2 + s.q3 + s.q4) / 1000
  const q5 = maxQ.value
  return [
    `M ${qx(0).toFixed(1)} ${ty(-30).toFixed(1)}`,
    `L ${qx(q1).toFixed(1)} ${ty(0).toFixed(1)}`,
    `L ${qx(q2).toFixed(1)} ${ty(0).toFixed(1)}`,
    `L ${qx(q3).toFixed(1)} ${ty(100).toFixed(1)}`,
    `L ${qx(q4).toFixed(1)} ${ty(100).toFixed(1)}`,
    `L ${qx(q5).toFixed(1)} ${ty(130).toFixed(1)}`
  ].join(' ')
})

function resetDefaults() {
  heatKj.value = 1200
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          相變加熱曲線：1 kg 冰 → 水 → 水蒸氣
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          拖曳輸入熱量 Q，觀察兩段恆溫平台與龐大的汽化潛熱 L_v（2260 kJ/kg）。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼 100 °C 蒸氣比 100 °C 沸水更容易嚴重燙傷？
      </div>
      觀察下方圖表最長的那條水平線！從 0 °C 水煮沸到 100 °C 只需 <strong>419 kJ</strong>，但把 100 °C 的沸水全部變成蒸氣卻要吃進 <strong>2260 kJ（5.4 倍）</strong>。相變期間溫度完全不動，所有能量都變成拆散分子束縛的潛熱。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="水在1atm下的加熱曲線圖">
          <line x1="46" y1="182" x2="416" y2="182" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line x1="46" y1="28" x2="46" y2="182" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <!-- Guides -->
          <line x1="46" :y1="ty(0)" x2="416" :y2="ty(0)" stroke="var(--phys-svg-grid)" stroke-dasharray="3 3" stroke-width="1" />
          <line x1="46" :y1="ty(100)" x2="416" :y2="ty(100)" stroke="var(--phys-svg-grid)" stroke-dasharray="3 3" stroke-width="1" />
          <text x="40" :y="ty(0) + 4" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">0°C</text>
          <text x="40" :y="ty(100) + 4" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">100°C</text>
          <text x="230" y="206" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">累積輸入熱量 Q (kJ)</text>

          <path :d="curvePath" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="3" stroke-linejoin="round" />

          <!-- Active point -->
          <circle :cx="qx(heatKj)" :cy="ty(state.tempC)" r="7" fill="var(--phys-svg-rose-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text :x="qx(state.tempC)" :y="Math.max(20, ty(state.tempC) - 12)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">
            {{ state.tempC.toFixed(1) }} °C
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <label class="block space-y-2">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">累積輸入熱量 Q</span>
            <span class="font-mono font-bold">{{ heatKj }} kJ</span>
          </div>
          <USlider v-model="heatKj" :min="0" :max="Math.floor(maxQ)" :step="20" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="rounded-xl bg-indigo-50/70 p-3.5 border border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-800/50 text-xs sm:text-sm space-y-1">
          <div class="font-bold text-indigo-800 dark:text-indigo-300">{{ state.stageLabel }}</div>
          <div>溫度：<strong class="font-mono">{{ state.tempC.toFixed(1) }} °C</strong></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
          <div class="rounded-lg bg-slate-50 p-2 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">冰</div>
            <div class="font-bold font-mono">{{ (state.iceFrac * 100).toFixed(0) }}%</div>
          </div>
          <div class="rounded-lg bg-slate-50 p-2 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">液態水</div>
            <div class="font-bold font-mono">{{ (state.liquidFrac * 100).toFixed(0) }}%</div>
          </div>
          <div class="rounded-lg bg-slate-50 p-2 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">蒸氣</div>
            <div class="font-bold font-mono">{{ (state.steamFrac * 100).toFixed(0) }}%</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

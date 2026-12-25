<script setup lang="ts">
import { traceFieldLine } from '~/utils/ch18Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

type ConfigType = 'singlePos' | 'dipole' | 'likePos'
const config = ref<ConfigType>('dipole')

const charges = computed(() => {
  if (config.value === 'singlePos') return [{ x: 0, y: 0, qC: 2e-6 }]
  if (config.value === 'dipole') {
    return [
      { x: -1.4, y: 0, qC: 2e-6 },
      { x: 1.4, y: 0, qC: -2e-6 }
    ]
  }
  return [
    { x: -1.4, y: 0, qC: 2e-6 },
    { x: 1.4, y: 0, qC: 2e-6 }
  ]
})

function mapX(x: number) { return 215 + x * 42 }
function mapY(y: number) { return 115 - y * 42 }

const fieldLines = computed(() => {
  const lines: string[] = []
  const seeds = config.value === 'singlePos' ? 12 : 10
  for (const ch of charges.value) {
    if (ch.qC <= 0) continue
    for (let i = 0; i < seeds; i++) {
      const theta = (i / seeds) * 2 * Math.PI
      const x0 = ch.x + 0.25 * Math.cos(theta)
      const y0 = ch.y + 0.25 * Math.sin(theta)
      const pts = traceFieldLine(x0, y0, charges.value, 1, 0.09, 100, { xMin: -4.8, xMax: 4.8, yMin: -2.5, yMax: 2.5 })
      lines.push(pts.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`).join(' '))
    }
  }
  return lines
})

function selectConfig(next: ConfigType) {
  config.value = next
  emit('complete')
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電力線地圖繪製室：方向與疏密度的視覺語言
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換單一正電荷、電偶極與同性雙電荷，即時由 RK 數值積分繪出真實電力線。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 一張畫出全空間電場方向與強弱的地圖
        </div>
        電力線就像看不見的氣流流線：<strong>由正電荷出發、終止於負電荷</strong>；線條越密集代表電場越強；任何一點的切線就是該處電場向量方向；而且電力線<strong>絕對不會相交</strong>。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="config === 'singlePos' ? 'warning' : 'neutral'" :variant="config === 'singlePos' ? 'solid' : 'outline'" @click="selectConfig('singlePos')">
          單一正電荷（輻射狀）
        </UButton>
        <UButton size="xs" :color="config === 'dipole' ? 'warning' : 'neutral'" :variant="config === 'dipole' ? 'solid' : 'outline'" @click="selectConfig('dipole')">
          電偶極（+ / − 互吸）
        </UButton>
        <UButton size="xs" :color="config === 'likePos' ? 'warning' : 'neutral'" :variant="config === 'likePos' ? 'solid' : 'outline'" @click="selectConfig('likePos')">
          同性雙正電荷（互斥零點）
        </UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 430 230" class="w-full h-auto max-w-full select-none" aria-label="電力線分布圖">
          <polyline
            v-for="(pts, idx) in fieldLines"
            :key="idx"
            :points="pts"
            fill="none"
            stroke-width="1.8"
            class="stroke-amber-600/80 dark:stroke-amber-400/80"
          />
          <g v-for="(ch, i) in charges" :key="i">
            <circle :cx="mapX(ch.x)" :cy="mapY(ch.y)" r="14" :class="ch.qC > 0 ? 'fill-rose-500' : 'fill-indigo-600'" class="stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text :x="mapX(ch.x)" :y="mapY(ch.y) + 5" text-anchor="middle" class="text-[14px] font-bold fill-white">{{ ch.qC > 0 ? '+' : '−' }}</text>
          </g>
          <circle v-if="config === 'likePos'" cx="215" cy="115" r="5" class="fill-emerald-500 stroke-white dark:stroke-slate-900" stroke-width="1.5" />
          <text v-if="config === 'likePos'" x="215" y="138" text-anchor="middle" class="text-[10px] font-bold fill-emerald-700 dark:fill-emerald-300">中心 E = 0 零電場點</text>
        </svg>
      </div>
    </section>
  </div>
</template>

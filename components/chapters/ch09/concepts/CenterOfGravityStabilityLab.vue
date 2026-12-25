<script setup lang="ts">
import { computeCenterOfGravity1D, computeSuvRollover } from '~/utils/ch09Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const trackWidth = ref(1.7)
const cgHeight = ref(0.94)
const curveRadius = ref(16)
const speedMs = ref(10)

const suv = computed(() => computeSuvRollover(trackWidth.value, cgHeight.value, curveRadius.value))
const willRollover = computed(() => speedMs.value > suv.value.vMax)
const armCg = computed(() =>
  computeCenterOfGravity1D([
    { weightN: 17, xM: 0.13 },
    { weightN: 11, xM: 0.38 },
    { weightN: 4.2, xM: 0.61 }
  ])
)

function mark() {
  emit('complete')
}

function presetSportsCar() {
  trackWidth.value = 2.0
  cgHeight.value = 0.45
  mark()
}

function presetSuv() {
  trackWidth.value = 1.7
  cgHeight.value = 0.94
  mark()
}

function resetDefaults() {
  presetSuv()
  curveRadius.value = 16
  speedMs.value = 10
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            重心與過彎防翻穩定度模擬器：SSF = d / (2h)
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            比較低重心跑車與高重心 SUV 的靜態穩定因子，即時測試過彎側翻臨界車速。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-rose-400 bg-rose-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-rose-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
          背景故事 · 為什麼 SUV 急轉彎比跑車容易翻？
        </div>
        重心高度 h 與左右輪距 d 決定了車輛的<strong>靜態穩定因子 SSF = d/(2h)</strong>。令人意外的是，過彎防翻的極限車速 <strong>v_max = √(rg × SSF)</strong> 與車重完全無關，降低重心或加寬輪距才是關鍵！（例：人體手臂重心約在距肩 {{ armCg.toFixed(2) }} m 處。）
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="neutral" @click="presetSuv">高重心 SUV 預設</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="presetSportsCar">寬體低底盤跑車</UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6 items-center">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>左右輪距 d</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ trackWidth.toFixed(2) }} m</span>
            </div>
            <input v-model.number="trackWidth" type="range" min="1.2" max="2.4" step="0.05" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>重心高度 h</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ cgHeight.toFixed(2) }} m</span>
            </div>
            <input v-model.number="cgHeight" type="range" min="0.4" max="1.4" step="0.02" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>目前過彎車速 v（半徑 r = 16 m）</span>
              <span class="font-mono" :class="willRollover ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'">{{ speedMs.toFixed(1) }} m/s</span>
            </div>
            <input v-model.number="speedMs" type="range" min="4" max="22" step="0.5" class="phys-slider-emerald" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">靜態穩定因子 SSF</div>
              <div class="font-mono text-base font-bold">{{ suv.ssf.toFixed(2) }}</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">側翻臨界車速 v_max</div>
              <div class="font-mono text-base font-bold">{{ suv.vMax.toFixed(1) }} m/s</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 flex flex-col items-center gap-3">
          <svg viewBox="0 0 320 185" class="w-full h-auto max-w-[320px] select-none">
            <line x1="20" y1="155" x2="300" y2="155" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <g :transform="willRollover ? `rotate(16 ${160 + trackWidth * 36} 155)` : ''">
              <!-- Wheels -->
              <rect :x="160 - trackWidth * 36 - 10" y="135" width="20" height="20" rx="4" fill="var(--phys-svg-axis)" />
              <rect :x="160 + trackWidth * 36 - 10" y="135" width="20" height="20" rx="4" fill="var(--phys-svg-axis)" />
              <!-- Body -->
              <rect :x="160 - trackWidth * 36 - 4" :y="145 - cgHeight * 88" :width="trackWidth * 72 + 8" :height="cgHeight * 80" rx="10" :fill="willRollover ? 'var(--phys-svg-area-rose)' : 'var(--phys-svg-area-indigo)'" :stroke="willRollover ? '#e11d48' : '#4f46e5'" stroke-width="2.5" />
              <!-- CG dot -->
              <circle cx="160" :cy="155 - cgHeight * 72" r="7" fill="#d97706" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
              <text x="160" :y="145 - cgHeight * 72" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">CG</text>
            </g>
          </svg>
          <UBadge :color="willRollover ? 'error' : 'success'" variant="subtle" size="sm">
            {{ willRollover ? '警告：內側輪已離地，發生側翻！' : '安全穩定：四輪貼地過彎' }}
          </UBadge>
        </div>
      </div>
    </section>
  </div>
</template>

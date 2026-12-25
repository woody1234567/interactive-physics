<script setup lang="ts">
import { computeRollingNoSlip, computeSpeedometerErrorPct } from '~/utils/ch08Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const radiusM = ref(0.3)
const thetaTurns = ref(0.6)
const slipping = ref(false)

const thetaRad = computed(() => thetaTurns.value * 2 * Math.PI)
const roll = computed(() => computeRollingNoSlip(radiusM.value, thetaRad.value, 0, 1))
const displayedDist = computed(() => (slipping.value ? roll.value.distanceM * 0.45 : roll.value.distanceM))
const speedErrorPct = computed(() => computeSpeedometerErrorPct(0.3, radiusM.value))

const wheelX = computed(() => 65 + Math.min(280, displayedDist.value * 90))
const wheelR = computed(() => 24 + (radiusM.value - 0.25) * 65)

function mark() {
  emit('complete')
}

function resetDefaults() {
  radiusM.value = 0.3
  thetaTurns.value = 0.6
  slipping.value = false
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            無滑動滾動與彩帶軌跡：d = s = rθ
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換「純滾動」與「打滑空轉」，並調整輪胎半徑觀察車速表誤差。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 換大輪胎為什麼會偷偷超速？
        </div>
        車輪在路面無打滑滾動時，輪緣轉過多少弧長，輪軸就前進多少距離（<strong>d = rθ</strong>）。車速表通常是靠測量輪軸轉速 ω 來推算車速；一旦車主改裝更大半徑的輪胎，相同 ω 下實際車速 <strong>v = rω</strong> 就會比儀表顯示更快！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="!slipping ? 'success' : 'neutral'" :variant="!slipping ? 'solid' : 'outline'" @click="slipping = false; mark()">
          無滑動純滾動 (d = rθ)
        </UButton>
        <UButton size="xs" :color="slipping ? 'error' : 'neutral'" :variant="slipping ? 'solid' : 'outline'" @click="slipping = true; mark()">
          泥地打滑空轉 (d &lt; rθ)
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>旋轉圈數</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ thetaTurns.toFixed(2) }} rev ({{ thetaRad.toFixed(2) }} rad)</span>
            </div>
            <input v-model.number="thetaTurns" type="range" min="0" max="1.2" step="0.02" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>輪胎半徑 r（原廠 0.30 m）</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ radiusM.toFixed(2) }} m</span>
            </div>
            <input v-model.number="radiusM" type="range" min="0.25" max="0.4" step="0.01" class="phys-slider-amber" @input="mark">
          </div>
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700 text-xs space-y-1">
            <div>車速表顯示 100 km/h 時實際車速：<strong class="font-mono text-amber-700 dark:text-amber-300">{{ (100 + speedErrorPct).toFixed(1) }} km/h</strong></div>
            <div>輪緣展開弧長 s = rθ：<strong class="font-mono">{{ roll.distanceM.toFixed(2) }} m</strong></div>
            <div>輪軸實際前進 d：<strong class="font-mono">{{ displayedDist.toFixed(2) }} m</strong></div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40 flex items-center">
          <svg viewBox="0 0 440 165" class="w-full h-auto max-w-full select-none">
            <line x1="20" y1="125" x2="420" y2="125" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <!-- Paint ribbon on ground -->
            <line x1="65" y1="125" :x2="wheelX" y2="125" stroke="#059669" stroke-width="5" />
            <!-- Wheel -->
            <g :transform="`rotate(${thetaTurns * 360} ${wheelX} ${125 - wheelR})`">
              <circle :cx="wheelX" :cy="125 - wheelR" :r="wheelR" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="3" />
              <line :x1="wheelX" :y1="125 - wheelR" :x2="wheelX" :y2="125" stroke="#e11d48" stroke-width="2.5" />
            </g>
            <circle :cx="wheelX" :cy="125 - wheelR" r="4" fill="var(--phys-svg-axis)" />
            <text x="220" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              {{ slipping ? '打滑空轉：輪胎轉很快，前進距離遠小於展開弧長！' : '純滾動：地面綠線長度 = 輪緣轉過的弧長 rθ' }}
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>

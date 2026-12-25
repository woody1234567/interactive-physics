<script setup lang="ts">
import { computeAcRms } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const vPeak = ref(170)
const resistanceOhm = ref(12)

const ac = computed(() => computeAcRms(vPeak.value, resistanceOhm.value))

const vPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const u = i / 120
    const y = Math.sin(u * 4 * Math.PI)
    pts.push(`${(42 + u * 365).toFixed(1)},${(70 - y * (vPeak.value / 320) * 46).toFixed(1)}`)
  }
  return pts.join(' ')
})

const pPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const u = i / 120
    const s = Math.sin(u * 4 * Math.PI)
    const pRatio = s * s // 0 to 1 of peak power
    pts.push(`${(42 + u * 365).toFixed(1)},${(178 - pRatio * 48).toFixed(1)}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            交流電波形與均方根功率室（RMS）
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整峰值電壓 V₀ 與負載電阻 R，對照瞬時正弦波、均方根線 V_rms 與雙倍頻脈動的瞬時功率 p(t)。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 為何 120 V 插座的峰值電壓其實衝上 170 V？
        </div>
        交流電的平均值是 0，但發熱功率 p(t) = v(t)²/R 卻永遠大於等於 0！因此我們定義能產生等效平均功率的<strong>均方根值 V_rms = V₀ / √2</strong>，平均功率恰好是峰值功率的一半。
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 425 198" class="w-full h-auto max-w-full select-none" aria-label="交流電壓與瞬時功率波形圖">
          <line x1="42" y1="70" x2="407" y2="70" stroke="var(--phys-svg-axis)" stroke-width="1" stroke-dasharray="3,3" />
          <line x1="42" :y1="70 - (ac.vRms / 320) * 46" x2="407" :y2="70 - (ac.vRms / 320) * 46" stroke="var(--phys-svg-emerald-text)" stroke-width="1.5" stroke-dasharray="5,4" />
          <polyline :points="vPath" fill="none" stroke-width="2.5" class="stroke-indigo-600 dark:stroke-indigo-400" />
          <text x="46" y="24" class="text-[10px] font-bold fill-indigo-700 dark:fill-indigo-300">V(t) 峰值 ±{{ vPeak }} V（綠虛線：V_rms = {{ ac.vRms.toFixed(1) }} V）</text>

          <!-- Instantaneous power -->
          <line x1="42" y1="178" x2="407" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.2" />
          <line x1="42" y1="154" x2="407" y2="154" stroke="var(--phys-svg-amber-text)" stroke-width="1.5" stroke-dasharray="5,4" />
          <polyline :points="pPath" fill="none" stroke-width="2.5" class="stroke-rose-500" />
          <text x="46" y="132" class="text-[10px] font-bold fill-rose-600 dark:fill-rose-400">p(t) 恆 ≥ 0（橘虛線：平均功率 P_avg = ½P₀ = {{ ac.avgPowerW.toFixed(0) }} W）</text>
        </svg>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div class="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>峰值電壓 V₀</span><span class="font-bold text-indigo-600">{{ vPeak }} V</span></div>
            <USlider v-model="vPeak" :min="50" :max="320" :step="5" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>負載電阻 R</span><span class="font-bold text-amber-600">{{ resistanceOhm }} Ω</span></div>
            <USlider v-model="resistanceOhm" :min="4" :max="100" :step="1" color="warning" @update:model-value="emit('complete')" />
          </div>
        </div>
        <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-center">
            <div class="text-[11px] text-emerald-800 dark:text-emerald-300">V_rms</div>
            <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-200">{{ ac.vRms.toFixed(1) }} V</div>
          </div>
          <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 p-3 text-center">
            <div class="text-[11px] text-indigo-700 dark:text-indigo-300">I_rms</div>
            <div class="text-lg font-extrabold text-indigo-800 dark:text-indigo-200">{{ ac.iRms.toFixed(2) }} A</div>
          </div>
          <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 p-3 text-center">
            <div class="text-[11px] text-amber-800 dark:text-amber-300">P_avg</div>
            <div class="text-lg font-extrabold text-amber-700 dark:text-amber-200">{{ ac.avgPowerW.toFixed(0) }} W</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

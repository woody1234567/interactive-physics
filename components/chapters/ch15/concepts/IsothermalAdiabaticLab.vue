<script setup lang="ts">
import { adiabaticCurvePoints, adiabaticFinalTemp, isothermCurvePoints } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const gasType = ref<'monatomic' | 'diatomic'>('monatomic')
const vRatio = ref(2.0)

const gamma = computed(() => (gasType.value === 'monatomic' ? 5 / 3 : 7 / 5))
const tInitial = 300
const tAdiabFinal = computed(() => adiabaticFinalTemp(tInitial, 1, vRatio.value, gamma.value))
const tAdiabComp = computed(() => adiabaticFinalTemp(tInitial, 1, 1 / vRatio.value, gamma.value))

const xOf = (v: number) => 46 + ((v - 10) / 30) * 356
const yOf = (p: number) => 176 - (Math.min(260, p) / 260) * 136

const isoPath = computed(() =>
  isothermCurvePoints(1, (200 * 10) / 8.31, 10, 10 * vRatio.value, 28)
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xOf(pt.v).toFixed(1)} ${yOf(pt.p).toFixed(1)}`)
    .join(' ')
)
const adiaPath = computed(() =>
  adiabaticCurvePoints(200, 10, 10, 10 * vRatio.value, gamma.value, 28)
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xOf(pt.v).toFixed(1)} ${yOf(pt.p).toFixed(1)}`)
    .join(' ')
)

function resetDefaults() {
  gasType.value = 'monatomic'
  vRatio.value = 2.0
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          等溫曲線 vs. 絕熱曲線（PV^γ = const）
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          同圖疊加比較兩條曲線的陡峭度，觀察絕熱膨脹降溫與絕熱壓縮飆溫（柴油引擎原理）。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 柴油引擎沒有火星塞，怎麼自己點燃燃料？
      </div>
      快速壓縮幾乎來不及散熱（絕熱 Q ≈ 0），外界作的功全部灌進氣體內能，溫度瞬間飆升到數百 °C！相反地，氣體從高壓噴罐快速膨脹出來時，耗用自己的內能作功，因此瓶身會冰手甚至結霜。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="gasType === 'monatomic' ? 'primary' : 'neutral'" :variant="gasType === 'monatomic' ? 'solid' : 'outline'" @click="gasType = 'monatomic'; emit('complete')">單原子 (γ = 5/3 ≈ 1.67)</UButton>
      <UButton size="xs" :color="gasType === 'diatomic' ? 'warning' : 'neutral'" :variant="gasType === 'diatomic' ? 'solid' : 'outline'" @click="gasType = 'diatomic'; emit('complete')">雙原子 (γ = 7/5 = 1.40)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="等溫與絕熱曲線疊加比較圖">
          <line x1="46" y1="176" x2="404" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line x1="46" y1="30" x2="46" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <path :d="isoPath" fill="none" stroke="var(--phys-svg-sky-text)" stroke-width="2.5" stroke-dasharray="6 4" />
          <path :d="adiaPath" fill="none" stroke="var(--phys-svg-rose-text)" stroke-width="3" />
          <text x="290" y="68" font-size="11" font-weight="700" fill="var(--phys-svg-sky-text)">等溫 (虛線：PV = const)</text>
          <text x="290" y="88" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">絕熱 (實線：較陡)</text>
          <text x="225" y="202" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">體積 V (L)</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">體積變化倍率</span>
            <span class="font-mono">{{ vRatio.toFixed(1) }}×</span>
          </div>
          <USlider v-model="vRatio" :min="1.5" :max="4.0" :step="0.1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-sky-50/70 p-3 border border-sky-200 dark:bg-sky-950/30 dark:border-sky-800/50">
            <div class="text-xs text-sky-700 dark:text-sky-300">從 300 K 絕熱膨脹</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-sky-800 dark:text-sky-200">{{ tAdiabFinal.toFixed(0) }} K</div>
          </div>
          <div class="rounded-xl bg-rose-50/70 p-3 border border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50">
            <div class="text-xs text-rose-700 dark:text-rose-300">從 300 K 絕熱壓縮</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-rose-700 dark:text-rose-300">{{ tAdiabComp.toFixed(0) }} K</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

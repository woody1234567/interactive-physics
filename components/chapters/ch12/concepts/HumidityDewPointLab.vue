<script setup lang="ts">
import { dewPointC, relativeHumidityPct, waterSaturationVaporPressurePa } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const airTempC = ref(32)
const partialKpa = ref(2.0)

const pSatKpa = computed(() => waterSaturationVaporPressurePa(airTempC.value) / 1000)
const rh = computed(() => relativeHumidityPct(partialKpa.value * 1000, airTempC.value))
const dewC = computed(() => dewPointC(partialKpa.value * 1000))
const condensing = computed(() => partialKpa.value >= pSatKpa.value)

const xOf = (c: number) => 46 + (c / 45) * 364
const yOf = (kpa: number) => 178 - (Math.min(10, kpa) / 10) * 140

const satCurve = computed(() => {
  const pts: string[] = []
  for (let c = 0; c <= 45; c += 1) {
    const kpa = waterSaturationVaporPressurePa(c) / 1000
    pts.push(`${c === 0 ? 'M' : 'L'} ${xOf(c).toFixed(1)} ${yOf(kpa).toFixed(1)}`)
  }
  return pts.join(' ')
})

function resetDefaults() {
  airTempC.value = 32
  partialKpa.value = 2.0
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          相對濕度 %RH 與露點判定模擬器
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          同時拖曳氣溫與水氣分壓 P_v，觀察冷卻過程中何時碰到飽和曲線並結露起霧。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 空氣裡水氣沒變多，為什麼傍晚變涼就會起霧結露？
      </div>
      <strong>相對濕度 %RH = (P_v / P_eq(T)) × 100%</strong>。分子是實際水氣分壓，分母是該溫度能容納的上限。只要入夜氣溫降低至<strong>露點（Dew Point）</strong>，分母掉到等於分子，空氣立刻達 100% 飽和，多餘水氣便凝結成露水與白霧！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="水氣飽和蒸氣壓與露點位置圖">
          <line x1="46" y1="178" x2="410" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line x1="46" y1="30" x2="46" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <g v-for="t in [0, 10, 20, 30, 40]" :key="t">
            <text :x="xOf(t)" y="193" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">{{ t }}</text>
          </g>
          <text x="228" y="208" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">氣溫 T (°C)</text>
          <text x="40" y="34" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">kPa</text>

          <path :d="satCurve" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />
          <!-- Horizontal cooling line to dew point -->
          <line :x1="xOf(Math.max(0, dewC))" :y1="yOf(partialKpa)" :x2="xOf(airTempC)" :y2="yOf(partialKpa)" stroke="var(--phys-svg-amber-text)" stroke-dasharray="4 3" stroke-width="1.8" />
          <!-- Dew point dot -->
          <circle v-if="dewC >= 0 && dewC <= 45" :cx="xOf(dewC)" :cy="yOf(partialKpa)" r="5" fill="var(--phys-svg-amber-text)" />
          <!-- Current state dot -->
          <circle :cx="xOf(airTempC)" :cy="yOf(partialKpa)" r="7" :fill="condensing ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-emerald-text)'" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text :x="Math.min(350, Math.max(100, xOf(airTempC)))" :y="Math.max(22, yOf(partialKpa) - 12)" text-anchor="middle" font-size="11" font-weight="700" :fill="condensing ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-emerald-text)'">
            {{ condensing ? '已飽和結露！' : `RH = ${rh.toFixed(0)}%` }}
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">目前氣溫 T</span>
            <span class="font-mono">{{ airTempC }} °C</span>
          </div>
          <USlider v-model="airTempC" :min="0" :max="42" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">實際水氣分壓 P_v</span>
            <span class="font-mono">{{ partialKpa.toFixed(2) }} kPa</span>
          </div>
          <USlider v-model="partialKpa" :min="0.5" :max="6.0" :step="0.1" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">相對濕度 %RH</div>
            <div class="mt-0.5 text-base font-bold font-mono" :class="condensing ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-300'">
              {{ Math.min(100, rh).toFixed(1) }}%
            </div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">露點溫度</div>
            <div class="mt-0.5 text-base font-bold font-mono text-amber-700 dark:text-amber-300">{{ dewC.toFixed(1) }} °C</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

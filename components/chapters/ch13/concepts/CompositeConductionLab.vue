<script setup lang="ts">
import { layeredConduction, formatSci } from '~/utils/ch13Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const insulThickCm = ref(7.6)
const tHot = ref(25)
const tCold = ref(4)

const composite = computed(() =>
  layeredConduction(
    [
      { k: 0.08, L: 0.019 }, // plywood 1.9 cm
      { k: 0.03, L: insulThickCm.value / 100 }
    ],
    35,
    tHot.value,
    tCold.value
  )
)

const barePlywood = computed(() => layeredConduction([{ k: 0.08, L: 0.019 }], 35, tHot.value, tCold.value))
const tInterface = computed(() => composite.value.interfaceTemps[0] ?? tCold.value)
const lossRatio = computed(() =>
  composite.value.powerW > 0 ? barePlywood.value.powerW / composite.value.powerW : 1
)

const xIf = computed(() => 64 + (1.9 / (1.9 + insulThickCm.value)) * 316)
const yOfT = (t: number) => 176 - ((t - tCold.value) / Math.max(1, tHot.value - tCold.value)) * 124

function resetDefaults() {
  insulThickCm.value = 7.6
  tHot.value = 25
  tCold.value = 4
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          複合牆穩態溫度分布與隔熱倍率
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整隔熱棉厚度，觀察交界面溫度如何大幅偏向導熱較快的夾板那一側。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 夾板加上隔熱棉後，熱損為何驟降將近 12 倍？
      </div>
      兩層串聯牆在穩態下「通過每一層的熱功率 P 相同」，但熱阻較大的那一層會承擔絕大部分溫差！因此牆內溫度分布不再是單一直線，而是呈現<strong>分段折線</strong>——這也是冰箱冷排一旦結霜，製冷效率就嚴重下跌的根本原因。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 218" class="h-auto w-full max-w-full select-none" role="img" aria-label="雙層複合牆折線溫度分布圖">
          <!-- Layer background regions -->
          <rect x="64" y="46" :width="xIf - 64" height="130" fill="var(--phys-svg-area-amber)" opacity="0.55" />
          <rect :x="xIf" y="46" :width="380 - xIf" height="130" fill="var(--phys-svg-area-indigo)" opacity="0.55" />
          <line :x1="xIf" y1="46" :x2="xIf" y2="176" stroke="var(--phys-svg-axis)" stroke-dasharray="4 3" stroke-width="1.5" />

          <!-- Axes -->
          <line x1="64" y1="176" x2="380" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line x1="64" y1="46" x2="64" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />

          <!-- Temperature piecewise line -->
          <polyline
            :points="`64,${yOfT(tHot).toFixed(1)} ${xIf.toFixed(1)},${yOfT(tInterface).toFixed(1)} 380,${yOfT(tCold).toFixed(1)}`"
            fill="none"
            stroke="var(--phys-svg-rose-text)"
            stroke-width="3"
          />
          <circle :cx="xIf" :cy="yOfT(tInterface)" r="6" fill="var(--phys-svg-rose-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />

          <!-- Labels -->
          <text x="58" :y="yOfT(tHot) + 4" text-anchor="end" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">{{ tHot }}°C</text>
          <text x="386" :y="yOfT(tCold) + 4" font-size="10" font-weight="700" fill="var(--phys-svg-sky-text)">{{ tCold }}°C</text>
          <text :x="xIf" :y="Math.max(36, yOfT(tInterface) - 10)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">
            介面 {{ tInterface.toFixed(1) }}°C
          </text>
          <text :x="(64 + xIf) / 2" y="194" text-anchor="middle" font-size="10" fill="var(--phys-svg-amber-text)">夾板</text>
          <text :x="(xIf + 380) / 2" y="194" text-anchor="middle" font-size="10" fill="var(--phys-svg-indigo-text)">隔熱棉 {{ insulThickCm.toFixed(1) }} cm</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">隔熱棉厚度 L₂ (k = 0.030)</span>
            <span class="font-mono">{{ insulThickCm.toFixed(1) }} cm</span>
          </div>
          <USlider v-model="insulThickCm" :min="0.5" :max="15" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500">有隔熱每小時散熱 (35 m²)</div>
            <div class="mt-0.5 text-base font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ formatSci(composite.heatPerHourJ, 2) }} J</div>
          </div>
          <div class="rounded-xl bg-rose-50/70 p-3 border border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50">
            <div class="text-xs text-rose-700 dark:text-rose-300">移除隔熱棉熱損倍率</div>
            <div class="mt-0.5 text-base font-bold font-mono text-rose-600 dark:text-rose-400">{{ lossRatio.toFixed(1) }}×</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

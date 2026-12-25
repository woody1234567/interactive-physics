<script setup lang="ts">
import { carnotEfficiency, naiveCelsiusEfficiency } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const tHotC = ref(25)
const tColdC = ref(7)

const tHotK = computed(() => tHotC.value + 273.15)
const tColdK = computed(() => tColdC.value + 273.15)
const effK = computed(() => carnotEfficiency(tHotK.value, tColdK.value))
const naiveC = computed(() => naiveCelsiusEfficiency(tHotC.value, tColdC.value))

// Compare raising TH by 50 K vs lowering TC by 50 K (when valid)
const effRaiseH = computed(() => carnotEfficiency(tHotK.value + 50, tColdK.value))
const effLowerC = computed(() => carnotEfficiency(tHotK.value, Math.max(10, tColdK.value - 50)))

function applyPreset(h: number, c: number) {
  tHotC.value = h
  tColdC.value = c
  emit('complete')
}

function resetDefaults() {
  applyPreset(25, 7)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          卡諾熱機理論上限：e_Carnot = 1 − T_C / T_H
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          即時比較正確克氏溫標 K 計算與誤代攝氏 °C 的離譜偏差，並驗證降低 T_C 更能提升效率。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 海洋溫差發電有 18 °C 溫差，為何最高效率只有 6%？
      </div>
      <strong>千萬別把攝氏 °C 直接代入卡諾公式！</strong>25 °C 與 7 °C 換算成克氏溫標是 298.2 K 與 280.2 K，比例高達 0.94，所以理論最高效率只有 <strong>6.0%</strong>，若誤代攝氏會荒謬地算出 72%！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(25, 7)">海洋溫差 OTEC (6.0%)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(232, 50)">地熱發電廠 (36.0%)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(527, 27)">燃煤蒸汽機 (62.5%)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">高溫熱庫 T_H</span>
            <span class="font-mono">{{ tHotC }} °C ({{ tHotK.toFixed(1) }} K)</span>
          </div>
          <USlider v-model="tHotC" :min="20" :max="600" :step="5" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">低溫熱庫 T_C</span>
            <span class="font-mono">{{ tColdC }} °C ({{ tColdK.toFixed(1) }} K)</span>
          </div>
          <USlider v-model="tColdC" :min="-50" :max="200" :step="5" color="primary" @update:model-value="emit('complete')" />
        </label>
      </div>

      <div class="min-w-0 lg:col-span-6 grid grid-cols-2 gap-3">
        <div class="rounded-xl bg-emerald-50/70 p-3.5 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50">
          <div class="text-xs text-emerald-700 dark:text-emerald-300">正確卡諾上限 (用 K)</div>
          <div class="mt-1 text-2xl font-extrabold font-mono text-emerald-800 dark:text-emerald-200">{{ (effK * 100).toFixed(1) }}%</div>
        </div>
        <div class="rounded-xl bg-rose-50/70 p-3.5 border border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50">
          <div class="text-xs text-rose-700 dark:text-rose-300">錯誤示範 (誤用 °C)</div>
          <div class="mt-1 text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300">{{ (naiveC * 100).toFixed(1) }}%</div>
        </div>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs">
          提高 T_H +50 K → <strong class="font-mono">{{ (effRaiseH * 100).toFixed(1) }}%</strong>
        </div>
        <div class="rounded-xl bg-indigo-50/70 p-3 border border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-800/50 text-xs">
          降低 T_C −50 K → <strong class="font-mono text-indigo-700 dark:text-indigo-300">{{ (effLowerC * 100).toFixed(1) }}%</strong>（更有效！）
        </div>
      </div>
    </div>
  </section>
</template>

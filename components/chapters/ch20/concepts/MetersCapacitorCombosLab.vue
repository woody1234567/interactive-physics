<script setup lang="ts">
import { computeCapacitorCombos } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const c1 = ref(4)
const c2 = ref(12)
const voltageV = ref(20)
const capMode = ref<'series' | 'parallel'>('series')

const combos = computed(() => computeCapacitorCombos(c1.value, c2.value))
const cEq = computed(() => (capMode.value === 'series' ? combos.value.seriesUf : combos.value.parallelUf))
const q1uC = computed(() => (capMode.value === 'series' ? cEq.value * voltageV.value : c1.value * voltageV.value))
const q2uC = computed(() => (capMode.value === 'series' ? cEq.value * voltageV.value : c2.value * voltageV.value))
const v1 = computed(() => (capMode.value === 'series' ? q1uC.value / c1.value : voltageV.value))
const v2 = computed(() => (capMode.value === 'series' ? q2uC.value / c2.value : voltageV.value))
const energyMj = computed(() => 0.5 * cEq.value * 1e-6 * voltageV.value * voltageV.value * 1e3)
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          電表量測原則與電容串並聯對照室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          牢記安培計串聯低阻、伏特計並聯高阻，並體驗電容串並聯與電阻剛好相反的計算規則。
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 text-xs sm:text-sm space-y-1">
          <div class="font-bold text-emerald-800 dark:text-emerald-200">安培計（Ammeter）— 必須串聯</div>
          <p class="text-slate-700 dark:text-slate-300">切開導線串入電路讓待測電流直接穿過；內阻必須<strong>極低</strong>，以免額外增加電阻降低原電流。</p>
        </div>
        <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/50 dark:bg-indigo-950/25 p-4 text-xs sm:text-sm space-y-1">
          <div class="font-bold text-indigo-800 dark:text-indigo-200">伏特計（Voltmeter）— 必須並聯</div>
          <p class="text-slate-700 dark:text-slate-300">跨接於待測元件兩端量測電位差；內阻必須<strong>極高</strong>，以免分走過多電流影響原電路。</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="capMode === 'series' ? 'success' : 'neutral'" :variant="capMode === 'series' ? 'solid' : 'outline'" @click="capMode = 'series'; emit('complete')">
          電容串聯（等電荷，1/C_S = 1/C₁ + 1/C₂）
        </UButton>
        <UButton size="xs" :color="capMode === 'parallel' ? 'success' : 'neutral'" :variant="capMode === 'parallel' ? 'solid' : 'outline'" @click="capMode = 'parallel'; emit('complete')">
          電容並聯（等電壓，C_P = C₁ + C₂）
        </UButton>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-center">
          <div class="text-[11px] text-emerald-800 dark:text-emerald-300">等效電容</div>
          <div class="text-xl font-extrabold text-emerald-700 dark:text-emerald-200">{{ cEq.toFixed(2) }} μF</div>
        </div>
        <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 p-3 text-center">
          <div class="text-[11px] text-indigo-700 dark:text-indigo-300">C₁ 電荷 / 電壓</div>
          <div class="text-sm font-extrabold text-indigo-800 dark:text-indigo-200">{{ q1uC.toFixed(0) }} μC / {{ v1.toFixed(1) }} V</div>
        </div>
        <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 p-3 text-center">
          <div class="text-[11px] text-amber-800 dark:text-amber-300">C₂ 電荷 / 電壓</div>
          <div class="text-sm font-extrabold text-amber-700 dark:text-amber-200">{{ q2uC.toFixed(0) }} μC / {{ v2.toFixed(1) }} V</div>
        </div>
        <div class="rounded-xl bg-rose-50/70 dark:bg-rose-950/35 p-3 text-center">
          <div class="text-[11px] text-rose-700 dark:text-rose-300">總儲存能量</div>
          <div class="text-xl font-extrabold text-rose-700 dark:text-rose-300">{{ energyMj.toFixed(2) }} mJ</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>電容 C₁</span><span class="font-bold">{{ c1 }} μF</span></div>
          <USlider v-model="c1" :min="1" :max="20" :step="1" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>電容 C₂</span><span class="font-bold">{{ c2 }} μF</span></div>
          <USlider v-model="c2" :min="1" :max="20" :step="1" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>電源 V</span><span class="font-bold">{{ voltageV }} V</span></div>
          <USlider v-model="voltageV" :min="5" :max="40" :step="1" color="success" @update:model-value="emit('complete')" />
        </div>
      </div>
    </section>
  </div>
</template>

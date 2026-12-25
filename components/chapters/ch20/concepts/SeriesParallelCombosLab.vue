<script setup lang="ts">
import { computeComboSeriesParallel } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const voltageV = ref(24)
const r1 = ref(4)
const r2 = ref(6)
const r3 = ref(12)
const stage = ref<1 | 2 | 3>(1)

const res = computed(() => computeComboSeriesParallel(voltageV.value, r1.value, r2.value, r3.value))
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            串並聯混合網路逐步化簡室：R₁ + (R₂ ∥ R₃)
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            點擊三個化簡階段，學會從最內層合併為單一等效電阻，再回推每個元件的電流與壓降。
          </p>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="stage === 1 ? 'warning' : 'neutral'" :variant="stage === 1 ? 'solid' : 'outline'" @click="stage = 1; emit('complete')">階段 1：原始複合網路</UButton>
        <UButton size="xs" :color="stage === 2 ? 'warning' : 'neutral'" :variant="stage === 2 ? 'solid' : 'outline'" @click="stage = 2; emit('complete')">階段 2：合併 R₂∥R₃ = {{ res.r23.toFixed(2) }} Ω</UButton>
        <UButton size="xs" :color="stage === 3 ? 'warning' : 'neutral'" :variant="stage === 3 ? 'solid' : 'outline'" @click="stage = 3; emit('complete')">階段 3：總等效 R_eq = {{ res.rEq.toFixed(2) }} Ω</UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 430 165" class="w-full h-auto max-w-full select-none" aria-label="串並聯逐步化簡電路圖">
          <!-- Outer loop -->
          <rect x="42" y="38" width="346" height="96" rx="6" fill="none" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <!-- Battery on left -->
          <rect x="30" y="66" width="24" height="40" class="fill-slate-50 dark:fill-slate-800" />
          <line x1="32" y1="78" x2="52" y2="78" class="stroke-rose-500" stroke-width="3.5" />
          <line x1="36" y1="90" x2="48" y2="90" class="stroke-indigo-600" stroke-width="2.5" />
          <text x="24" y="88" text-anchor="end" class="text-[11px] font-bold fill-rose-600">{{ voltageV }}V</text>

          <g v-if="stage <= 2">
            <!-- R1 box -->
            <rect x="115" y="24" width="66" height="28" rx="6" class="fill-indigo-100 stroke-indigo-600 dark:fill-indigo-950/60" stroke-width="2" />
            <text x="148" y="42" text-anchor="middle" class="text-[11px] font-bold fill-indigo-800 dark:fill-indigo-200">R₁ {{ r1 }}Ω</text>
            <text x="148" y="16" text-anchor="middle" class="text-[10px] fill-slate-500">V₁={{ res.v1.toFixed(1) }}V</text>
          </g>

          <g v-if="stage === 1">
            <!-- Parallel R2 || R3 -->
            <rect x="248" y="24" width="70" height="28" rx="6" class="fill-amber-100 stroke-amber-600 dark:fill-amber-950/60" stroke-width="2" />
            <text x="283" y="42" text-anchor="middle" class="text-[11px] font-bold fill-amber-800 dark:fill-amber-200">R₂ {{ r2 }}Ω</text>
            <line x1="225" y1="38" x2="225" y2="92" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <line x1="341" y1="38" x2="341" y2="92" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <line x1="225" y1="92" x2="341" y2="92" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <rect x="248" y="78" width="70" height="28" rx="6" class="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60" stroke-width="2" />
            <text x="283" y="96" text-anchor="middle" class="text-[11px] font-bold fill-emerald-800 dark:fill-emerald-200">R₃ {{ r3 }}Ω</text>
            <text x="283" y="122" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">I₂={{ res.i2.toFixed(2) }}A · I₃={{ res.i3.toFixed(2) }}A</text>
          </g>

          <g v-else-if="stage === 2">
            <rect x="240" y="24" width="90" height="28" rx="6" class="fill-amber-100 stroke-amber-600 dark:fill-amber-950/60" stroke-width="2" />
            <text x="285" y="42" text-anchor="middle" class="text-[11px] font-bold fill-amber-800 dark:fill-amber-200">R₂₃ {{ res.r23.toFixed(2) }}Ω</text>
            <text x="285" y="16" text-anchor="middle" class="text-[10px] fill-slate-500">V₂₃={{ res.v23.toFixed(1) }}V</text>
          </g>

          <g v-else>
            <rect x="170" y="24" width="110" height="28" rx="6" class="fill-rose-100 stroke-rose-600 dark:fill-rose-950/60" stroke-width="2" />
            <text x="225" y="42" text-anchor="middle" class="text-[11px] font-bold fill-rose-800 dark:fill-rose-200">R_eq {{ res.rEq.toFixed(2) }}Ω</text>
          </g>

          <text x="215" y="155" text-anchor="middle" class="text-[11px] font-bold fill-indigo-700 dark:fill-indigo-300">
            電源總電流 I_total = {{ res.iTotal.toFixed(2) }} A（V₁ = {{ res.v1.toFixed(1) }} V，V₂₃ = {{ res.v23.toFixed(1) }} V）
          </text>
        </svg>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>R₁</span><span class="font-bold text-indigo-600">{{ r1 }} Ω</span></div>
          <USlider v-model="r1" :min="1" :max="20" :step="1" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>R₂</span><span class="font-bold text-amber-600">{{ r2 }} Ω</span></div>
          <USlider v-model="r2" :min="1" :max="24" :step="1" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>R₃</span><span class="font-bold text-emerald-600">{{ r3 }} Ω</span></div>
          <USlider v-model="r3" :min="1" :max="24" :step="1" color="success" @update:model-value="emit('complete')" />
        </div>
      </div>
    </section>
  </div>
</template>

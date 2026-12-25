<script setup lang="ts">
import { computeParallelResistors } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const voltageV = ref(12)
const r1 = ref(6)
const r2 = ref(12)
const r3 = ref(24)
const on1 = ref(true)
const on2 = ref(true)
const on3 = ref(false)

const res = computed(() =>
  computeParallelResistors(voltageV.value, [
    on1.value ? r1.value : null,
    on2.value ? r2.value : null,
    on3.value ? r3.value : null
  ])
)
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            並聯電路與分流室：多開一台電器，總電阻反而變小
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換各支路開關與電阻值，驗證 1/R_P = Σ(1/Rᵢ) 恆小於最小支路且總電流同步上升。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 為何延長線插太多電器會跳電？
        </div>
        家中插座採並聯設計讓每台電器都能獲得滿額電壓；每多開一台就多開一條讓電流通過的閘道，<strong>等效總電阻不升反降</strong>，總電流隨之攀升，一旦超過斷路器安全上限就會跳電保護！
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 p-3 text-center">
          <div class="text-[11px] text-amber-800 dark:text-amber-300">等效總電阻 R_P</div>
          <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">{{ Number.isFinite(res.rEq) ? `${res.rEq.toFixed(2)} Ω` : '∞（全斷）' }}</div>
        </div>
        <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 p-3 text-center">
          <div class="text-[11px] text-indigo-700 dark:text-indigo-300">總電流 I_total</div>
          <div class="text-2xl font-extrabold text-indigo-800 dark:text-indigo-200">{{ res.totalCurrentA.toFixed(2) }} A</div>
        </div>
        <div class="rounded-xl bg-rose-50/70 dark:bg-rose-950/35 p-3 text-center">
          <div class="text-[11px] text-rose-700 dark:text-rose-300">總輸出功率 P</div>
          <div class="text-2xl font-extrabold text-rose-700 dark:text-rose-300">{{ res.totalPowerW.toFixed(1) }} W</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-indigo-600 dark:text-indigo-400">支路 1（{{ r1 }} Ω）</span>
            <UButton size="xs" :color="on1 ? 'success' : 'neutral'" variant="soft" @click="on1 = !on1; emit('complete')">{{ on1 ? '導通' : '關閉' }}</UButton>
          </div>
          <USlider v-model="r1" :min="2" :max="40" :step="1" color="primary" @update:model-value="emit('complete')" />
          <div class="text-xs text-slate-600 dark:text-slate-300">I₁ = <strong>{{ res.currents[0].toFixed(2) }} A</strong></div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-amber-600 dark:text-amber-400">支路 2（{{ r2 }} Ω）</span>
            <UButton size="xs" :color="on2 ? 'success' : 'neutral'" variant="soft" @click="on2 = !on2; emit('complete')">{{ on2 ? '導通' : '關閉' }}</UButton>
          </div>
          <USlider v-model="r2" :min="2" :max="40" :step="1" color="warning" @update:model-value="emit('complete')" />
          <div class="text-xs text-slate-600 dark:text-slate-300">I₂ = <strong>{{ res.currents[1].toFixed(2) }} A</strong></div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">支路 3（{{ r3 }} Ω）</span>
            <UButton size="xs" :color="on3 ? 'success' : 'neutral'" variant="soft" @click="on3 = !on3; emit('complete')">{{ on3 ? '導通' : '關閉' }}</UButton>
          </div>
          <USlider v-model="r3" :min="2" :max="40" :step="1" color="success" @update:model-value="emit('complete')" />
          <div class="text-xs text-slate-600 dark:text-slate-300">I₃ = <strong>{{ res.currents[2].toFixed(2) }} A</strong></div>
        </div>
      </div>
    </section>
  </div>
</template>

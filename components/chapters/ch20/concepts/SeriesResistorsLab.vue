<script setup lang="ts">
import { computeSeriesResistors } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const voltageV = ref(24)
const r1 = ref(10)
const r2 = ref(20)
const r3 = ref(30)

const res = computed(() => computeSeriesResistors(voltageV.value, [r1.value, r2.value, r3.value]))

function resetDefaults() {
  voltageV.value = 24
  r1.value = 10
  r2.value = 20
  r3.value = 30
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            串聯電路與分壓室：等電流與壓降比例分配
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整電源與三顆串聯電阻，驗證 R_S = R₁+R₂+R₃ 且 V₁+V₂+V₃ 恆等於總電壓。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 舊式聖誕燈串一顆燒掉整串全黑
        </div>
        串聯電路只有一條單行道，因此<strong>每顆電阻流過的電流完全相同</strong>；電阻越大的元件會吃掉越多電壓（Vᵢ = IRᵢ）與越多功率（Pᵢ = I²Rᵢ）！
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 p-3 text-center">
          <div class="text-[11px] text-amber-800 dark:text-amber-300">等效總電阻 R_S</div>
          <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">{{ res.rEq }} Ω</div>
        </div>
        <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 p-3 text-center">
          <div class="text-[11px] text-indigo-700 dark:text-indigo-300">串聯總電流 I</div>
          <div class="text-2xl font-extrabold text-indigo-800 dark:text-indigo-200">{{ res.currentA.toFixed(2) }} A</div>
        </div>
        <div class="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-center">
          <div class="text-[11px] text-emerald-800 dark:text-emerald-300">總輸出功率 P</div>
          <div class="text-2xl font-extrabold text-emerald-700 dark:text-emerald-200">{{ res.totalPowerW.toFixed(1) }} W</div>
        </div>
      </div>

      <!-- Visual voltage divider bar -->
      <div class="space-y-2">
        <div class="text-xs font-semibold text-slate-700 dark:text-slate-300">總電壓 {{ voltageV }} V 的分壓比例條</div>
        <div class="flex h-10 w-full overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-white">
          <div class="flex items-center justify-center bg-indigo-600 transition-all" :style="{ width: `${(res.drops[0] / voltageV) * 100}%` }">
            V₁ {{ res.drops[0].toFixed(1) }}V
          </div>
          <div class="flex items-center justify-center bg-amber-500 transition-all" :style="{ width: `${(res.drops[1] / voltageV) * 100}%` }">
            V₂ {{ res.drops[1].toFixed(1) }}V
          </div>
          <div class="flex items-center justify-center bg-emerald-600 transition-all" :style="{ width: `${(res.drops[2] / voltageV) * 100}%` }">
            V₃ {{ res.drops[2].toFixed(1) }}V
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>電源 V</span><span class="font-bold">{{ voltageV }} V</span></div>
          <USlider v-model="voltageV" :min="6" :max="48" :step="1" color="neutral" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>R₁（{{ res.powers[0].toFixed(1) }} W）</span><span class="font-bold text-indigo-600">{{ r1 }} Ω</span></div>
          <USlider v-model="r1" :min="2" :max="50" :step="1" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>R₂（{{ res.powers[1].toFixed(1) }} W）</span><span class="font-bold text-amber-600">{{ r2 }} Ω</span></div>
          <USlider v-model="r2" :min="2" :max="50" :step="1" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>R₃（{{ res.powers[2].toFixed(1) }} W）</span><span class="font-bold text-emerald-600">{{ r3 }} Ω</span></div>
          <USlider v-model="r3" :min="2" :max="50" :step="1" color="success" @update:model-value="emit('complete')" />
        </div>
      </div>
    </section>
  </div>
</template>

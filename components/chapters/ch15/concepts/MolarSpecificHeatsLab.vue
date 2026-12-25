<script setup lang="ts">
import { molarHeatCapacities } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const gasType = ref<'monatomic' | 'diatomic'>('monatomic')
const deltaTK = ref(50)

const caps = computed(() => molarHeatCapacities(gasType.value))
const qV = computed(() => caps.value.cV * deltaTK.value)
const qP = computed(() => caps.value.cP * deltaTK.value)
const work = computed(() => qP.value - qV.value)

function resetDefaults() {
  gasType.value = 'monatomic'
  deltaTK.value = 50
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          莫耳比熱容對照：C_P − C_V = R
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較 1 mol 氣體在等容與等壓下升溫同樣 ΔT 所需的熱量分流，理解 γ = C_P / C_V。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 鎖住活塞還是讓它自由膨脹，哪一種升溫比較快？
      </div>
      鎖住活塞（等容）時，你輸入的每一焦耳熱量都 100% 變成氣體內能升溫；讓活塞自由上升（等壓）時，你得額外多付一份「推動活塞對外作功 W = nRΔT」的學費！這就是為什麼永遠有 <strong>C_P − C_V = R</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="gasType === 'monatomic' ? 'primary' : 'neutral'" :variant="gasType === 'monatomic' ? 'solid' : 'outline'" @click="gasType = 'monatomic'; emit('complete')">單原子 (He, Ar)</UButton>
      <UButton size="xs" :color="gasType === 'diatomic' ? 'warning' : 'neutral'" :variant="gasType === 'diatomic' ? 'solid' : 'outline'" @click="gasType = 'diatomic'; emit('complete')">雙原子 (N₂, O₂)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">1 mol 氣體目標溫升 ΔT</span>
            <span class="font-mono">{{ deltaTK }} K</span>
          </div>
          <USlider v-model="deltaTK" :min="10" :max="150" :step="10" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
          <div class="rounded-lg bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">C_V</div>
            <div class="font-bold font-mono">{{ caps.cV.toFixed(1) }}</div>
          </div>
          <div class="rounded-lg bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">C_P</div>
            <div class="font-bold font-mono">{{ caps.cP.toFixed(1) }}</div>
          </div>
          <div class="rounded-lg bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">γ = C_P/C_V</div>
            <div class="font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ caps.gamma.toFixed(2) }}</div>
          </div>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-xl bg-indigo-50/70 p-4 border border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-800/50">
          <div class="text-xs text-indigo-700 dark:text-indigo-300">等容所需 Q_V (= ΔU)</div>
          <div class="mt-1 text-xl font-extrabold font-mono">{{ qV.toFixed(0) }} J</div>
        </div>
        <div class="rounded-xl bg-amber-50/70 p-4 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800/50">
          <div class="text-xs text-amber-800 dark:text-amber-300">等壓所需 Q_P (= ΔU + W)</div>
          <div class="mt-1 text-xl font-extrabold font-mono">{{ qP.toFixed(0) }} J</div>
          <div class="text-xs text-amber-700 dark:text-amber-400 mt-1">多出的作功 W = {{ work.toFixed(0) }} J</div>
        </div>
      </div>
    </div>
  </section>
</template>

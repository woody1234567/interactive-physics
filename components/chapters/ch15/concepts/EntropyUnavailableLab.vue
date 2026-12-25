<script setup lang="ts">
import { heatTransferUniverseEntropy, unavailableWork } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const qJ = ref(1200)
const tHotK = ref(650)
const tColdK = ref(350)
const t0K = ref(150)

const s = computed(() => heatTransferUniverseEntropy(qJ.value, tHotK.value, tColdK.value))
const wLost = computed(() => unavailableWork(t0K.value, s.value.dSUniv))

function resetDefaults() {
  qJ.value = 1200
  tHotK.value = 650
  tColdK.value = 350
  t0K.value = 150
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          宇宙熵增與不可用能量：W_unavail = T₀ ΔS_univ
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          量化熱量自發從高溫端流到低溫端後，總能量沒少卻永久損失掉的作功能力。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 1200 J 經銅棒流掉，一焦耳都沒少，我們到底損失了什麼？
      </div>
      因為低溫端分母較小（350 K &lt; 650 K），冷庫增加的熵 +3.43 J/K 永遠大於熱庫減少的熵 −1.85 J/K，淨結果是 <strong>宇宙總熵增加 +1.58 J/K</strong>。如果最低溫環境是 150 K，這代表我們永久損失了 <strong>237 J</strong> 本來可以轉成機械功的可用能量！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">高溫熱庫 T_H</span>
            <span class="font-mono">{{ tHotK }} K</span>
          </div>
          <USlider v-model="tHotK" :min="400" :max="900" :step="10" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">低溫熱庫 T_C</span>
            <span class="font-mono">{{ tColdK }} K</span>
          </div>
          <USlider v-model="tColdK" :min="200" :max="550" :step="10" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-emerald-700 dark:text-emerald-300">傳遞熱量 Q</span>
            <span class="font-mono">{{ qJ }} J</span>
          </div>
          <USlider v-model="qJ" :min="200" :max="2400" :step="100" color="success" @update:model-value="emit('complete')" />
        </label>
      </div>

      <div class="min-w-0 lg:col-span-6 grid grid-cols-2 gap-3">
        <div class="rounded-xl bg-rose-50/70 p-3 border border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50">
          <div class="text-xs text-rose-700 dark:text-rose-300">ΔS_H = −Q / T_H</div>
          <div class="mt-0.5 text-lg font-bold font-mono">{{ s.dSHot.toFixed(2) }} J/K</div>
        </div>
        <div class="rounded-xl bg-sky-50/70 p-3 border border-sky-200 dark:bg-sky-950/30 dark:border-sky-800/50">
          <div class="text-xs text-sky-700 dark:text-sky-300">ΔS_C = +Q / T_C</div>
          <div class="mt-0.5 text-lg font-bold font-mono">+{{ s.dSCold.toFixed(2) }} J/K</div>
        </div>
        <div class="rounded-xl bg-emerald-50/70 p-3 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50">
          <div class="text-xs text-emerald-700 dark:text-emerald-300">宇宙總熵增 ΔS_univ</div>
          <div class="mt-0.5 text-lg font-bold font-mono">+{{ s.dSUniv.toFixed(2) }} J/K</div>
        </div>
        <div class="rounded-xl bg-amber-50/70 p-3 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800/50">
          <div class="text-xs text-amber-800 dark:text-amber-300">不可用功 (T₀ = {{ t0K }} K)</div>
          <div class="mt-0.5 text-lg font-bold font-mono">{{ wLost.toFixed(0) }} J</div>
        </div>
      </div>
    </div>
  </section>
</template>

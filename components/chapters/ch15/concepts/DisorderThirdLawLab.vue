<script setup lang="ts">
import { L_FUSION_WATER, L_VAPOR_WATER, phaseChangeEntropy } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const massKg = ref(2.3)
const phaseType = ref<'melt' | 'boil'>('melt')
const coolingSteps = ref(1)

const dS = computed(() =>
  phaseType.value === 'melt'
    ? phaseChangeEntropy(massKg.value, L_FUSION_WATER, 273)
    : phaseChangeEntropy(massKg.value, L_VAPOR_WATER, 373)
)
const tempAtStep = computed(() => 300 * Math.pow(0.5, coolingSteps.value))

function resetDefaults() {
  massKg.value = 2.3
  phaseType.value = 'melt'
  coolingSteps.value = 1
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          有序與無序、相變熵增與熱力學第三定律
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          計算冰熔化與水沸騰的熵增加，並模擬每次「溫度減半」永遠無法抵達 0 K 的第三定律。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼融化與冷熱混合是單行道？又為什麼永遠到不了 0 K？
      </div>
      從整齊的冰晶格 → 流動的液態水 → 四處亂竄的水蒸氣，無序度與熵一步步飆升，畫出物理的<strong>時間之箭</strong>。而<strong>熱力學第三定律</strong>宣告：即使我們每次把絕對溫度砍半，有限步驟後永遠只能無限逼近 0 K！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="phaseType === 'melt' ? 'primary' : 'neutral'" :variant="phaseType === 'melt' ? 'solid' : 'outline'" @click="phaseType = 'melt'; emit('complete')">冰 → 水 (273 K)</UButton>
          <UButton size="xs" :color="phaseType === 'boil' ? 'warning' : 'neutral'" :variant="phaseType === 'boil' ? 'solid' : 'outline'" @click="phaseType = 'boil'; emit('complete')">水 → 蒸氣 (373 K)</UButton>
        </div>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-emerald-700 dark:text-emerald-300">物質質量 m</span>
            <span class="font-mono">{{ massKg.toFixed(1) }} kg</span>
          </div>
          <USlider v-model="massKg" :min="0.5" :max="5.0" :step="0.1" color="success" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-lg bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700 text-sm font-bold text-emerald-700 dark:text-emerald-300 font-mono">
          ΔS = +{{ dS.toFixed(0) }} J/K
        </div>
      </div>

      <div class="min-w-0 lg:col-span-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">第三定律漸近階梯（從 300 K 每次減半）</div>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">冷卻步驟數 N</span>
            <span class="font-mono">第 {{ coolingSteps }} 步</span>
          </div>
          <USlider v-model="coolingSteps" :min="1" :max="12" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-lg bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
          目前溫度：<strong class="font-mono text-indigo-700 dark:text-indigo-300">{{ tempAtStep.toFixed(3) }} K</strong>（永遠 &gt; 0 K！）
        </div>
      </div>
    </div>
  </section>
</template>

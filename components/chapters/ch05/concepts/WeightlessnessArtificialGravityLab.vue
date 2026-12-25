<script setup lang="ts">
import { artificialGravityParams, fmtCirc } from '~/utils/ch05Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const radius = ref(1700)
const targetG = ref(9.8)

const ag = computed(() => artificialGravityParams(radius.value, targetG.value))

function resetDefaults() {
  radius.value = 1700
  targetG.value = 9.8
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          視失重原理與旋轉太空站人造重力設計
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整圓環太空站半徑與目標重力（地球 1g / 火星 0.38g），即時計算所需旋轉速度與轉速 rpm。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 太空人飄浮不是因為「零重力」，而是永遠都在自由落體！
      </div>
      軌道太空站與裡面的體重計一起以相同加速度朝地心墜落，因此視重永遠是 <strong>0 N</strong>。為了避免長期失重傷害骨骼肌肉，未來大型太空站會藉由旋轉產生 <strong>a_c = v²/r = g</strong> 的外壁正向力，模擬如同地球上的踏實重力感！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="targetG === 9.8 ? 'primary' : 'neutral'" :variant="targetG === 9.8 ? 'solid' : 'soft'" @click="targetG = 9.8; emit('complete')">模擬地球 (9.80 m/s²)</UButton>
      <UButton size="xs" :color="targetG === 3.72 ? 'warning' : 'neutral'" :variant="targetG === 3.72 ? 'solid' : 'soft'" @click="targetG = 3.72; emit('complete')">模擬火星 (3.72 m/s²)</UButton>
      <UButton size="xs" :color="targetG === 1.62 ? 'neutral' : 'neutral'" :variant="targetG === 1.62 ? 'solid' : 'soft'" @click="targetG = 1.62; emit('complete')">模擬月球 (1.62 m/s²)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
          <div class="text-xs font-bold text-slate-700 dark:text-slate-200">自由落體電梯 ／ 軌道太空站</div>
          <div class="font-mono text-2xl font-extrabold text-rose-600 dark:text-rose-400">視重 = 0 N</div>
          <p class="text-xs text-slate-500 dark:text-slate-400">人與磅秤同時以相同加速度墜落，彼此無法推壓。</p>
        </div>
        <div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30 space-y-2">
          <div class="text-xs font-bold text-emerald-800 dark:text-emerald-300">旋轉太空站外壁</div>
          <div class="font-mono text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">{{ fmtCirc(targetG / 9.8, 2) }} g</div>
          <p class="text-xs text-slate-600 dark:text-slate-300">地板向上推腳提供向心力 F_N = m·v²/r。</p>
        </div>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-emerald-700 dark:text-emerald-300">太空站半徑 r</span><span class="font-mono">{{ radius }} m</span></div>
          <USlider v-model="radius" :min="100" :max="2500" :step="50" color="success" @update:model-value="emit('complete')" />
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">外壁切線速率</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ fmtCirc(ag.speed, 1) }} m/s</div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">轉速（越慢越不暈）</div>
            <div class="mt-0.5 font-mono text-base font-bold text-amber-900 dark:text-amber-100">{{ fmtCirc(ag.rpm, 2) }} rpm</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

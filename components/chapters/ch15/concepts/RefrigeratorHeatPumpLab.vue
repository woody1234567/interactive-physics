<script setup lang="ts">
import { carnotCopHeatPump, carnotCopRefrigerator } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'fridge' | 'heatpump' | 'room-open'>('fridge')
const tHotC = ref(27)
const tColdC = ref(2)

const tHotK = computed(() => tHotC.value + 273.15)
const tColdK = computed(() => tColdC.value + 273.15)
const copRef = computed(() => carnotCopRefrigerator(tHotK.value, tColdK.value))
const copHp = computed(() => carnotCopHeatPump(tHotK.value, tColdK.value))

function resetDefaults() {
  mode.value = 'fridge'
  tHotC.value = 27
  tColdC.value = 2
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          冰箱、冷氣機與熱泵：性能係數 COP
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較冷凍模式、暖氣熱泵模式與「把冰箱門打開吹風」的房間淨熱流結果。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 夏天把冰箱門打開，廚房會變涼還是變熱？
      </div>
      答案是<strong>越來越熱</strong>！機器吸走低溫熱 |Q_C|，但連同消耗的電功 |W| 一起從背面排出 |Q_H| = |Q_C| + |W|。若在冬天換成<strong>熱泵（冷暖氣機）</strong>搬運室外熱量進屋，COP_hp = COP_ref + 1 &gt; 1，永遠比純電熱絲省電！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="mode === 'fridge' ? 'primary' : 'neutral'" :variant="mode === 'fridge' ? 'solid' : 'outline'" @click="mode = 'fridge'; emit('complete')">冰箱／冷氣機</UButton>
      <UButton size="xs" :color="mode === 'heatpump' ? 'warning' : 'neutral'" :variant="mode === 'heatpump' ? 'solid' : 'outline'" @click="mode = 'heatpump'; emit('complete')">暖氣熱泵 (vs. 電暖爐)</UButton>
      <UButton size="xs" :color="mode === 'room-open' ? 'error' : 'neutral'" :variant="mode === 'room-open' ? 'solid' : 'outline'" @click="mode = 'room-open'; emit('complete')">打開冰箱門迷思</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">高溫側 T_H</span>
            <span class="font-mono">{{ tHotC }} °C</span>
          </div>
          <USlider v-model="tHotC" :min="15" :max="45" :step="1" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">低溫側 T_C</span>
            <span class="font-mono">{{ tColdC }} °C</span>
          </div>
          <USlider v-model="tColdC" :min="-15" :max="12" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
      </div>

      <div class="min-w-0 lg:col-span-6 space-y-3">
        <div v-if="mode === 'fridge'" class="rounded-xl bg-sky-50/70 p-4 border border-sky-200 dark:bg-sky-950/30 dark:border-sky-800/50 space-y-1">
          <div class="text-xs text-sky-700 dark:text-sky-300">卡諾冷凍性能係數 COP_ref = T_C / (T_H − T_C)</div>
          <div class="text-2xl font-extrabold font-mono text-sky-900 dark:text-sky-200">{{ copRef.toFixed(2) }}</div>
          <div class="text-xs text-slate-600 dark:text-slate-400">每耗 1 J 電功，最多可從室內搬走 {{ copRef.toFixed(2) }} J 熱量至室外。</div>
        </div>
        <div v-else-if="mode === 'heatpump'" class="rounded-xl bg-amber-50/70 p-4 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800/50 space-y-1">
          <div class="text-xs text-amber-800 dark:text-amber-300">卡諾熱泵性能係數 COP_hp = COP_ref + 1</div>
          <div class="text-2xl font-extrabold font-mono text-amber-900 dark:text-amber-200">{{ copHp.toFixed(2) }}</div>
          <div class="text-xs text-slate-600 dark:text-slate-400">每耗 1 J 電功可送進 {{ copHp.toFixed(2) }} J 暖氣（純電熱絲僅 1.0 J）。</div>
        </div>
        <div v-else class="rounded-xl bg-rose-50/70 p-4 border border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50 space-y-1">
          <div class="text-sm font-bold text-rose-700 dark:text-rose-300">房間淨增熱 ΔQ_net = +|W| &gt; 0！</div>
          <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            冷氣排氣管若留在密閉房內，或把冰箱門打開，機體只是把熱從房間前面搬到後面，並額外加上馬達發出的電熱 |W|，房間會穩步升溫！
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

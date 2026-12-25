<script setup lang="ts">
import { computeShmEnergy } from '~/utils/ch10Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const massKg = ref(0.2)
const kNm = ref(545)
const ampCm = ref(4.5)
const xCm = ref(2.25)

const res = computed(() =>
  computeShmEnergy(massKg.value, kNm.value, ampCm.value / 100, Math.min(ampCm.value, Math.abs(xCm.value)) / 100)
)
const pePct = computed(() => (res.value.eTotal > 0 ? (res.value.peElastic / res.value.eTotal) * 100 : 0))
const kePct = computed(() => Math.max(0, 100 - pePct.value))

function mark() {
  emit('complete')
}

function resetDefaults() {
  massKg.value = 0.2
  kNm.value = 545
  ampCm.value = 4.5
  xCm.value = 2.25
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            簡諧運動能量守恆：動能 KE ↔ 彈性位能 ½kx²
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖曳振子位置 x，驗證總能量 E = ½kA² 如何在端點與平衡點間完全互換。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 碳纖維義肢的蓄能回彈
        </div>
        拉伸或壓縮彈簧所儲存的彈性位能 <strong>PE_elastic = ½kx²</strong> 永遠大於等於零。只要把振子拉到半振幅 <strong>x = 0.5 A</strong>，只有 25% 的能量是位能，高達 75% 已經轉成飛快前進的動能！
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="min-w-0 space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>目前位置 x（振幅 ±{{ ampCm.toFixed(1) }} cm）</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ xCm.toFixed(2) }} cm</span>
            </div>
            <input v-model.number="xCm" type="range" :min="-ampCm" :max="ampCm" step="0.1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>彈簧常數 k</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ kNm }} N/m</span>
            </div>
            <input v-model.number="kNm" type="range" min="100" max="800" step="15" class="phys-slider-amber" @input="mark">
          </div>
          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 dark:bg-slate-800/50 dark:border-slate-700">
              <div class="text-[11px] text-slate-500">總能量 E = ½kA²</div>
              <div class="font-mono text-base font-bold">{{ res.eTotal.toFixed(3) }} J</div>
            </div>
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">瞬時速率 |v|</div>
              <div class="font-mono text-base font-bold">{{ res.speed.toFixed(2) }} m/s</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-3 text-xs">
          <div class="font-bold text-slate-700 dark:text-slate-200">即時能量比例分配</div>
          <div>
            <div class="flex justify-between mb-1">
              <span>動能 KE</span>
              <span class="font-mono">{{ res.ke.toFixed(3) }} J ({{ kePct.toFixed(0) }}%)</span>
            </div>
            <div class="h-5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div class="h-full bg-indigo-500 transition-all" :style="{ width: `${kePct}%` }" />
            </div>
          </div>
          <div>
            <div class="flex justify-between mb-1">
              <span>彈性位能 PE = ½kx²</span>
              <span class="font-mono">{{ res.peElastic.toFixed(3) }} J ({{ pePct.toFixed(0) }}%)</span>
            </div>
            <div class="h-5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div class="h-full bg-amber-500 transition-all" :style="{ width: `${pePct}%` }" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

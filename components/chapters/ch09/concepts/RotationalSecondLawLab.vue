<script setup lang="ts">
import { computeAngularAccelFromTorque } from '~/utils/ch09Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const torqueNm = ref(4.0)
const inertia = ref(0.5)
const alpha = computed(() => computeAngularAccelFromTorque(torqueNm.value, inertia.value))

function mark() {
  emit('complete')
}

function resetDefaults() {
  torqueNm.value = 4.0
  inertia.value = 0.5
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            轉動牛頓第二定律：Στ = Iα
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整淨外力矩 τ 與轉動慣量 I，即時計算角加速度 α（必須為 rad/s²）。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 電鋸馬達與輪椅的大推輪圈
        </div>
        就像直線運動中 ΣF = ma，旋轉世界中是 <strong>Στ = Iα</strong>。輪椅外側裝設大型手推輪圈，就是為了拉大力臂讓雙手只需小力氣就能創造充足力矩加速前進；而輕量化鋸片（小 I）則能讓小型馬達在瞬間飆出每秒 80 轉的高速！
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="min-w-0 space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>淨外力矩 Στ</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ torqueNm.toFixed(1) }} N·m</span>
            </div>
            <input v-model.number="torqueNm" type="range" min="0.5" max="20" step="0.5" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>轉動慣量 I</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ inertia.toFixed(2) }} kg·m²</span>
            </div>
            <input v-model.number="inertia" type="range" min="0.1" max="5" step="0.05" class="phys-slider-amber" @input="mark">
          </div>
          <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-4 dark:bg-emerald-950/30 dark:border-emerald-900">
            <div class="text-xs font-semibold text-emerald-800 dark:text-emerald-200">產生角加速度 α = Στ / I</div>
            <div class="font-mono text-2xl font-extrabold text-emerald-900 dark:text-emerald-100 mt-1">{{ alpha.toFixed(2) }} rad/s²</div>
          </div>
        </div>

        <div class="min-w-0 w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-left text-xs sm:text-sm">
            <thead class="bg-slate-50 dark:bg-slate-800/70">
              <tr>
                <th class="px-3 py-2 font-semibold">物理概念</th>
                <th class="px-3 py-2 font-semibold">平移</th>
                <th class="px-3 py-2 font-semibold">轉動</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-xs">
              <tr><td class="px-3 py-2 font-sans">動力學定律</td><td class="px-3 py-2">ΣF = ma</td><td class="px-3 py-2 text-indigo-700 dark:text-indigo-300 font-semibold">Στ = Iα</td></tr>
              <tr><td class="px-3 py-2 font-sans">慣性量度</td><td class="px-3 py-2">m</td><td class="px-3 py-2 text-indigo-700 dark:text-indigo-300 font-semibold">I = Σmr²</td></tr>
              <tr><td class="px-3 py-2 font-sans">功</td><td class="px-3 py-2">W = Fs</td><td class="px-3 py-2 text-indigo-700 dark:text-indigo-300 font-semibold">W_R = τθ</td></tr>
              <tr><td class="px-3 py-2 font-sans">動能</td><td class="px-3 py-2">½mv²</td><td class="px-3 py-2 text-indigo-700 dark:text-indigo-300 font-semibold">½Iω²</td></tr>
              <tr><td class="px-3 py-2 font-sans">動量</td><td class="px-3 py-2">p = mv</td><td class="px-3 py-2 text-indigo-700 dark:text-indigo-300 font-semibold">L = Iω</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

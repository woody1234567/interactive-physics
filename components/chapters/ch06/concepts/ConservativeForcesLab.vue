<script setup lang="ts">
import { computePathWorkComparison } from '~/utils/ch06Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const tripType = ref<'one-way' | 'round-trip'>('one-way')
const muK = ref(0.25)
const pathBLength = ref(12)
const massKg = ref(5)

const comparison = computed(() =>
  computePathWorkComparison(massKg.value, 4, 0, 6, pathBLength.value, 0.85, muK.value)
)

const displayGrav = computed(() =>
  tripType.value === 'one-way' ? comparison.value.gravityWorkOneWay : comparison.value.gravityWorkRoundTrip
)
const displayFricA = computed(() =>
  tripType.value === 'one-way' ? comparison.value.frictionWorkPathA : comparison.value.frictionWorkRoundTripA
)
const displayFricB = computed(() =>
  tripType.value === 'one-way' ? comparison.value.frictionWorkPathB : comparison.value.frictionWorkRoundTripB
)

function mark() {
  emit('complete')
}

function resetDefaults() {
  tripType.value = 'one-way'
  muK.value = 0.25
  pathBLength.value = 12
  massKg.value = 5
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            保守力 vs. 非保守力：閉合路徑繞一圈誰偷走了能量？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            比較短坡路徑 A 與長彎路徑 B，觀察重力功與摩擦功在單程與往返閉合時的本質差異。
          </p>
        </div>
        <UButton
          icon="i-lucide-rotate-ccw"
          variant="soft"
          color="neutral"
          size="xs"
          class="self-start sm:self-auto shrink-0"
          @click="resetDefaults"
        >
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 雲霄飛車繞一圈回來
        </div>
        當雲霄飛車繞完一整圈回到出發站台時，重力在前段俯衝做的正功與後段爬升做的負功剛好一筆勾銷（淨功為 0）——我們稱重力為<strong>保守力</strong>。但摩擦力與空氣阻力不管去程或回程，永遠都在阻礙前進、把力學能轉成熱能，這種<strong>非保守力</strong>會讓繞得越遠、損失越大。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="tripType === 'one-way' ? 'primary' : 'neutral'" :variant="tripType === 'one-way' ? 'solid' : 'outline'" @click="tripType = 'one-way'; mark()">
          單程比較（高 4 m → 地面）
        </UButton>
        <UButton size="xs" :color="tripType === 'round-trip' ? 'primary' : 'neutral'" :variant="tripType === 'round-trip' ? 'solid' : 'outline'" @click="tripType = 'round-trip'; mark()">
          閉合迴圈（去程＋原路返回）
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>動摩擦係數 μₖ</span>
              <span class="font-mono text-rose-600 dark:text-rose-300">{{ muK.toFixed(2) }}</span>
            </div>
            <input v-model.number="muK" type="range" min="0" max="0.5" step="0.01" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>繞遠路 B 的長度</span>
              <span class="font-mono text-amber-600 dark:text-amber-300">{{ pathBLength }} m（短坡 A 固定 6 m）</span>
            </div>
            <input v-model.number="pathBLength" type="range" min="6" max="20" step="1" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>箱子質量 m</span>
              <span class="font-mono text-indigo-600 dark:text-indigo-300">{{ massKg }} kg</span>
            </div>
            <input v-model.number="massKg" type="range" min="1" max="15" step="1" class="phys-slider" @input="mark">
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 space-y-3">
          <div class="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead class="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                <tr>
                  <th class="px-3 py-2.5 font-semibold">受力類型</th>
                  <th class="px-3 py-2.5 font-semibold">短坡 A（6 m）</th>
                  <th class="px-3 py-2.5 font-semibold">遠路 B（{{ pathBLength }} m）</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td class="px-3 py-2.5 font-medium text-emerald-700 dark:text-emerald-300">重力（保守力）</td>
                  <td class="px-3 py-2.5 font-mono">{{ displayGrav.toFixed(1) }} J</td>
                  <td class="px-3 py-2.5 font-mono">{{ displayGrav.toFixed(1) }} J</td>
                </tr>
                <tr>
                  <td class="px-3 py-2.5 font-medium text-rose-700 dark:text-rose-300">摩擦力（非保守力）</td>
                  <td class="px-3 py-2.5 font-mono">{{ displayFricA.toFixed(1) }} J</td>
                  <td class="px-3 py-2.5 font-mono">{{ displayFricB.toFixed(1) }} J</td>
                </tr>
                <tr class="bg-slate-50/70 dark:bg-slate-800/40 font-semibold">
                  <td class="px-3 py-2.5">總功合計</td>
                  <td class="px-3 py-2.5 font-mono">{{ (displayGrav + displayFricA).toFixed(1) }} J</td>
                  <td class="px-3 py-2.5 font-mono">{{ (displayGrav + displayFricB).toFixed(1) }} J</td>
                </tr>
              </tbody>
            </table>
          </div>

          <UAlert
            color="warning"
            variant="subtle"
            icon="i-lucide-lightbulb"
            title="關鍵觀察"
            description="只有保守力（重力、彈簧彈力、電力）才能定義對應的位能。非保守力即使存在，只要處處垂直於位移（如單擺繩張力），就不會破壞力學能守恆！"
          />
        </div>
      </div>
    </section>
  </div>
</template>

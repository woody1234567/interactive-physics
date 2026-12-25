<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const extFieldOn = ref(true)
const shape = ref<'hollow' | 'solid'>('hollow')

function toggleField() {
  extFieldOn.value = !extFieldOn.value
  emit('complete')
}
function setShape(s: 'hollow' | 'solid') {
  shape.value = s
  emit('complete')
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            靜電平衡導體與法拉第籠屏蔽室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換外加電場開關與空心／實心金屬導體，觀察表面感應電荷如何自動抵消內部電場。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
          背景故事 · 為何閃電擊中汽車時乘客往往安然無恙？
        </div>
        當金屬外殼暴露在強電場中，自由電子會瞬間在表面重排，產生一股「剛剛好反向抵消外電場」的內電場。因此只要達到靜電平衡，<strong>導體材料與封閉空腔內部處處 E = 0</strong>，這就是保護乘客與精密電路的靜電屏蔽效應！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="extFieldOn ? 'warning' : 'neutral'" :variant="extFieldOn ? 'solid' : 'outline'" @click="toggleField">
          {{ extFieldOn ? '外加電場：開啟中（→）' : '外加電場：已關閉' }}
        </UButton>
        <UButton size="xs" :color="shape === 'hollow' ? 'success' : 'neutral'" :variant="shape === 'hollow' ? 'solid' : 'outline'" @click="setShape('hollow')">
          空心金屬殼（法拉第籠）
        </UButton>
        <UButton size="xs" :color="shape === 'solid' ? 'success' : 'neutral'" :variant="shape === 'solid' ? 'solid' : 'outline'" @click="setShape('solid')">
          實心金屬球
        </UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 430 210" class="w-full h-auto max-w-full select-none" aria-label="靜電屏蔽導體內部零電場示意圖">
          <defs>
            <marker id="ch18-sh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" class="fill-amber-500" />
            </marker>
          </defs>
          <!-- External field lines outside conductor -->
          <g v-if="extFieldOn">
            <line v-for="y in [36, 70, 105, 140, 174]" :key="`l-${y}`" x1="25" :y1="y" :x2="y === 36 || y === 174 ? 405 : 138" :y2="y" stroke-width="2" class="stroke-amber-500" marker-end="url(#ch18-sh-arr)" />
            <line v-for="y in [70, 105, 140]" :key="`r-${y}`" x1="292" :y1="y" x2="405" :y2="y" stroke-width="2" class="stroke-amber-500" marker-end="url(#ch18-sh-arr)" />
          </g>

          <!-- Conductor shell / sphere -->
          <circle cx="215" cy="105" r="70" class="fill-slate-300 dark:fill-slate-600 stroke-slate-600 dark:stroke-slate-300" stroke-width="3" />
          <circle v-if="shape === 'hollow'" cx="215" cy="105" r="48" class="fill-white dark:fill-slate-900 stroke-slate-500" stroke-width="2" />

          <!-- Induced surface charges when external field is ON -->
          <g v-if="extFieldOn">
            <text x="155" y="80" text-anchor="middle" class="text-[14px] font-bold fill-indigo-700 dark:fill-indigo-300">−</text>
            <text x="150" y="110" text-anchor="middle" class="text-[14px] font-bold fill-indigo-700 dark:fill-indigo-300">−</text>
            <text x="155" y="140" text-anchor="middle" class="text-[14px] font-bold fill-indigo-700 dark:fill-indigo-300">−</text>
            <text x="275" y="80" text-anchor="middle" class="text-[14px] font-bold fill-rose-600 dark:fill-rose-400">+</text>
            <text x="280" y="110" text-anchor="middle" class="text-[14px] font-bold fill-rose-600 dark:fill-rose-400">+</text>
            <text x="275" y="140" text-anchor="middle" class="text-[14px] font-bold fill-rose-600 dark:fill-rose-400">+</text>
          </g>

          <text x="215" y="102" text-anchor="middle" class="text-[13px] font-extrabold fill-emerald-700 dark:fill-emerald-300">E = 0 N/C</text>
          <text x="215" y="120" text-anchor="middle" class="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">
            {{ shape === 'hollow' ? '空腔受屏蔽保護' : '導體內部無電場' }}
          </text>
        </svg>
      </div>
    </section>
  </div>
</template>

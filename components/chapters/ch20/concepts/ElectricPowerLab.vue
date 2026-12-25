<script setup lang="ts">
const emit = defineEmits<{ (e: 'complete'): void }>()

const voltageV = ref(120)
const resistanceOhm = ref(14)
const minutes = ref(15)
const ratePerKwh = ref(3.5)

const currentA = computed(() => voltageV.value / resistanceOhm.value)
const powerW = computed(() => voltageV.value * currentA.value)
const energyKwh = computed(() => (powerW.value / 1000) * (minutes.value / 60))
const energyJ = computed(() => powerW.value * minutes.value * 60)
const costNtd = computed(() => energyKwh.value * ratePerKwh.value)

function applyAppliance(v: number, r: number, m: number) {
  voltageV.value = v
  resistanceOhm.value = r
  minutes.value = m
  emit('complete')
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電功率與家用耗電試算室：P = IV = I²R = V²/R
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換常見電器或自由調整電壓與電阻，比較功率、耗電度數（kWh）與電費。
          </p>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 為何吹風機一開就容易讓插座跳電？
        </div>
        家用插座固定提供 120 V 電壓，由 <strong>P = V² / R</strong> 可知，加熱電阻越小的電器（例如吹風機、烤麵包機），抽取的電流反而越大、發熱功率動輒超過 1000 W！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="outline" color="warning" @click="applyAppliance(120, 11, 15)">吹風機（11 Ω / 1310 W）</UButton>
        <UButton size="xs" variant="outline" color="primary" @click="applyAppliance(120, 24, 30)">電熨斗（24 Ω / 600 W）</UButton>
        <UButton size="xs" variant="outline" color="success" @click="applyAppliance(120, 30, 30)">吸塵器（30 Ω / 480 W）</UButton>
        <UButton size="xs" variant="outline" color="neutral" @click="applyAppliance(120, 1200, 300)">LED 檯燈（1200 Ω / 12 W）</UButton>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 p-3">
          <div class="text-[11px] text-amber-800 dark:text-amber-300">消耗功率 P</div>
          <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">{{ powerW.toFixed(0) }} W</div>
        </div>
        <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
          <div class="text-[11px] text-indigo-700 dark:text-indigo-300">電流 I = V / R</div>
          <div class="text-2xl font-extrabold text-indigo-800 dark:text-indigo-200">{{ currentA.toFixed(2) }} A</div>
        </div>
        <div class="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 p-3">
          <div class="text-[11px] text-emerald-800 dark:text-emerald-300">總耗電量</div>
          <div class="text-xl font-extrabold text-emerald-700 dark:text-emerald-200">{{ energyKwh.toFixed(3) }} kWh</div>
          <div class="text-[10px] text-slate-500">{{ energyJ.toExponential(2) }} J</div>
        </div>
        <div class="rounded-xl bg-rose-50/70 dark:bg-rose-950/35 p-3">
          <div class="text-[11px] text-rose-700 dark:text-rose-300">估計電費（3.5元/度）</div>
          <div class="text-2xl font-extrabold text-rose-700 dark:text-rose-300">${{ costNtd.toFixed(2) }}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>電源電壓 V</span><span class="font-bold">{{ voltageV }} V</span></div>
          <USlider v-model="voltageV" :min="12" :max="240" :step="1" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>電器電阻 R</span><span class="font-bold">{{ resistanceOhm }} Ω</span></div>
          <USlider v-model="resistanceOhm" :min="5" :max="200" :step="1" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium mb-1"><span>使用時間</span><span class="font-bold">{{ minutes }} 分鐘</span></div>
          <USlider v-model="minutes" :min="1" :max="120" :step="1" color="success" @update:model-value="emit('complete')" />
        </div>
      </div>
    </section>
  </div>
</template>

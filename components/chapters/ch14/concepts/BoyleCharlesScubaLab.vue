<script setup lang="ts">
import { GAS_CONSTANT_R, scubaDiveDurationMin } from '~/utils/ch14Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const depthM = ref(10)
const tankAtm = ref(200)
const volL = ref(15)

const scuba = computed(() =>
  scubaDiveDurationMin(volL.value / 1000, tankAtm.value * 1.01e5, depthM.value, 0.03, 1.01e5)
)

// Isotherm P-V curve builder for T = 300 K and T = 600 K (n = 1 mol)
const isothermPath = (tempK: number) => {
  const pts: string[] = []
  for (let i = 0; i <= 30; i++) {
    const vL = 8 + (i / 30) * 42
    const pKpa = (GAS_CONSTANT_R * tempK) / vL // kPa
    const x = 44 + ((vL - 8) / 42) * 356
    const y = 178 - (Math.min(550, pKpa) / 550) * 140
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

function resetDefaults() {
  depthM.value = 10
  tankAtm.value = 200
  volL.value = 15
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          波以耳等溫線與水肺潛水氣瓶續航
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          觀察不同溫度的 P–V 等溫線，並調整潛水深度 h 估算壓縮氣瓶在水下的可用呼吸時間。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 在水深 10 m 背著 15 L 氣瓶，到底能待多久？
      </div>
      水肺潛水員每次吸氣都必須等於周圍海水的絕對壓力 <strong>P_f = P₁ + ρgh</strong>。利用波以耳定律 <strong>P_i V_i = P_f V_f</strong>，並記得扣掉氣瓶裡「永遠吸不出來」的殘留體積 V_i，就能精準算出潛水安全時間！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="P-V 等溫線比較圖">
          <line x1="44" y1="178" x2="404" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line x1="44" y1="30" x2="44" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <text x="224" y="202" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">體積 V (L)</text>
          <text x="38" y="34" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">P</text>
          <path :d="isothermPath(300)" fill="none" stroke="var(--phys-svg-sky-text)" stroke-width="2.5" />
          <path :d="isothermPath(600)" fill="none" stroke="var(--phys-svg-rose-text)" stroke-width="2.5" />
          <text x="300" y="138" font-size="11" font-weight="700" fill="var(--phys-svg-sky-text)">T = 300 K 等溫線</text>
          <text x="290" y="76" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">T = 600 K 等溫線（永不相交）</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-3.5">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">潛水深度 h</span>
            <span class="font-mono">{{ depthM }} m（{{ (scuba.pfPa / 1000).toFixed(0) }} kPa）</span>
          </div>
          <USlider v-model="depthM" :min="0" :max="40" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">氣瓶壓力 P_i</span>
            <span class="font-mono">{{ tankAtm }} atm</span>
          </div>
          <USlider v-model="tankAtm" :min="50" :max="250" :step="10" color="warning" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500">可用空氣 (V_f − V_i)</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ scuba.usableVolM3.toFixed(2) }} m³</div>
          </div>
          <div class="rounded-xl bg-emerald-50/70 p-3 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">可停留時間 (0.03 m³/min)</div>
            <div class="mt-0.5 text-base font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ scuba.durationMin.toFixed(1) }} min</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  GAS_SPECIES,
  SPEED_OF_SOUND_293K,
  maxwellSpeedPdf,
  meanSpeed,
  mostProbableSpeed,
  rmsSpeed
} from '~/utils/ch14Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const gasId = ref('n2')
const tempK = ref(293)

const gas = computed(() => GAS_SPECIES.find((g) => g.id === gasId.value) ?? GAS_SPECIES[1])
const vp = computed(() => mostProbableSpeed(gas.value.molarMassG, tempK.value))
const vmean = computed(() => meanSpeed(gas.value.molarMassG, tempK.value))
const vrms = computed(() => rmsSpeed(gas.value.molarMassG, tempK.value))

const maxV = 2200
const maxPdf = computed(() => {
  const peak = maxwellSpeedPdf(vp.value, gas.value.molarMassG, tempK.value)
  return Math.max(peak * 1.15, 0.001)
})

const xOf = (v: number) => 40 + (Math.min(maxV, v) / maxV) * 370
const yOf = (pdf: number) => 176 - (pdf / maxPdf.value) * 136

const curvePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const v = (i / 60) * maxV
    const p = maxwellSpeedPdf(v, gas.value.molarMassG, tempK.value)
    pts.push(`${i === 0 ? 'M' : 'L'} ${xOf(v).toFixed(1)} ${yOf(p).toFixed(1)}`)
  }
  return pts.join(' ')
})

function resetDefaults() {
  gasId.value = 'n2'
  tempK.value = 293
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          馬克士威速率分布與方均根速率 v_rms
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換不同氣體分子量與溫度 T，比較最可能速率 v_p、平均速率 v̄、v_rms 與室溫聲速。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 室溫下氮氣分子跑得比子彈還快，氦氣為什麼更快？
      </div>
      同溫下所有氣體分子的平均動能相等（½mv_rms² = 3/2 kT），因此<strong>分子量越輕，v_rms 越高</strong>！293 K 室溫下氮氣 v_rms 高達 <strong>511 m/s</strong>（超越 343 m/s 聲速），氦氣更超過 1300 m/s！
    </div>

    <div class="flex flex-wrap gap-1.5">
      <UButton
        v-for="item in GAS_SPECIES"
        :key="item.id"
        size="xs"
        :color="gasId === item.id ? 'warning' : 'neutral'"
        :variant="gasId === item.id ? 'solid' : 'outline'"
        @click="gasId = item.id; emit('complete')"
      >
        {{ item.formula }} ({{ item.nameZh }})
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 218" class="h-auto w-full max-w-full select-none" role="img" aria-label="馬克士威分子速率分布曲線圖">
          <line x1="40" y1="176" x2="410" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <g v-for="v in [0, 500, 1000, 1500, 2000]" :key="v">
            <text :x="xOf(v)" y="191" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">{{ v }}</text>
          </g>
          <text x="225" y="208" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">分子速率 v (m/s)</text>

          <!-- Speed of sound reference -->
          <line :x1="xOf(SPEED_OF_SOUND_293K)" y1="34" :x2="xOf(SPEED_OF_SOUND_293K)" y2="176" stroke="var(--phys-svg-muted)" stroke-dasharray="4 3" stroke-width="1.2" />
          <text :x="xOf(SPEED_OF_SOUND_293K)" y="28" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">聲速 343</text>

          <!-- Maxwell curve -->
          <path :d="curvePath" fill="none" stroke="var(--phys-svg-amber-text)" stroke-width="3" />

          <!-- v_rms marker -->
          <line v-if="vrms <= maxV" :x1="xOf(vrms)" y1="44" :x2="xOf(vrms)" y2="176" stroke="var(--phys-svg-indigo-text)" stroke-width="2" />
          <text v-if="vrms <= maxV" :x="Math.min(378, Math.max(82, xOf(vrms)))" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">
            v_rms = {{ vrms.toFixed(0) }} m/s
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">氣體溫度 T</span>
            <span class="font-mono font-bold">{{ tempK }} K</span>
          </div>
          <USlider v-model="tempK" :min="100" :max="1200" :step="10" color="warning" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
          <div class="rounded-lg bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">v_p</div>
            <div class="font-bold font-mono text-amber-700 dark:text-amber-300">{{ vp.toFixed(0) }}</div>
          </div>
          <div class="rounded-lg bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">v̄</div>
            <div class="font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ vmean.toFixed(0) }}</div>
          </div>
          <div class="rounded-lg bg-slate-50 p-2.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-slate-500">v_rms</div>
            <div class="font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ vrms.toFixed(0) }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

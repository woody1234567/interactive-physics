<script setup lang="ts">
import { computeRcState } from '~/utils/ch20Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'charge' | 'discharge'>('charge')
const rKohm = ref(10)
const cUf = ref(200)
const tProbe = ref(2.0)

const tauS = computed(() => rKohm.value * 1000 * cUf.value * 1e-6)
const state = computed(() =>
  computeRcState({
    mode: mode.value,
    rOhm: rKohm.value * 1000,
    cF: cUf.value * 1e-6,
    v0: 10,
    tS: tProbe.value
  })
)

const curvePts = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 100; i++) {
    const t = (i / 100) * 10
    const s = computeRcState({
      mode: mode.value,
      rOhm: rKohm.value * 1000,
      cF: cUf.value * 1e-6,
      v0: 10,
      tS: t
    })
    const px = 48 + (t / 10) * 362
    const py = 152 - (s.vCapV / 10) * 120
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
})

const tauX = computed(() => Math.min(410, 48 + (tauS.value / 10) * 362))
const probeX = computed(() => 48 + (tProbe.value / 10) * 362)
const probeY = computed(() => 152 - (state.value.vCapV / 10) * 120)

const shockThresholds = [
  { current: '0.001 A（1 mA）', effect: '輕微麻感（感知門檻）', color: 'bg-emerald-500' },
  { current: '0.01–0.02 A（10–20 mA）', effect: '肌肉痙攣、難以放手', color: 'bg-amber-500' },
  { current: '0.2 A（200 mA）', effect: '致命風險：引發心室顫動！', color: 'bg-rose-600' }
]
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          RC 充放電暫態與用電接地安全室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整 R 與 C 觀察時間常數 τ = RC（63.2% / 36.8%）指數曲線，並檢視人體觸電電流門檻。
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'charge' ? 'success' : 'neutral'" :variant="mode === 'charge' ? 'solid' : 'outline'" @click="mode = 'charge'; emit('complete')">
          充電曲線：1 − e^(−t/RC)
        </UButton>
        <UButton size="xs" :color="mode === 'discharge' ? 'warning' : 'neutral'" :variant="mode === 'discharge' ? 'solid' : 'outline'" @click="mode = 'discharge'; emit('complete')">
          放電曲線：e^(−t/RC)
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 425 182" class="w-full h-auto max-w-full select-none" aria-label="RC 充放電暫態曲線圖">
            <line x1="48" y1="24" x2="48" y2="152" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="48" y1="152" x2="410" y2="152" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <!-- tau vertical guide -->
            <line :x1="tauX" y1="24" :x2="tauX" y2="152" stroke="var(--phys-svg-amber-text)" stroke-width="1.5" stroke-dasharray="4,3" />
            <text :x="tauX" y="20" text-anchor="middle" class="text-[10px] font-bold fill-amber-700 dark:fill-amber-300">τ = {{ tauS.toFixed(1) }}s</text>
            <!-- Curve -->
            <polyline :points="curvePts" fill="none" stroke-width="3" :class="mode === 'charge' ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-amber-500'" />
            <!-- Probe dot -->
            <circle :cx="probeX" :cy="probeY" r="5.5" class="fill-rose-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text x="42" y="36" text-anchor="end" class="text-[10px] fill-slate-500">100%</text>
            <text x="42" y="155" text-anchor="end" class="text-[10px] fill-slate-500">0%</text>
            <text x="229" y="174" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">時間 t（0 → 10 s）</text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="grid grid-cols-2 gap-2.5 text-center">
            <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 p-3">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">時間常數 τ = RC</div>
              <div class="text-xl font-extrabold text-amber-700 dark:text-amber-200">{{ tauS.toFixed(2) }} s</div>
            </div>
            <div class="rounded-xl bg-rose-50/70 dark:bg-rose-950/35 p-3">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">t={{ tProbe.toFixed(1) }}s 電量比</div>
              <div class="text-xl font-extrabold text-rose-700 dark:text-rose-300">{{ (state.vCapV * 10).toFixed(1) }}%</div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5">
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>電阻 R</span><span class="font-bold">{{ rKohm }} kΩ</span></div>
              <USlider v-model="rKohm" :min="2" :max="40" :step="1" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>電容 C</span><span class="font-bold">{{ cUf }} μF</span></div>
              <USlider v-model="cUf" :min="50" :max="500" :step="10" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>時間探針 t</span><span class="font-bold text-rose-600">{{ tProbe.toFixed(1) }} s</span></div>
              <USlider v-model="tProbe" :min="0" :max="10" :step="0.1" color="error" @update:model-value="emit('complete')" />
            </div>
          </div>
        </div>
      </div>

      <!-- Safety thresholds -->
      <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30 p-4 space-y-2">
        <div class="text-xs font-bold text-slate-800 dark:text-slate-100">三孔接地與人體觸電電流門檻</div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div v-for="sh in shockThresholds" :key="sh.current" class="rounded-lg bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700 text-xs">
            <div class="flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
              <span class="inline-block h-2.5 w-2.5 rounded-full" :class="sh.color" />
              {{ sh.current }}
            </div>
            <div class="mt-1 text-slate-600 dark:text-slate-400">{{ sh.effect }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

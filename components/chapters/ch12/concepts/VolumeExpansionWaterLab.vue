<script setup lang="ts">
import { containerOverflow, waterDensityNear4C } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const deltaT = ref(86)
const vol0Qt = ref(15)
const betaLiq = ref(410) // 10^-6 / C° (coolant)
const betaContainer = ref(51) // 10^-6 / C° (copper)

const overflow = computed(() =>
  containerOverflow(betaLiq.value * 1e-6, betaContainer.value * 1e-6, vol0Qt.value, deltaT.value)
)

const waterTempC = ref(4)
const waterRho = computed(() => waterDensityNear4C(waterTempC.value))

// Water density curve path from 0..10 °C
const curvePath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * 10
    const rho = waterDensityNear4C(t)
    const x = 44 + (t / 10) * 164
    const y = 168 - ((rho - 999.65) / 0.35) * 116
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

function resetDefaults() {
  deltaT.value = 86
  vol0Qt.value = 15
  betaLiq.value = 410
  betaContainer.value = 51
  waterTempC.value = 4
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          體膨脹溢流杯與水的反常密度曲線
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較液體與容器空腔的體膨脹差，並探索水在 4 °C 的密度峰值如何守護湖底生命。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 寒冬湖面結冰，為何底下的魚依然能活著？
      </div>
      大多數物質都是熱脹冷縮，唯獨純水在 <strong>0 °C → 4 °C 之間受熱反而收縮</strong>，並在 <strong>4 °C</strong> 達到最大密度！於是冬天較重的水會沉在湖底保溫，冰層則浮在水面阻擋寒風；同時汽車水箱因冷卻液 β 遠大於銅水箱，需要副水箱承接熱膨脹溢流。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="水的密度反常曲線與溢流示意圖">
          <!-- Left: Water density 0..10 C -->
          <rect x="12" y="14" width="212" height="194" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="118" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">水的密度曲線 (0–10 °C)</text>
          <line x1="44" y1="168" x2="208" y2="168" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <path :d="curvePath" fill="none" stroke="var(--phys-svg-sky-text)" stroke-width="2.8" />
          <circle :cx="44 + (waterTempC / 10) * 164" :cy="168 - ((waterRho - 999.65) / 0.35) * 116" r="6" fill="var(--phys-svg-rose-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text x="110" y="185" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">4 °C 達最大值 999.973 kg/m³</text>
          <text x="118" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-sky-text)">
            T={{ waterTempC.toFixed(1) }}°C → ρ={{ waterRho.toFixed(3) }}
          </text>

          <!-- Right: Radiator overflow -->
          <rect x="236" y="14" width="192" height="194" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="332" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">容器與液體溢流</text>
          <rect x="266" y="74" width="66" height="96" rx="6" fill="var(--phys-svg-area-sky)" stroke="var(--phys-svg-amber-text)" stroke-width="2.5" />
          <!-- Overflow spout -->
          <path d="M 332 82 L 368 82 L 368 144" fill="none" stroke="var(--phys-svg-axis)" stroke-width="4" />
          <!-- Overflow cup -->
          <rect x="352" y="138" width="44" height="32" rx="4" fill="var(--phys-svg-surface-alt)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <rect v-if="overflow > 0" x="353" :y="170 - Math.min(28, overflow * 26)" width="42" :height="Math.min(28, overflow * 26)" fill="var(--phys-svg-area-rose)" />
          <text x="332" y="192" text-anchor="middle" font-size="11" font-weight="700" :fill="overflow > 0 ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-emerald-text)'">
            溢流 ΔV = {{ overflow.toFixed(2) }} qt
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">探索水溫（0–10 °C）</span>
            <span class="font-mono">{{ waterTempC.toFixed(1) }} °C</span>
          </div>
          <USlider v-model="waterTempC" :min="0" :max="10" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">水箱升溫 ΔT</span>
            <span class="font-mono">{{ deltaT }} C°</span>
          </div>
          <USlider v-model="deltaT" :min="0" :max="100" :step="2" color="warning" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">液體膨脹係數 β_liq</span>
            <span class="font-mono">{{ betaLiq }} ×10⁻⁶ / C°</span>
          </div>
          <USlider v-model="betaLiq" :min="50" :max="1200" :step="20" color="error" @update:model-value="emit('complete')" />
        </label>

        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm">
          銅水箱 β = 51 ×10⁻⁶ / C°，容量 15 qt；溢流量 <strong class="font-mono">{{ overflow.toFixed(2) }} qt</strong>（β_liq ≤ β_cup 時不溢流）。
        </div>
      </div>
    </div>
  </section>
</template>

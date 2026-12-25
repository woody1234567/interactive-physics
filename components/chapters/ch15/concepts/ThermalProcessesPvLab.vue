<script setup lang="ts">
import { adiabaticCurvePoints, isobaricWork, isothermCurvePoints, isothermalWork } from '~/utils/ch15Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const process = ref<'isobaric' | 'isochoric' | 'isothermal' | 'adiabatic'>('isobaric')
const vRatio = ref(2.0)

const p0 = 200 // kPa
const v0 = 10 // L
const vF = computed(() => v0 * vRatio.value)

const xOf = (v: number) => 46 + ((v - 8) / 24) * 356
const yOf = (p: number) => 176 - (Math.min(260, p) / 260) * 136

const curveData = computed(() => {
  if (process.value === 'isobaric') {
    return {
      path: `M ${xOf(v0)} ${yOf(p0)} L ${xOf(vF.value)} ${yOf(p0)}`,
      area: `M ${xOf(v0)} ${yOf(0)} L ${xOf(v0)} ${yOf(p0)} L ${xOf(vF.value)} ${yOf(p0)} L ${xOf(vF.value)} ${yOf(0)} Z`,
      workJ: isobaricWork(p0 * 1000, v0 / 1000, vF.value / 1000),
      label: '等壓過程：P 恆定，面積為矩形 W = PΔV'
    }
  }
  if (process.value === 'isochoric') {
    return {
      path: `M ${xOf(v0)} ${yOf(p0)} L ${xOf(v0)} ${yOf(p0 * 0.55)}`,
      area: '',
      workJ: 0,
      label: '等容過程：V 恆定，無面積故 W = 0 J'
    }
  }
  if (process.value === 'isothermal') {
    const nRT = p0 * v0 // kPa·L = J
    const pts = isothermCurvePoints(1, nRT / 8.31, v0, vF.value, 24)
    const d = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xOf(pt.v).toFixed(1)} ${yOf(pt.p).toFixed(1)}`).join(' ')
    const area = `${d} L ${xOf(vF.value)} ${yOf(0)} L ${xOf(v0)} ${yOf(0)} Z`
    return {
      path: d,
      area,
      workJ: isothermalWork(1, nRT / 8.31, v0 / 1000, vF.value / 1000),
      label: '等溫過程：ΔU = 0，Q = W = nRT ln(V_f / V_i)'
    }
  }
  const pts = adiabaticCurvePoints(p0, v0, v0, vF.value, 5 / 3, 24)
  const d = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xOf(pt.v).toFixed(1)} ${yOf(pt.p).toFixed(1)}`).join(' ')
  const area = `${d} L ${xOf(vF.value)} ${yOf(0)} L ${xOf(v0)} ${yOf(0)} Z`
  const pEnd = pts[pts.length - 1].p
  return {
    path: d,
    area,
    workJ: 1.5 * (p0 * v0 - pEnd * vF.value),
    label: '絕熱過程（單原子）：Q = 0，曲線較陡，ΔU = −W'
  }
})

function resetDefaults() {
  process.value = 'isobaric'
  vRatio.value = 2.0
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          四大熱力學過程與 P–V 圖作功面積
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換等壓、等容、等溫與絕熱過程，即時比較曲線形狀與陰影面積代表的對外作功 W。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 為什麼液態水加熱幾乎沒作功，水蒸氣卻推走逾兩成能量？
      </div>
      在 P–V 圖上，<strong>曲線下面積就是系統對外作的功 W</strong>！液態水升溫 31 C° 體積膨脹微乎其微（面積近乎零）；氣體則大幅膨脹，同一膨脹倍率下作功排序為：<strong>等壓 &gt; 等溫 &gt; 絕熱 &gt; 等容（0 J）</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="process === 'isobaric' ? 'primary' : 'neutral'" :variant="process === 'isobaric' ? 'solid' : 'outline'" @click="process = 'isobaric'; emit('complete')">等壓 Isobaric</UButton>
      <UButton size="xs" :color="process === 'isochoric' ? 'primary' : 'neutral'" :variant="process === 'isochoric' ? 'solid' : 'outline'" @click="process = 'isochoric'; emit('complete')">等容 Isochoric</UButton>
      <UButton size="xs" :color="process === 'isothermal' ? 'primary' : 'neutral'" :variant="process === 'isothermal' ? 'solid' : 'outline'" @click="process = 'isothermal'; emit('complete')">等溫 Isothermal</UButton>
      <UButton size="xs" :color="process === 'adiabatic' ? 'primary' : 'neutral'" :variant="process === 'adiabatic' ? 'solid' : 'outline'" @click="process = 'adiabatic'; emit('complete')">絕熱 Adiabatic</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 212" class="h-auto w-full max-w-full select-none" role="img" aria-label="P-V 圖曲線下面積示意圖">
          <line x1="46" y1="176" x2="404" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line x1="46" y1="30" x2="46" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <path v-if="curveData.area" :d="curveData.area" fill="var(--phys-svg-area-indigo)" opacity="0.7" />
          <path :d="curveData.path" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="3" />
          <text x="225" y="202" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">體積 V (L)</text>
          <text x="38" y="34" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">P</text>
          <text x="225" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            {{ curveData.label }}
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label v-if="process !== 'isochoric'" class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">膨脹體積比 V_f / V_i</span>
            <span class="font-mono">{{ vRatio.toFixed(1) }}×</span>
          </div>
          <USlider v-model="vRatio" :min="1.2" :max="3.0" :step="0.1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl bg-indigo-50/70 p-4 border border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-800/50">
          <div class="text-xs text-indigo-700 dark:text-indigo-300">此過程對外作功 W（陰影面積）</div>
          <div class="mt-1 text-2xl font-extrabold font-mono text-indigo-900 dark:text-indigo-200">{{ curveData.workJ.toFixed(0) }} J</div>
        </div>
      </div>
    </div>
  </section>
</template>

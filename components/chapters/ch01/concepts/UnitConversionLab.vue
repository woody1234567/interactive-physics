<script setup lang="ts">
import {
  BMI_IMPERIAL_FACTOR,
  classifyBmi,
  computeBmiImperial,
  CONVERSION_SCENARIOS,
  evaluateConversionScenario
} from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const scenarioId = ref('speed')
const inputValue = ref(65)
const flippedIds = ref<string[]>([])

const weightLb = ref(180)
const heightIn = ref(71)

const scenario = computed(
  () => CONVERSION_SCENARIOS.find((s) => s.id === scenarioId.value) ?? CONVERSION_SCENARIOS[0]!
)

const result = computed(() =>
  evaluateConversionScenario(inputValue.value, scenario.value, flippedIds.value)
)

const bmiValue = computed(() => computeBmiImperial(weightLb.value, heightIn.value))
const bmiClass = computed(() => classifyBmi(bmiValue.value))
const bmiMarkerPercent = computed(() => {
  const clamped = Math.max(14, Math.min(36, bmiValue.value))
  return ((clamped - 14) / (36 - 14)) * 100
})

function selectScenario(id: string) {
  const next = CONVERSION_SCENARIOS.find((s) => s.id === id)
  if (!next) return
  scenarioId.value = id
  inputValue.value = next.defaultValue
  flippedIds.value = []
  emit('complete')
}

function toggleFlip(factorId: string) {
  if (flippedIds.value.includes(factorId)) {
    flippedIds.value = flippedIds.value.filter((f) => f !== factorId)
  } else {
    flippedIds.value = [...flippedIds.value, factorId]
  }
  emit('complete')
}

function isFlipped(factorId: string): boolean {
  return flippedIds.value.includes(factorId)
}

function formatNumber(val: number, precision: number): string {
  if (Math.abs(val) > 0 && Math.abs(val) < 0.001) return val.toExponential(3)
  if (Math.abs(val) >= 100000) return val.toExponential(3)
  return val.toFixed(precision)
}

function resetDefaults() {
  scenarioId.value = 'speed'
  inputValue.value = 65
  flippedIds.value = []
  weightLb.value = 180
  heightIn.value = 71
}
</script>

<template>
  <div class="space-y-6">
    <!-- Factor-Label Interactive Lab -->
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            單位因子消去法（Factor-Label）實驗室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            把每個換算比值想成「乘以 1」；試著點擊翻轉某個因子，看看單位沒消掉會發生什麼事！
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

      <!-- Background Story -->
      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 為什麼不靠死背換算乘除？
        </div>
        開車看到高速公路限速牌寫著 <span class="font-mono font-semibold">65 mi/h</span>，或看房屋廣告標示 <span class="font-mono font-semibold">1,330 ft²</span>，
        很多人常忘記到底該「乘」還是「除」。只要把單位當成代數符號一起寫在算式裡，並乘上等值於 1 的分數，當分子與分母成功對消出目標單位時，計算方向就絕對不會錯！
      </div>

      <!-- Scenario Presets -->
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="s in CONVERSION_SCENARIOS"
          :key="s.id"
          size="xs"
          :color="scenarioId === s.id ? 'primary' : 'neutral'"
          :variant="scenarioId === s.id ? 'solid' : 'outline'"
          @click="selectScenario(s.id)"
        >
          {{ s.titleZh }}
        </UButton>
      </div>

      <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        {{ scenario.subtitleZh }}
      </p>

      <!-- Value Slider -->
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span class="font-semibold text-slate-800 dark:text-slate-200">
            調整輸入數值
          </span>
          <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">
            {{ scenario.id === 'viscosity' ? inputValue.toFixed(5) : inputValue }} {{ scenario.inputUnitLabel }}
          </span>
        </div>
        <input
          v-model.number="inputValue"
          type="range"
          :min="scenario.min"
          :max="scenario.max"
          :step="scenario.step"
          class="phys-slider"
          aria-label="輸入換算數值"
          @input="emit('complete')"
        >
      </div>

      <!-- Interactive Equation Strip -->
      <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-4">
        <div class="flex flex-wrap items-center gap-3">
          <!-- Input Term -->
          <div class="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-center shadow-xs dark:border-slate-700 dark:bg-slate-900">
            <div class="text-[11px] font-medium text-slate-500 dark:text-slate-400">原始物理量</div>
            <div class="mt-0.5 font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              {{ scenario.id === 'viscosity' ? inputValue.toFixed(5) : inputValue }}
              <span class="text-indigo-600 dark:text-indigo-400">{{ scenario.inputUnitLabel }}</span>
            </div>
          </div>

          <!-- Conversion Factor Cards (Clickable to Flip) -->
          <template v-for="factor in scenario.factors" :key="factor.id">
            <span class="text-lg font-bold text-slate-400 dark:text-slate-500">×</span>
            <button
              type="button"
              class="group flex cursor-pointer flex-col items-center rounded-xl border px-3.5 py-2 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
              :class="
                isFlipped(factor.id)
                  ? 'border-rose-400 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/40'
                  : 'border-indigo-300 bg-white hover:border-indigo-500 dark:border-indigo-800 dark:bg-slate-900 dark:hover:border-indigo-500'
              "
              @click="toggleFlip(factor.id)"
            >
              <span class="text-[11px] font-semibold" :class="isFlipped(factor.id) ? 'text-rose-700 dark:text-rose-300' : 'text-indigo-700 dark:text-indigo-300'">
                {{ factor.labelZh }}（點擊翻轉）
              </span>
              <div class="mt-1 flex flex-col items-center font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                <span class="px-1">
                  {{ isFlipped(factor.id) ? Number(factor.denValue.toFixed(3)) : Number(factor.numValue.toFixed(3)) }}
                  {{ isFlipped(factor.id) ? factor.denUnit : factor.numUnit }}
                </span>
                <span class="my-0.5 h-[1.5px] w-full bg-slate-500 dark:bg-slate-400" />
                <span class="px-1">
                  {{ isFlipped(factor.id) ? Number(factor.numValue.toFixed(3)) : Number(factor.denValue.toFixed(3)) }}
                  {{ isFlipped(factor.id) ? factor.numUnit : factor.denUnit }}
                </span>
              </div>
            </button>
          </template>

          <span class="text-lg font-bold text-slate-400 dark:text-slate-500">=</span>

          <!-- Result Card -->
          <div
            class="rounded-xl border px-4 py-2.5 text-center"
            :class="
              result.isValid
                ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40'
                : 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40'
            "
          >
            <div
              class="text-[11px] font-semibold"
              :class="result.isValid ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'"
            >
              {{ result.isValid ? '單位對消成功！' : '單位未正確消去！' }}
            </div>
            <div class="mt-0.5 font-mono text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {{ formatNumber(result.value, scenario.precision) }}
              <span :class="result.isValid ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'">
                {{ result.formattedUnit }}
              </span>
            </div>
          </div>
        </div>

        <UAlert
          :color="result.isValid ? 'success' : 'error'"
          variant="soft"
          :icon="result.isValid ? 'i-lucide-check-circle-2' : 'i-lucide-alert-triangle'"
          :title="result.isValid ? `目標單位「${scenario.targetUnitLabel}」驗證通過` : `目前殘留單位為「${result.formattedUnit}」，目標應為「${scenario.targetUnitLabel}」`"
          :description="result.isValid
            ? '所有舊單位在分子與分母中恰好完全對消，只留下目標單位，代表乘除順序完全正確。'
            : '當你把換算因子上下翻轉時，原本應該消去的單位反而被平方保留下來！再次點擊標紅色的因子即可修正。'"
        />
      </div>
    </section>

    <!-- Applied Case: BMI Metric vs Imperial -->
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            生活應用：為什麼英制 BMI 公式多了一個常數 703？
          </h3>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            由 <span class="font-mono">BMI = m(kg) / h(m)²</span> 出發，代入 <span class="font-mono">1 kg = 2.205 lb</span> 與 <span class="font-mono">1 m = 39.37 in.</span>，常數恰為 <span class="font-mono">{{ BMI_IMPERIAL_FACTOR.toFixed(1) }}</span>。
          </p>
        </div>
        <UBadge :color="bmiClass.color" variant="subtle" size="sm" class="self-start sm:self-auto">
          BMI {{ bmiValue.toFixed(1) }} · {{ bmiClass.labelZh }}
        </UBadge>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div class="space-y-3 min-w-0">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-medium">
              <span class="text-slate-700 dark:text-slate-300">體重（磅 / 公斤）</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ weightLb }} lb（{{ (weightLb / 2.205).toFixed(1) }} kg）</span>
            </div>
            <input v-model.number="weightLb" type="range" min="90" max="280" step="1" class="phys-slider" @input="emit('complete')">
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs font-medium">
              <span class="text-slate-700 dark:text-slate-300">身高（英吋 / 公尺）</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ heightIn }} in.（{{ (heightIn / 12 / 3.281).toFixed(2) }} m）</span>
            </div>
            <input v-model.number="heightIn" type="range" min="55" max="82" step="1" class="phys-slider-amber" @input="emit('complete')">
          </div>
        </div>

        <div class="min-w-0 flex flex-col justify-center space-y-2 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div class="font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            BMI = 703.0 × ({{ weightLb }} / {{ heightIn }}²) = <strong class="text-base">{{ bmiValue.toFixed(1) }}</strong> kg/m²
          </div>
          <!-- BMI Bar -->
          <div class="relative mt-2 h-4 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 flex">
            <div class="h-full bg-sky-400" style="width: 20.5%" />
            <div class="h-full bg-emerald-500" style="width: 29.5%" />
            <div class="h-full bg-amber-400" style="width: 22.7%" />
            <div class="h-full bg-rose-500" style="width: 27.3%" />
            <div
              class="absolute top-0 h-full w-1.5 -translate-x-1/2 rounded-full bg-slate-900 ring-2 ring-white dark:bg-white dark:ring-slate-900"
              :style="{ left: `${bmiMarkerPercent}%` }"
            />
          </div>
          <div class="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>14</span>
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>36</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

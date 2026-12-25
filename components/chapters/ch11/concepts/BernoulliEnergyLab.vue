<script setup lang="ts">
import {
  WATER_DENSITY_4C,
  calcBernoulliPressure,
  calcBernoulliTerms,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const p1Kpa = ref(150)
const v1Ms = ref(2.0)
const v2Ms = ref(6.0)
const y1M = ref(0.0)
const y2M = ref(0.0)

const t1 = computed(() => calcBernoulliTerms(p1Kpa.value * 1000, WATER_DENSITY_4C, v1Ms.value, y1M.value))
const p2Pa = computed(() =>
  calcBernoulliPressure(p1Kpa.value * 1000, v1Ms.value, y1M.value, v2Ms.value, y2M.value, WATER_DENSITY_4C)
)
const t2 = computed(() => calcBernoulliTerms(p2Pa.value, WATER_DENSITY_4C, v2Ms.value, y2M.value))

const maxBar = computed(() => Math.max(t1.value.totalHead, 10000))
const barH = (val: number) => Math.max(0, (Math.max(0, val) / maxBar.value) * 140)

function applyPreset(p1: number, v1: number, v2: number, y1: number, y2: number) {
  p1Kpa.value = p1
  v1Ms.value = v1
  v2Ms.value = v2
  y1M.value = y1
  y2M.value = y2
  emit('complete')
}

function resetDefaults() {
  applyPreset(150, 2, 6, 0, 0)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          伯努利方程式：三項能量密度守恆圖
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          動態比較兩點之間的靜壓 P、動壓 ½ρv² 與位壓 ρgy 堆疊柱狀圖，驗證總能量密度守恆。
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

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 壓力、速度與高度，如何在水流中互換能量？
      </div>
      伯努利方程式 <strong>P + ½ρv² + ρgy = 常數</strong> 其實就是流體版的「功能定理」：每一項單位都是 Pa（等價於 J/m³，單位體積的能量）。水流進窄段加速時，增加的動壓 ½ρv² 必須靠「靜壓力 P 下降」來支付；而當 v₁ = v₂ 時，方程式就會退化回熟悉的靜水壓公式！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(150, 2, 6, 0, 0)">水平文氏管加速</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(150, 2, 2, 0, 5)">等速抬高 5 m (靜水壓特例)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(180, 1, 7, 4, 0)">高處流向低處窄管</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 245" class="h-auto w-full max-w-full select-none" role="img" aria-label="伯努利三項堆疊能量柱狀圖">
          <!-- Baseline -->
          <line x1="40" y1="196" x2="395" y2="196" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <line x1="40" y1="56" x2="395" y2="56" stroke="var(--phys-svg-grid)" stroke-dasharray="4 4" stroke-width="1" />
          <text x="44" y="48" font-size="10" font-weight="600" fill="var(--phys-svg-muted)">
            總能量密度常數：{{ (t1.totalHead / 1000).toFixed(1) }} kPa (kJ/m³)
          </text>

          <!-- Bar 1 (Point 1) -->
          <rect x="86" :y="196 - barH(t1.staticPressure)" width="78" :height="barH(t1.staticPressure)" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="1.5" />
          <rect x="86" :y="196 - barH(t1.staticPressure) - barH(t1.dynamicPressure)" width="78" :height="barH(t1.dynamicPressure)" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="1.5" />
          <rect x="86" :y="196 - barH(t1.staticPressure) - barH(t1.dynamicPressure) - barH(t1.hydrostaticTerm)" width="78" :height="barH(t1.hydrostaticTerm)" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="1.5" />
          <text x="125" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">位置 1</text>

          <!-- Bar 2 (Point 2) -->
          <rect x="234" :y="196 - barH(t2.staticPressure)" width="78" :height="barH(t2.staticPressure)" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="1.5" />
          <rect x="234" :y="196 - barH(t2.staticPressure) - barH(t2.dynamicPressure)" width="78" :height="barH(t2.dynamicPressure)" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="1.5" />
          <rect x="234" :y="196 - barH(t2.staticPressure) - barH(t2.dynamicPressure) - barH(t2.hydrostaticTerm)" width="78" :height="barH(t2.hydrostaticTerm)" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="1.5" />
          <text x="273" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">位置 2</text>

          <!-- Legend -->
          <rect x="332" y="84" width="12" height="12" rx="2" fill="var(--phys-svg-area-indigo)" stroke="var(--phys-svg-indigo-text)" stroke-width="1.2" />
          <text x="350" y="94" font-size="10" fill="var(--phys-svg-text)">靜壓 P</text>
          <rect x="332" y="108" width="12" height="12" rx="2" fill="var(--phys-svg-area-amber)" stroke="var(--phys-svg-amber-text)" stroke-width="1.2" />
          <text x="350" y="118" font-size="10" fill="var(--phys-svg-text)">動壓 ½ρv²</text>
          <rect x="332" y="132" width="12" height="12" rx="2" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="1.2" />
          <text x="350" y="142" font-size="10" fill="var(--phys-svg-text)">位壓 ρgy</text>

          <text
            v-if="p2Pa < 0"
            x="273"
            y="186"
            text-anchor="middle"
            font-size="10"
            font-weight="700"
            fill="var(--phys-svg-rose-text)"
          >
            負壓警告（空化風險）
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-3">
          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">位置 1 靜壓 P₁</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ p1Kpa }} kPa</span>
            </div>
            <USlider v-model="p1Kpa" :min="60" :max="240" :step="5" color="primary" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">位置 1 流速 v₁</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ v1Ms.toFixed(1) }} m/s</span>
            </div>
            <USlider v-model="v1Ms" :min="0" :max="8" :step="0.5" color="warning" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">位置 2 流速 v₂</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ v2Ms.toFixed(1) }} m/s</span>
            </div>
            <USlider v-model="v2Ms" :min="0" :max="12" :step="0.5" color="warning" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-emerald-700 dark:text-emerald-300">位置 2 相對高度 y₂ (y₁ = {{ y1M.toFixed(1) }} m)</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ y2M.toFixed(1) }} m</span>
            </div>
            <USlider v-model="y2M" :min="0" :max="10" :step="0.5" color="success" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">求得位置 2 靜壓 P₂</div>
            <div class="mt-0.5 text-base font-bold font-mono" :class="p2Pa < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-indigo-700 dark:text-indigo-300'">
              {{ formatCompact(p2Pa / 1000, 1) }} kPa
            </div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">動壓變化 Δ(½ρv²)</div>
            <div class="mt-0.5 text-base font-bold font-mono text-amber-700 dark:text-amber-300">
              {{ ((t2.dynamicPressure - t1.dynamicPressure) / 1000).toFixed(1) }} kPa
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  SPECIFIC_HEAT_MATERIALS,
  calorimetryFinalTemp,
  joulesToKwh,
  sensibleHeat
} from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const hotId = ref('copper')
const hotMassKg = ref(0.5)
const hotTempC = ref(95)
const waterMassKg = ref(0.5)
const waterTempC = ref(20)

const hotMat = computed(
  () => SPECIFIC_HEAT_MATERIALS.find((m) => m.id === hotId.value) ?? SPECIFIC_HEAT_MATERIALS[3]
)

const tFinal = computed(() =>
  calorimetryFinalTemp([
    { massKg: hotMassKg.value, c: hotMat.value.c, initialTempC: hotTempC.value },
    { massKg: waterMassKg.value, c: 4186, initialTempC: waterTempC.value }
  ])
)
const qExchanged = computed(() => sensibleHeat(4186, waterMassKg.value, Math.max(0, tFinal.value - waterTempC.value)))
const showerKwh = computed(() => joulesToKwh(sensibleHeat(4186, 120, 46)))

function resetDefaults() {
  hotId.value = 'copper'
  hotMassKg.value = 0.5
  hotTempC.value = 95
  waterMassKg.value = 0.5
  waterTempC.value = 20
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          絕熱量熱混合器：Q_gained = Q_lost
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          將高溫金屬投入冷水，即時比較不同比熱 c 對最終平衡溫度與熱量交換的影響。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼正午沙子燙腳，旁邊的海水卻很涼爽？
      </div>
      物體本身擁有的是「內能」，<strong>熱（Heat）</strong>僅指因溫差而在系統間傳遞的能量。水的比熱 <strong>c = 4186 J/(kg·C°)</strong> 遠高於金屬與沙子，因此投入一塊 95 °C 的等質量銅塊，水溫幾乎動也沒動！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in SPECIFIC_HEAT_MATERIALS.filter((m) => ['lead', 'copper', 'steel', 'aluminum', 'water'].includes(m.id))"
        :key="item.id"
        size="xs"
        :color="hotId === item.id ? 'warning' : 'neutral'"
        :variant="hotId === item.id ? 'solid' : 'outline'"
        @click="hotId = item.id; emit('complete')"
      >
        高溫物：{{ item.nameZh }} ({{ item.c }})
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="絕熱量熱混合平衡溫度示意圖">
          <!-- Insulated calorimeter box -->
          <rect x="34" y="24" width="372" height="162" rx="14" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2" stroke-dasharray="6 3" />
          <text x="220" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-muted)">
            絕熱量熱器（熱量不外漏）
          </text>

          <!-- Temperature bars -->
          <text x="86" y="170" text-anchor="middle" font-size="10" fill="var(--phys-svg-sky-text)">冷水初溫</text>
          <rect x="64" :y="154 - waterTempC * 0.9" width="44" :height="Math.max(8, waterTempC * 0.9)" rx="4" fill="var(--phys-svg-area-sky)" stroke="var(--phys-svg-sky-text)" stroke-width="1.8" />
          <text x="86" :y="148 - waterTempC * 0.9" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-sky-text)">{{ waterTempC }}°C</text>

          <text x="220" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">平衡終溫</text>
          <rect x="190" :y="154 - tFinal * 0.9" width="60" :height="Math.max(8, tFinal * 0.9)" rx="6" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="2.2" />
          <text x="220" :y="146 - tFinal * 0.9" text-anchor="middle" font-size="12" font-weight="800" fill="var(--phys-svg-emerald-text)">{{ tFinal.toFixed(1) }}°C</text>

          <text x="354" y="170" text-anchor="middle" font-size="10" fill="var(--phys-svg-rose-text)">{{ hotMat.nameZh }}初溫</text>
          <rect x="332" :y="154 - hotTempC * 0.9" width="44" :height="Math.max(8, hotTempC * 0.9)" rx="4" fill="var(--phys-svg-area-rose)" stroke="var(--phys-svg-rose-text)" stroke-width="1.8" />
          <text x="354" :y="148 - hotTempC * 0.9" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">{{ hotTempC }}°C</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-3">
          <label class="block space-y-1">
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-semibold text-rose-700 dark:text-rose-300">高溫{{ hotMat.nameZh }}質量</span>
              <span class="font-mono">{{ hotMassKg.toFixed(2) }} kg</span>
            </div>
            <USlider v-model="hotMassKg" :min="0.1" :max="2" :step="0.1" color="error" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">高溫物初溫</span>
              <span class="font-mono">{{ hotTempC }} °C</span>
            </div>
            <USlider v-model="hotTempC" :min="40" :max="100" :step="1" color="warning" @update:model-value="emit('complete')" />
          </label>
          <label class="block space-y-1">
            <div class="flex justify-between text-xs sm:text-sm">
              <span class="font-semibold text-sky-700 dark:text-sky-300">冷水質量（初溫 {{ waterTempC }} °C）</span>
              <span class="font-mono">{{ waterMassKg.toFixed(2) }} kg</span>
            </div>
            <USlider v-model="waterMassKg" :min="0.1" :max="2" :step="0.1" color="primary" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">交換熱量 Q</div>
            <div class="mt-0.5 text-base font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ (qExchanged / 1000).toFixed(1) }} kJ</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">120 kg 熱水澡 (15→61°C)</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ showerKwh.toFixed(1) }} kWh</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

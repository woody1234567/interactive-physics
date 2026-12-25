<script setup lang="ts">
import { thermocoupleVoltageMv } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const sampleTempC = ref(120)
const selectedSensor = ref<'thermocouple' | 'platinum' | 'mercury' | 'infrared'>('thermocouple')

const sensors = {
  mercury: { name: '水銀溫度計', prop: '液體體積熱膨脹', min: -39, max: 356, color: 'amber' as const },
  thermocouple: { name: '銅－康銅熱電偶', prop: '雙金屬接點溫差電壓', min: -270, max: 2300, color: 'indigo' as const },
  platinum: { name: '白金電阻溫度計', prop: '金屬電阻隨溫度變化', min: -270, max: 1700, color: 'emerald' as const },
  infrared: { name: '紅外線熱顯像儀', prop: '表面熱輻射強度分布', min: -40, max: 2000, color: 'rose' as const }
}

const active = computed(() => sensors[selectedSensor.value])
const inRange = computed(() => sampleTempC.value >= active.value.min && sampleTempC.value <= active.value.max)
const tcVoltage = computed(() => thermocoupleVoltageMv(sampleTempC.value))

// Simple thermal-camera pseudo-color
const thermalColor = computed(() => {
  const t = Math.max(0, Math.min(1, (sampleTempC.value + 50) / 1000))
  if (t < 0.25) return 'var(--phys-svg-area-indigo)'
  if (t < 0.5) return 'var(--phys-svg-area-emerald)'
  if (t < 0.75) return 'var(--phys-svg-area-amber)'
  return 'var(--phys-svg-area-rose)'
})

function resetDefaults() {
  sampleTempC.value = 120
  selectedSensor.value = 'thermocouple'
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          測溫性質與熱顯像儀器探索器
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較不同溫度計的量測範圍與物理感測機制，判斷目標溫度是否超出儀器極限。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 不能靠水銀棒量測 1500 °C 鋼水，工程師怎麼辦？
      </div>
      每一種溫度計都需要一項「隨溫度穩定變化」的<strong>測溫性質（Thermometric Property）</strong>。水銀在 −39 °C 就會凍結、356 °C 就沸騰；面對極端環境，我們必須改用雙金屬接點的<strong>熱電偶電壓</strong>、<strong>白金電阻</strong>或非接觸式的<strong>紅外線熱顯像</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="(item, key) in sensors"
        :key="key"
        size="xs"
        :color="selectedSensor === key ? 'primary' : 'neutral'"
        :variant="selectedSensor === key ? 'solid' : 'outline'"
        @click="selectedSensor = key as any; emit('complete')"
      >
        {{ item.name }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 210" class="h-auto w-full max-w-full select-none" role="img" aria-label="四種溫度計量測範圍條圖">
          <!-- Scale bar -->
          <line x1="112" y1="172" x2="412" y2="172" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <g v-for="t in [-270, 0, 500, 1000, 1500, 2300]" :key="t">
            <text :x="112 + ((t + 270) / 2570) * 300" y="188" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">{{ t }}</text>
          </g>
          <text x="262" y="204" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">適用溫度範圍 (°C)</text>

          <!-- Range bars -->
          <g v-for="(item, key, idx) in sensors" :key="key">
            <text x="104" :y="44 + idx * 34" text-anchor="end" font-size="11" :font-weight="selectedSensor === key ? 700 : 400" fill="var(--phys-svg-text)">
              {{ item.name.slice(0, 6) }}
            </text>
            <rect
              :x="112 + ((item.min + 270) / 2570) * 300"
              :y="32 + idx * 34"
              :width="Math.max(8, ((item.max - item.min) / 2570) * 300)"
              height="16"
              rx="4"
              :fill="selectedSensor === key ? thermalColor : 'var(--phys-svg-grid)'"
              :stroke="selectedSensor === key ? 'var(--phys-svg-indigo-text)' : 'var(--phys-svg-muted)'"
              stroke-width="1.5"
            />
          </g>

          <!-- Active sample temp cursor -->
          <line
            :x1="112 + ((sampleTempC + 270) / 2570) * 300"
            y1="20"
            :x2="112 + ((sampleTempC + 270) / 2570) * 300"
            y2="172"
            stroke="var(--phys-svg-rose-text)"
            stroke-width="2"
            stroke-dasharray="4 3"
          />
          <text :x="Math.min(378, Math.max(146, 112 + ((sampleTempC + 270) / 2570) * 300))" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">
            目標 {{ sampleTempC }} °C
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <label class="block space-y-2">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">待測物體溫度</span>
            <span class="font-mono font-bold">{{ sampleTempC }} °C</span>
          </div>
          <USlider v-model="sampleTempC" :min="-200" :max="2000" :step="10" color="error" @update:model-value="emit('complete')" />
        </label>

        <div class="rounded-xl p-3.5 border text-xs sm:text-sm space-y-1.5" :class="inRange ? 'bg-emerald-50/70 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50' : 'bg-rose-50/70 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50'">
          <div class="font-bold">{{ active.name }} · {{ inRange ? '在量測範圍內' : '超出量測範圍！' }}</div>
          <div class="text-slate-700 dark:text-slate-300">測溫性質：{{ active.prop }}</div>
          <div class="text-slate-600 dark:text-slate-400 font-mono">範圍：{{ active.min }} °C ~ {{ active.max }} °C</div>
        </div>

        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm">
          銅－康銅熱電偶估算電壓（相對 0 °C 冰浴）：<strong class="font-mono text-indigo-700 dark:text-indigo-300">{{ tcVoltage.toFixed(2) }} mV</strong>
        </div>
      </div>
    </div>
  </section>
</template>

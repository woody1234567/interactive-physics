<script setup lang="ts">
import {
  formatPowerOfTen,
  getMetricPrefixForExponent,
  getNearestScaleExample,
  LENGTH_SCALE_EXAMPLES,
  METRIC_PREFIXES,
  QUANTITY_BREAKDOWNS,
  UNIT_SYSTEM_ROWS
} from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const exponent = ref(0)
const selectedQuantityId = ref('force')

const nearestExample = computed(() => getNearestScaleExample(exponent.value))
const nearestPrefix = computed(() => getMetricPrefixForExponent(exponent.value))
const selectedQuantity = computed(
  () => QUANTITY_BREAKDOWNS.find((q) => q.id === selectedQuantityId.value) ?? QUANTITY_BREAKDOWNS[0]!
)

// Map exponent [-15, 12] onto SVG x [36, 404]
const scaleTicks = [-15, -12, -9, -6, -3, 0, 3, 6, 9, 12]
function expToX(exp: number): number {
  return 36 + ((exp + 15) / 27) * 368
}

function markInteracted() {
  emit('complete')
}

function selectPreset(exp: number) {
  exponent.value = exp
  markInteracted()
}

function selectQuantity(id: string) {
  selectedQuantityId.value = id
  markInteracted()
}

function resetDefaults() {
  exponent.value = 0
  selectedQuantityId.value = 'force'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Main Interactive Lab Card -->
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            尺度尺規探索器：從原子核到行星軌道
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖動對數尺度滑桿，觀察 10 的冪次前綴如何涵蓋橫跨 27 個數量級的物理世界。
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
      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 沒有統一尺規會發生什麼事？
        </div>
        在跨國太空任務與精密醫療領域，只要有一組團隊使用英尺（ft）、另一組使用公尺（m），就可能導致探測器偏離軌道甚至墜毀。
        為了讓全球科學家能準確溝通並重現實驗結果，國際社會建立了一套以自然常數為基準的單位制（SI），並搭配「十進位前綴」來輕鬆標記從質子直徑到太陽系尺度的各種長度。
      </div>

      <!-- Scale Slider & Presets -->
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <label class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
            長度數量級：<span class="font-mono text-indigo-700 dark:text-indigo-300">{{ formatPowerOfTen(exponent) }} m</span>
          </label>
          <UBadge color="primary" variant="subtle" size="sm">
            最近前綴：{{ nearestPrefix.symbol === '—' ? '無前綴 (m)' : `${nearestPrefix.symbol} (${nearestPrefix.nameEn})` }}
          </UBadge>
        </div>

        <input
          v-model.number="exponent"
          type="range"
          min="-15"
          max="12"
          step="1"
          class="phys-slider"
          aria-label="長度數量級滑桿"
          @input="markInteracted"
        >

        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="ex in LENGTH_SCALE_EXAMPLES.filter((e) => [-15, -9, -6, -3, 0, 3, 6, 9, 12].includes(e.exponent))"
            :key="ex.exponent"
            size="xs"
            :color="exponent === ex.exponent ? 'primary' : 'neutral'"
            :variant="exponent === ex.exponent ? 'solid' : 'outline'"
            @click="selectPreset(ex.exponent)"
          >
            {{ formatPowerOfTen(ex.exponent) }} m
          </UButton>
        </div>
      </div>

      <!-- Responsive Log Scale SVG -->
      <div class="min-w-0 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 132" class="h-auto w-full max-w-full select-none" role="img" aria-label="對數尺度尺規圖">
          <!-- Colored Region Bands -->
          <rect :x="expToX(-15)" y="44" :width="expToX(-4.5) - expToX(-15)" height="12" rx="6" fill="var(--phys-svg-area-indigo)" />
          <rect :x="expToX(-4.5)" y="44" :width="expToX(4.5) - expToX(-4.5)" height="12" rx="6" fill="var(--phys-svg-area-emerald)" />
          <rect :x="expToX(4.5)" y="44" :width="expToX(12) - expToX(4.5)" height="12" rx="6" fill="var(--phys-svg-area-amber)" />

          <!-- Region labels -->
          <text :x="(expToX(-15) + expToX(-4.5)) / 2" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-indigo-text)">
            微觀尺度（顯微／原子）
          </text>
          <text :x="(expToX(-4.5) + expToX(4.5)) / 2" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-emerald-text)">
            日常與地理尺度
          </text>
          <text :x="(expToX(4.5) + expToX(12)) / 2" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-amber-text)">
            巨觀／天文尺度
          </text>

          <!-- Baseline & Ticks -->
          <line x1="36" y1="68" x2="404" y2="68" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <g v-for="t in scaleTicks" :key="t">
            <line :x1="expToX(t)" y1="62" :x2="expToX(t)" y2="74" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <text :x="expToX(t)" y="90" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">
              {{ formatPowerOfTen(t) }}
            </text>
          </g>

          <!-- Active Pointer -->
          <line
            :x1="expToX(exponent)"
            y1="40"
            :x2="expToX(exponent)"
            y2="78"
            stroke="var(--phys-svg-indigo-text)"
            stroke-width="2.5"
            stroke-dasharray="3 2"
          />
          <circle
            :cx="expToX(exponent)"
            cy="50"
            r="7"
            fill="var(--phys-svg-indigo-text)"
            stroke="var(--phys-svg-point-stroke)"
            stroke-width="2.5"
          />
          <text x="220" y="116" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--phys-svg-text)">
            目前焦點：{{ nearestExample.labelZh }}（約 {{ formatPowerOfTen(nearestExample.exponent) }} m）
          </text>
        </svg>
      </div>

      <!-- KPI Highlight Pair -->
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <div class="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            對應的物理現象實例
          </div>
          <div class="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
            {{ nearestExample.labelZh }}
          </div>
          <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {{ nearestExample.detailZh }}
          </p>
        </div>

        <div class="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
          <div class="text-xs font-semibold text-amber-800 dark:text-amber-300">
            SI 前綴倍率與讀法
          </div>
          <div class="mt-1 text-base font-bold font-mono text-slate-900 dark:text-slate-100">
            1 {{ nearestPrefix.symbol === '—' ? 'm' : `${nearestPrefix.symbol}m` }} = {{ formatPowerOfTen(nearestPrefix.exponent) }} m
          </div>
          <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            中文前綴「{{ nearestPrefix.nameZh }}」・英文 <span class="font-mono">{{ nearestPrefix.nameEn }}</span>（差異 3 個數量級即乘除 1,000）。
          </p>
        </div>
      </div>
    </section>

    <!-- Unit Systems & Base vs Derived Breakdown -->
    <section class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <!-- Left: 3 Unit Systems Comparison -->
      <div class="min-w-0 lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
        <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">
          三大常用單位制對照
        </h3>
        <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          物理學最推薦使用 SI 國際單位制；CGS 常見於微觀或流體黏滯度計算；BE（英制工程制）仍見於部分工程圖面。
        </p>
        <div class="w-full overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr class="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                <th class="py-2 pr-3 font-semibold">物理量</th>
                <th class="py-2 pr-3 font-semibold text-indigo-700 dark:text-indigo-300">SI 制</th>
                <th class="py-2 pr-3 font-semibold">CGS 制</th>
                <th class="py-2 font-semibold">BE 英制</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
              <tr v-for="row in UNIT_SYSTEM_ROWS" :key="row.quantityEn">
                <td class="py-2.5 pr-3 font-medium">
                  {{ row.quantityZh }} <span class="text-[11px] text-slate-400">({{ row.quantityEn }})</span>
                </td>
                <td class="py-2.5 pr-3 font-mono font-semibold text-indigo-700 dark:text-indigo-300">{{ row.si }}</td>
                <td class="py-2.5 pr-3 font-mono">{{ row.cgs }}</td>
                <td class="py-2.5 font-mono">{{ row.be }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <UAlert
          color="primary"
          variant="soft"
          icon="i-lucide-atom"
          title="現代標準為什麼改用自然常數？"
          description="鉑銥合金標準尺會隨溫度與時間微幅變化；現代改以光速 c = 299,792,458 m/s 定義公尺、以銫-133 原子鐘 9,192,631,770 次電磁波振盪定義秒，讓全球實驗室都能獨立重現標準。"
        />
      </div>

      <!-- Right: Base vs Derived Interactive Inspector -->
      <div class="min-w-0 lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
        <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">
          基本單位（Base）vs 衍生單位（Derived）
        </h3>
        <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          點選下列物理量，看看它屬於基本標準，還是由基本單位組合而成的衍生單位。
        </p>

        <div class="flex flex-wrap gap-2">
          <UButton
            v-for="q in QUANTITY_BREAKDOWNS"
            :key="q.id"
            size="xs"
            :color="selectedQuantityId === q.id ? (q.kind === 'base' ? 'success' : 'secondary') : 'neutral'"
            :variant="selectedQuantityId === q.id ? 'solid' : 'outline'"
            @click="selectQuantity(q.id)"
          >
            {{ q.nameZh }} ({{ q.symbol }})
          </UButton>
        </div>

        <div
          class="rounded-xl border p-4 space-y-2"
          :class="
            selectedQuantity.kind === 'base'
              ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/30'
              : 'border-amber-200 bg-amber-50/50 dark:border-amber-900/60 dark:bg-amber-950/30'
          "
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900 dark:text-slate-100">
              {{ selectedQuantity.nameZh }}（{{ selectedQuantity.nameEn }}）
            </span>
            <UBadge
              :color="selectedQuantity.kind === 'base' ? 'success' : 'warning'"
              variant="subtle"
              size="xs"
            >
              {{ selectedQuantity.kind === 'base' ? 'SI 基本單位' : '衍生單位' }}
            </UBadge>
          </div>
          <div class="font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {{ selectedQuantity.unit }}
          </div>
          <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {{ selectedQuantity.formulaNote }}
          </p>
        </div>

        <!-- Compact Prefix Reference Strip -->
        <div class="pt-1">
          <div class="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
            常用前綴速查（點擊可連動上方尺規）
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th class="py-1.5 pr-2">符號</th>
                  <th class="py-1.5 pr-2">名稱</th>
                  <th class="py-1.5">倍率</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                <tr
                  v-for="p in METRIC_PREFIXES.filter((item) => [12, 9, 6, 3, -2, -3, -6, -9, -12, -15].includes(item.exponent))"
                  :key="p.exponent"
                  class="cursor-pointer transition-colors hover:bg-indigo-50/60 dark:hover:bg-indigo-950/30"
                  @click="selectPreset(p.exponent)"
                >
                  <td class="py-1.5 pr-2 font-mono font-bold text-indigo-700 dark:text-indigo-300">{{ p.symbol }}</td>
                  <td class="py-1.5 pr-2 text-slate-700 dark:text-slate-300">{{ p.nameZh }} ({{ p.nameEn }})</td>
                  <td class="py-1.5 font-mono text-slate-600 dark:text-slate-400">{{ formatPowerOfTen(p.exponent) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

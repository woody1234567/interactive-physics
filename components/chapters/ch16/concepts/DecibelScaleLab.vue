<script setup lang="ts">
import {
  FM_CONTOURS,
  FM_FREQUENCIES,
  combinedIdenticalSourcesDb,
  freqToLogX,
  intensityFromDb
} from '~/utils/ch16Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const singleDb = ref(65)
const sourceCount = ref(2)
const probeFreq = ref(1000)

const totalDb = computed(() => combinedIdenticalSourcesDb(singleDb.value, sourceCount.value))
const singleIntensity = computed(() => intensityFromDb(singleDb.value))
const totalIntensity = computed(() => intensityFromDb(totalDb.value))
const deltaDb = computed(() => totalDb.value - singleDb.value)
const approxLoudnessRatio = computed(() => Math.pow(2, deltaDb.value / 10))

// Fletcher-Munson SVG mapping
const xMin = 48
const xMax = 412
const yTop = 20
const yBottom = 175
function dbToY(db: number) {
  // db from -10 to 130
  const ratio = (db - -10) / 140
  return yBottom - ratio * (yBottom - yTop)
}

function contourPath(values: number[]) {
  return values
    .map((db, idx) => `${freqToLogX(FM_FREQUENCIES[idx], xMin, xMax).toFixed(1)},${dbToY(db).toFixed(1)}`)
    .join(' ')
}

const probeX = computed(() => freqToLogX(probeFreq.value, xMin, xMax))

const everydayRef = [
  { label: '聽覺閾值', db: 0 },
  { label: '輕聲耳語', db: 20 },
  { label: '正常對話', db: 65 },
  { label: '市區車內', db: 80 },
  { label: '搖滾演唱會', db: 120 },
  { label: '痛閾', db: 130 }
]

function resetDefaults() {
  singleDb.value = 65
  sourceCount.value = 2
  probeFreq.value = 1000
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            分貝對數計與人耳等響曲線（Fletcher–Munson）
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            體會「+3 dB = 兩倍強度、+10 dB = 約兩倍大聲」，並檢視人耳對不同頻率的敏感度差異。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 為何 200 W 音響聽起來只比 20 W 大聲一倍？
        </div>
        人耳能偵測的聲強範圍橫跨 <strong>12 個數量級</strong>（10⁻¹² 到 1 W/m²）！因此物理學改用對數刻度：<strong>β = 10 log₁₀(I / I₀)</strong>。兩個人同時用 65 dB 說話，總音量並不是 130 dB，而是 68 dB！而且人耳對 1–5 kHz 最靈敏，在極小音量下低音與高音會顯得特別微弱。
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <!-- Left: Multi-source dB calculator -->
        <div class="lg:col-span-5 min-w-0 space-y-4">
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>單一聲源分貝 β₁</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ singleDb }} dB</span>
              </div>
              <USlider v-model="singleDb" :min="20" :max="110" :step="1" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>相同聲源數量 N（並聯發聲）</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ sourceCount }} 個</span>
              </div>
              <USlider v-model="sourceCount" :min="1" :max="20" :step="1" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UButton v-for="refItem in everydayRef" :key="refItem.label" size="xs" variant="soft" color="neutral" @click="singleDb = Math.max(20, Math.min(110, refItem.db)); emit('complete')">
                {{ refItem.label }} {{ refItem.db }}
              </UButton>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">疊加後總分貝 β</div>
              <div class="text-2xl font-extrabold text-indigo-700 dark:text-indigo-200">{{ totalDb.toFixed(1) }} dB</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">+{{ deltaDb.toFixed(1) }} dB</div>
            </div>
            <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-3">
              <div class="text-[11px] text-emerald-700 dark:text-emerald-300">主觀響度倍率</div>
              <div class="text-2xl font-extrabold text-emerald-700 dark:text-emerald-200">≈ {{ approxLoudnessRatio.toFixed(2) }}×</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">聲強倍率 {{ sourceCount }}×</div>
            </div>
          </div>

          <div class="text-xs text-slate-600 dark:text-slate-400 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 p-3 font-mono">
            I₁ = {{ singleIntensity.toExponential(2) }} W/m²<br>
            I_total = {{ totalIntensity.toExponential(2) }} W/m²
          </div>
        </div>

        <!-- Right: Fletcher-Munson curves SVG -->
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4 space-y-3">
          <div class="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <span>人耳等響曲線（橫軸：對數頻率）</span>
            <span class="text-rose-600 dark:text-rose-400">探針：{{ probeFreq >= 1000 ? `${(probeFreq / 1000).toFixed(1)} kHz` : `${probeFreq} Hz` }}</span>
          </div>
          <svg viewBox="0 0 430 205" class="w-full h-auto max-w-full select-none" aria-label="人耳等響曲線圖">
            <!-- Axes & Grid -->
            <line :x1="xMin" :y1="yTop" :x2="xMin" :y2="yBottom" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line :x1="xMin" :y1="yBottom" :x2="xMax" :y2="yBottom" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <g v-for="tickDb in [0, 40, 80, 120]" :key="tickDb">
              <line :x1="xMin" :y1="dbToY(tickDb)" :x2="xMax" :y2="dbToY(tickDb)" stroke="var(--phys-svg-grid)" stroke-width="1" stroke-dasharray="3,3" />
              <text :x="xMin - 6" :y="dbToY(tickDb) + 4" text-anchor="end" class="text-[10px] fill-slate-500 dark:fill-slate-400">{{ tickDb }}</text>
            </g>
            <g v-for="tickF in [20, 100, 1000, 4000, 10000]" :key="tickF">
              <line :x1="freqToLogX(tickF, xMin, xMax)" :y1="yTop" :x2="freqToLogX(tickF, xMin, xMax)" :y2="yBottom" stroke="var(--phys-svg-grid-subtle)" stroke-width="1" />
              <text :x="freqToLogX(tickF, xMin, xMax)" :y="yBottom + 14" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
                {{ tickF >= 1000 ? `${tickF / 1000}k` : tickF }}
              </text>
            </g>
            <text :x="(xMin + xMax) / 2" y="201" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">頻率 f (Hz)</text>
            <text x="14" y="98" text-anchor="middle" transform="rotate(-90 14 98)" class="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">聲強級 (dB)</text>

            <!-- Sensitive zone highlight 1-5 kHz -->
            <rect
              :x="freqToLogX(1000, xMin, xMax)"
              :y="yTop"
              :width="freqToLogX(5000, xMin, xMax) - freqToLogX(1000, xMin, xMax)"
              :height="yBottom - yTop"
              fill="var(--phys-svg-area-emerald)"
              opacity="0.35"
            />
            <text :x="(freqToLogX(1000, xMin, xMax) + freqToLogX(5000, xMin, xMax)) / 2" y="34" text-anchor="middle" class="text-[10px] font-bold fill-emerald-700 dark:fill-emerald-300">最敏銳區</text>

            <!-- Contours -->
            <polyline :points="contourPath(FM_CONTOURS[0].dbValues)" fill="none" stroke-width="2.5" class="stroke-rose-500" />
            <polyline :points="contourPath(FM_CONTOURS[1].dbValues)" fill="none" stroke-width="2" class="stroke-amber-500" />
            <polyline :points="contourPath(FM_CONTOURS[2].dbValues)" fill="none" stroke-width="2" class="stroke-indigo-500" />
            <polyline :points="contourPath(FM_CONTOURS[3].dbValues)" fill="none" stroke-width="2" class="stroke-emerald-500" />

            <!-- Probe line -->
            <line :x1="probeX" :y1="yTop" :x2="probeX" :y2="yBottom" stroke="var(--phys-svg-rose-text)" stroke-width="1.5" stroke-dasharray="4,3" />
          </svg>

          <div>
            <div class="flex justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              <span>移動頻率探針（觀察聽閾所需分貝高低）</span>
              <span>20 Hz → 15 kHz</span>
            </div>
            <USlider v-model="probeFreq" :min="20" :max="15000" :step="20" color="error" @update:model-value="emit('complete')" />
          </div>
          <div class="flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-slate-400">
            <span class="flex items-center gap-1"><span class="h-2 w-3 rounded bg-rose-500" />0 phon（聽閾）</span>
            <span class="flex items-center gap-1"><span class="h-2 w-3 rounded bg-amber-500" />40 phon</span>
            <span class="flex items-center gap-1"><span class="h-2 w-3 rounded bg-indigo-500" />80 phon</span>
            <span class="flex items-center gap-1"><span class="h-2 w-3 rounded bg-emerald-500" />100 phon</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computeRainOnRearWindow, computeRiverCrossing, formatVal } from '~/utils/ch03Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'river' | 'rain'>('river')

// River crossing
const vBoat = ref(4.0)
const vCurrent = ref(2.0)
const headingDeg = ref(90) // 90 = straight across
const riverWidth = 1800

const river = computed(() => computeRiverCrossing(riverWidth, vBoat.value, headingDeg.value, vCurrent.value))

// Rain on rear window
const carSpeed = ref(12)
const rainSpeed = ref(9)
const windowAngleDeg = ref(40)
const rain = computed(() => computeRainOnRearWindow(carSpeed.value, rainSpeed.value, windowAngleDeg.value))

// SVG helpers for river vector triangle
const ox = 190
const oy = 165
const rScale = 22

function resetDefaults() {
  vBoat.value = 4.0
  vCurrent.value = 2.0
  headingDeg.value = 90
  carSpeed.value = 12
  rainSpeed.value = 9
  windowAngleDeg.value = 40
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          二維相對速度：渡河向量三角與車窗雨滴
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          透過 v⃗_BS = v⃗_BW + v⃗_WS 調整船頭朝向，並體驗為何車開越快雨滴越斜打不到後窗。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 船頭正對彼岸開最快，還是斜著開最快？
      </div>
      想橫渡一條水流湍急的大河，若把船頭斜向上游，確實可以直直停在正對岸；但如果目標是「<strong>最快到對岸</strong>」，最聰明的做法反而是船頭直指對岸（90°），把 100% 的引擎動力都用來橫跨河寬！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="sm" :color="mode === 'river' ? 'primary' : 'neutral'" :variant="mode === 'river' ? 'solid' : 'soft'" @click="mode = 'river'; emit('complete')">
        渡船橫渡急流
      </UButton>
      <UButton size="sm" :color="mode === 'rain' ? 'primary' : 'neutral'" :variant="mode === 'rain' ? 'solid' : 'soft'" @click="mode = 'rain'; emit('complete')">
        行駛車後窗雨滴
      </UButton>
    </div>

    <div v-if="mode === 'river'" class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 210" class="h-auto w-full max-w-full select-none" role="img" aria-label="渡河相對速度向量三角圖">
          <defs>
            <marker id="ch03-c6-bw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
            </marker>
            <marker id="ch03-c6-ws" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
            </marker>
            <marker id="ch03-c6-bs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>

          <!-- River banks -->
          <rect x="20" y="34" width="380" height="142" fill="var(--phys-svg-area-sky)" opacity="0.35" />
          <line x1="20" y1="34" x2="400" y2="34" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <line x1="20" y1="176" x2="400" y2="176" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <text x="30" y="26" font-size="11" fill="var(--phys-svg-muted)">對岸（河寬 1800 m）</text>
          <text x="360" y="194" text-anchor="end" font-size="11" fill="var(--phys-svg-muted)">水流方向 +x →</text>

          <!-- v_BW -->
          <line :x1="ox" :y1="oy" :x2="ox + river.vBW.x * rScale" :y2="oy - river.vBW.y * rScale" stroke="var(--phys-svg-indigo-text)" stroke-width="3" marker-end="url(#ch03-c6-bw)" />
          <!-- v_WS added head-to-tail -->
          <line
            :x1="ox + river.vBW.x * rScale"
            :y1="oy - river.vBW.y * rScale"
            :x2="ox + river.vBS.x * rScale"
            :y2="oy - river.vBS.y * rScale"
            stroke="var(--phys-svg-amber-text)"
            stroke-width="3"
            marker-end="url(#ch03-c6-ws)"
          />
          <!-- v_BS resultant -->
          <line :x1="ox" :y1="oy" :x2="ox + river.vBS.x * rScale" :y2="oy - river.vBS.y * rScale" stroke="var(--phys-svg-emerald-text)" stroke-width="3.5" marker-end="url(#ch03-c6-bs)" />

          <text :x="ox + river.vBW.x * rScale - 8" :y="oy - (river.vBW.y * rScale) / 2" text-anchor="end" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">v⃗_BW</text>
          <text :x="ox + (river.vBW.x + river.vBS.x) * rScale / 2" :y="oy - river.vBW.y * rScale - 8" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">v⃗_WS</text>
          <text :x="ox + river.vBS.x * rScale + 8" :y="oy - river.vBS.y * rScale / 2" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">v⃗_BS</text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">船頭朝向角（90°＝正對彼岸）</span><span class="font-mono">{{ headingDeg }}°</span></div>
          <USlider v-model="headingDeg" :min="45" :max="135" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">船速 v_BW</span><span class="font-mono">{{ vBoat.toFixed(1) }} m/s</span></div>
          <USlider v-model="vBoat" :min="2" :max="6" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">河水流速 v_WS</span><span class="font-mono">{{ vCurrent.toFixed(1) }} m/s</span></div>
          <USlider v-model="vCurrent" :min="0" :max="3.5" :step="0.5" color="warning" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div class="text-xs text-emerald-700 dark:text-emerald-300">相對岸速率 v_BS</div>
            <div class="mt-0.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{{ formatVal(river.speedShore, 2) }} m/s</div>
          </div>
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">渡河時間 t</div>
            <div class="mt-0.5 font-mono text-base font-bold text-indigo-900 dark:text-indigo-100">{{ river.crossingTime ? `${formatVal(river.crossingTime, 0)} s` : '—' }}</div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="車後窗與相對雨滴傾角示意圖">
          <!-- Rear window line -->
          <line
            x1="210"
            y1="80"
            :x2="210 - 90 * Math.sin((windowAngleDeg * Math.PI) / 180)"
            :y2="80 + 90 * Math.cos((windowAngleDeg * Math.PI) / 180)"
            stroke="var(--phys-svg-axis)"
            stroke-width="6"
            stroke-linecap="round"
          />
          <text x="220" y="96" font-size="11" font-weight="700" fill="var(--phys-svg-text)">後窗傾角 {{ windowAngleDeg }}°</text>

          <!-- Relative rain streak -->
          <line
            x1="230"
            y1="26"
            :x2="230 - 110 * Math.sin((rain.rainAngleFromVerticalDeg * Math.PI) / 180)"
            :y2="26 + 110 * Math.cos((rain.rainAngleFromVerticalDeg * Math.PI) / 180)"
            :stroke="rain.missesRearWindow ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-sky-text)'"
            stroke-width="3"
            stroke-dasharray="6 4"
          />
          <text x="210" y="190" text-anchor="middle" font-size="11" font-weight="700" :fill="rain.missesRearWindow ? 'var(--phys-svg-emerald-text)' : 'var(--phys-svg-sky-text)'">
            相對雨滴傾角 θ_R = {{ formatVal(rain.rainAngleFromVerticalDeg, 1) }}°（{{ rain.missesRearWindow ? '錯過後窗，保持乾燥！' : '會打到後窗' }}）
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-indigo-700 dark:text-indigo-300">車速 v_CG</span><span class="font-mono">{{ carSpeed }} m/s</span></div>
          <USlider v-model="carSpeed" :min="0" :max="25" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-amber-700 dark:text-amber-300">雨滴落速 v_RG</span><span class="font-mono">{{ rainSpeed }} m/s</span></div>
          <USlider v-model="rainSpeed" :min="4" :max="15" :step="1" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs"><span class="font-semibold text-slate-700 dark:text-slate-200">後窗與鉛直線夾角 θ_W</span><span class="font-mono">{{ windowAngleDeg }}°</span></div>
          <USlider v-model="windowAngleDeg" :min="15" :max="70" :step="1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <UAlert
          :color="rain.missesRearWindow ? 'success' : 'primary'"
          variant="subtle"
          :title="rain.missesRearWindow ? '車速夠快，後窗保持乾燥！' : '雨滴仍然會打中後窗'"
          :description="`公式：θ_R = tan⁻¹(v_CG / v_RG) = ${formatVal(rain.rainAngleFromVerticalDeg, 1)}°。`"
        />
      </div>
    </div>
  </section>
</template>

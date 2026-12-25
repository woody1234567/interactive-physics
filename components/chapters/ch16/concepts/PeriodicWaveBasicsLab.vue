<script setup lang="ts">
import { computePeriodicWave } from '~/utils/ch16Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const frequency = ref(2.0)
const wavelength = ref(4.0)
const amplitude = ref(1.2)
const snapshotTime = ref(0.0)

const stats = computed(() => computePeriodicWave(frequency.value, wavelength.value))

// Spatial snapshot y(x) at fixed t = snapshotTime (0 to 12 m)
const spatialPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const x = (i / 120) * 12
    const y = amplitude.value * Math.sin(2 * Math.PI * (frequency.value * snapshotTime.value - x / wavelength.value))
    const px = 42 + (x / 12) * 370
    const py = 95 - y * 28
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
})

// Temporal plot y(t) at fixed x = 0 (0 to 2.0 s)
const temporalPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * 2.0
    const y = amplitude.value * Math.sin(2 * Math.PI * frequency.value * t)
    const px = 42 + (t / 2.0) * 370
    const py = 95 - y * 28
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
})

// Bracket width for one wavelength lambda on spatial plot
const lambdaPx = computed(() => Math.min(370, (wavelength.value / 12) * 370))
// Bracket width for one period T on temporal plot
const periodPx = computed(() => Math.min(370, (stats.value.periodS / 2.0) * 370))

const presetList = [
  { label: '慢波（1 Hz, 6 m）', f: 1.0, l: 6.0, a: 1.2 },
  { label: '標準（2 Hz, 4 m）', f: 2.0, l: 4.0, a: 1.2 },
  { label: '高頻短波（4 Hz, 2 m）', f: 4.0, l: 2.0, a: 1.0 }
]

function applyPreset(p: { f: number; l: number; a: number }) {
  frequency.value = p.f
  wavelength.value = p.l
  amplitude.value = p.a
  emit('complete')
}

function resetDefaults() {
  frequency.value = 2.0
  wavelength.value = 4.0
  amplitude.value = 1.2
  snapshotTime.value = 0.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            週期波雙圖對照室：空間快照（y–x）vs 時間紀錄（y–t）
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            同步調整頻率 f、波長 λ 與振幅 A，直觀驗證 v = fλ 與 f = 1/T。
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

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 平交道旁的貨運火車
        </div>
        想像在平交道旁看著一列等速駛過的貨運火車：每節車廂長 λ，通過你面前需要時間 T，火車速率顯然就是 <strong>v = λ/T = fλ</strong>。週期波完全同理！但閱讀波形圖時最容易混淆橫軸：「橫軸是距離 x」代表某一瞬間拍下的照片，量到的是<strong>波長 λ</strong>；「橫軸是時間 t」代表盯著同一點觀察，量到的是<strong>週期 T</strong>。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="p in presetList"
          :key="p.label"
          size="xs"
          variant="outline"
          color="neutral"
          @click="applyPreset(p)"
        >
          {{ p.label }}
        </UButton>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 text-center">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">波速 v = fλ</div>
          <div class="mt-0.5 text-lg font-extrabold text-indigo-600 dark:text-indigo-400">{{ stats.speedMs.toFixed(1) }} m/s</div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 text-center">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">週期 T = 1/f</div>
          <div class="mt-0.5 text-lg font-extrabold text-amber-600 dark:text-amber-400">{{ stats.periodS.toFixed(2) }} s</div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 text-center">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">波長 λ</div>
          <div class="mt-0.5 text-lg font-extrabold text-emerald-600 dark:text-emerald-400">{{ wavelength.toFixed(1) }} m</div>
        </div>
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 text-center">
          <div class="text-[11px] text-slate-500 dark:text-slate-400">一週期質點路程 4A</div>
          <div class="mt-0.5 text-lg font-extrabold text-rose-600 dark:text-rose-400">{{ (4 * amplitude).toFixed(1) }} m</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- Spatial snapshot y-x -->
        <div class="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4 space-y-2">
          <div class="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>(a) 空間快照圖：固定 t = {{ snapshotTime.toFixed(2) }} s</span>
            <span class="text-emerald-600 dark:text-emerald-400">量測單位：波長 λ</span>
          </div>
          <svg viewBox="0 0 430 175" class="w-full h-auto max-w-full select-none" aria-label="空間波形快照圖">
            <line x1="42" y1="25" x2="42" y2="150" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="42" y1="95" x2="415" y2="95" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <polyline :points="spatialPath" fill="none" stroke-width="2.5" class="stroke-indigo-600 dark:stroke-indigo-400" />
            <!-- Wavelength bracket -->
            <line x1="42" y1="30" :x2="42 + lambdaPx" y2="30" stroke="var(--phys-svg-emerald-text)" stroke-width="2" />
            <line x1="42" y1="24" x2="42" y2="36" stroke="var(--phys-svg-emerald-text)" stroke-width="2" />
            <line :x1="42 + lambdaPx" y1="24" :x2="42 + lambdaPx" y2="36" stroke="var(--phys-svg-emerald-text)" stroke-width="2" />
            <text :x="42 + lambdaPx / 2" y="21" text-anchor="middle" class="text-[11px] font-bold fill-emerald-700 dark:fill-emerald-400">
              λ = {{ wavelength.toFixed(1) }} m
            </text>
            <!-- Amplitude marker -->
            <text x="12" y="99" class="text-[10px] fill-slate-500 dark:fill-slate-400">0</text>
            <text x="412" y="114" text-anchor="end" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">x (m)</text>
            <text x="42" y="164" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">0</text>
            <text x="165" y="164" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">4</text>
            <text x="288" y="164" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">8</text>
            <text x="412" y="164" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">12</text>
          </svg>
        </div>

        <!-- Temporal plot y-t -->
        <div class="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4 space-y-2">
          <div class="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>(b) 時間振動圖：固定觀察點 x = 0 m</span>
            <span class="text-amber-600 dark:text-amber-400">量測單位：週期 T</span>
          </div>
          <svg viewBox="0 0 430 175" class="w-full h-auto max-w-full select-none" aria-label="單點時間振動圖">
            <line x1="42" y1="25" x2="42" y2="150" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="42" y1="95" x2="415" y2="95" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <polyline :points="temporalPath" fill="none" stroke-width="2.5" class="stroke-amber-500 dark:stroke-amber-400" />
            <!-- Current time cursor -->
            <line
              :x1="42 + (snapshotTime / 2.0) * 370"
              y1="40"
              :x2="42 + (snapshotTime / 2.0) * 370"
              y2="148"
              stroke="var(--phys-svg-rose-text)"
              stroke-width="1.5"
              stroke-dasharray="4,3"
            />
            <!-- Period bracket -->
            <line x1="42" y1="30" :x2="42 + periodPx" y2="30" stroke="var(--phys-svg-amber-text)" stroke-width="2" />
            <line x1="42" y1="24" x2="42" y2="36" stroke="var(--phys-svg-amber-text)" stroke-width="2" />
            <line :x1="42 + periodPx" y1="24" :x2="42 + periodPx" y2="36" stroke="var(--phys-svg-amber-text)" stroke-width="2" />
            <text :x="42 + periodPx / 2" y="21" text-anchor="middle" class="text-[11px] font-bold fill-amber-700 dark:fill-amber-400">
              T = {{ stats.periodS.toFixed(2) }} s
            </text>
            <text x="12" y="99" class="text-[10px] fill-slate-500 dark:fill-slate-400">0</text>
            <text x="412" y="114" text-anchor="end" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">t (s)</text>
            <text x="42" y="164" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">0</text>
            <text x="227" y="164" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">1.0</text>
            <text x="412" y="164" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">2.0</text>
          </svg>
        </div>
      </div>

      <!-- Sliders -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/30 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            <span>頻率 f</span>
            <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ frequency.toFixed(1) }} Hz</span>
          </div>
          <USlider v-model="frequency" :min="0.5" :max="5.0" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            <span>波長 λ</span>
            <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ wavelength.toFixed(1) }} m</span>
          </div>
          <USlider v-model="wavelength" :min="1.5" :max="8.0" :step="0.5" color="success" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            <span>振幅 A</span>
            <span class="font-bold text-amber-600 dark:text-amber-400">{{ amplitude.toFixed(1) }} m</span>
          </div>
          <USlider v-model="amplitude" :min="0.4" :max="1.8" :step="0.2" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            <span>快照時間 t</span>
            <span class="font-bold text-rose-600 dark:text-rose-400">{{ snapshotTime.toFixed(2) }} s</span>
          </div>
          <USlider v-model="snapshotTime" :min="0" :max="2.0" :step="0.05" color="error" @update:model-value="emit('complete')" />
        </div>
      </div>
    </section>
  </div>
</template>

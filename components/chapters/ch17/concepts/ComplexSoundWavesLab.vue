<script setup lang="ts">
import { computeComplexWaveSample } from '~/utils/ch17Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const amps = ref([1.0, 0.5, 0.3, 0.0, 0.0])

const presets = [
  { label: '純音（音叉）', values: [1.0, 0, 0, 0, 0] },
  { label: '人聲母音', values: [1.0, 0.6, 0.35, 0.15, 0.05] },
  { label: '單簧管近似（奇數諧波）', values: [1.0, 0.08, 0.75, 0.05, 0.45] },
  { label: '銅管亮麗音色', values: [0.85, 1.0, 0.7, 0.55, 0.4] }
]

function applyPreset(values: number[]) {
  amps.value = [...values]
  emit('complete')
}

const maxPossible = computed(() => Math.max(1.0, amps.value.reduce((acc, v) => acc + v, 0)))

const complexPath = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 200; i++) {
    const t = (i / 200) * 2.0 // 2 fundamental cycles
    const y = computeComplexWaveSample(t, 1.0, amps.value)
    const px = 34 + (i / 200) * 378
    const py = 100 - (y / maxPossible.value) * 68
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
  }
  return pts.join(' ')
})

function resetDefaults() {
  amps.value = [1.0, 0.5, 0.3, 0.0, 0.0]
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            複合聲波與泛音頻譜合成器（Timbre Lab）
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            自由調整第 1–5 階諧波的相對振幅，即時檢視頻譜分析儀長條圖與合成後的複雜波形。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
          背景故事 · 為什麼小提琴與小號同奏 440 Hz 聽起來完全不同？
        </div>
        現實中的樂器不會只產生單一基頻，而是同時激發整串整數倍的泛音（440、880、1320 Hz…）。這份「諧波配方比例」決定了獨特的<strong>音色（Timbre）</strong>，而頻譜分析儀就是把複雜波形拆解回長條圖的秘密武器！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton v-for="p in presets" :key="p.label" size="xs" variant="outline" color="success" @click="applyPreset(p.values)">
          {{ p.label }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <!-- Waveform -->
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4 space-y-2">
          <div class="text-xs font-semibold text-slate-700 dark:text-slate-200">合成氣壓波形（顯示 2 個基頻週期）</div>
          <svg viewBox="0 0 430 200" class="w-full h-auto max-w-full select-none" aria-label="複合聲波合成波形圖">
            <line x1="34" y1="100" x2="412" y2="100" stroke="var(--phys-svg-axis)" stroke-width="1.2" stroke-dasharray="4,4" />
            <polyline :points="complexPath" fill="none" stroke-width="2.8" class="stroke-indigo-600 dark:stroke-indigo-400" />
            <text x="223" y="190" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
              無論加入多少整數倍諧波，合成波的重複週期仍等於基頻週期 T₁
            </text>
          </svg>
        </div>

        <!-- Harmonic Spectrum Sliders -->
        <div class="lg:col-span-5 min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div class="text-xs font-bold text-slate-700 dark:text-slate-200">頻譜分析儀：各階諧波振幅</div>
          <div v-for="(val, idx) in amps" :key="idx" class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-slate-300">
                第 {{ idx + 1 }} 諧波（{{ (idx + 1) * 440 }} Hz）
              </span>
              <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ val.toFixed(2) }}</span>
            </div>
            <USlider
              :model-value="val"
              :min="0"
              :max="1.0"
              :step="0.05"
              color="success"
              @update:model-value="(nv) => { if (typeof nv === 'number') { amps[idx] = nv; emit('complete') } }"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

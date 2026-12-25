<script setup lang="ts">
import { computeResonanceAmplitudeRatio } from '~/utils/ch10Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const freqRatio = ref(1.0)
const damping = ref(0.15)

const curAmp = computed(() => computeResonanceAmplitudeRatio(freqRatio.value, damping.value))

const curvePoints = computed(() => {
  const pts: string[] = []
  for (let i = 0; i <= 100; i++) {
    const r = (i / 100) * 2.2
    const a = Math.min(5.5, computeResonanceAmplitudeRatio(r, damping.value))
    const x = 42 + (r / 2.2) * 375
    const y = 185 - (a / 5.5) * 155
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return pts.join(' ')
})

const dotX = computed(() => 42 + (freqRatio.value / 2.2) * 375)
const dotY = computed(() => 185 - (Math.min(5.5, curAmp.value) / 5.5) * 155)

function mark() {
  emit('complete')
}

function resetDefaults() {
  freqRatio.value = 1.0
  damping.value = 0.15
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            共振頻率曲線：f_d 接近 f₀ 時的驚人放大
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整驅動頻率比 f_d/f₀ 與阻尼 ζ，觀察共振尖峰如何變高變尖或被阻尼壓平。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 芬迪灣 15 公尺潮差
        </div>
        加拿大芬迪灣海水的自然來回週期約 <strong>12.5 小時</strong>，巧合地與月球潮汐週期 <strong>12.42 小時</strong>幾乎相等！每次漲潮都在最對的時機推一把，形成全球最大的 15 公尺潮差。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>頻率比 f_d / f₀</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ freqRatio.toFixed(2) }}</span>
            </div>
            <input v-model.number="freqRatio" type="range" min="0" max="2.2" step="0.02" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>系統阻尼 ζ</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ damping.toFixed(2) }}</span>
            </div>
            <input v-model.number="damping" type="range" min="0.08" max="0.8" step="0.02" class="phys-slider-amber" @input="mark">
          </div>
          <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
            <div class="text-xs text-amber-700 dark:text-amber-300">穩態振幅放大倍率</div>
            <div class="font-mono text-2xl font-extrabold">{{ curAmp.toFixed(2) }}×</div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 215" class="w-full h-auto max-w-full select-none">
            <line x1="42" y1="185" x2="417" y2="185" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line x1="42" y1="25" x2="42" y2="185" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <!-- Natural frequency line -->
            <line :x1="42 + (1 / 2.2) * 375" y1="25" :x2="42 + (1 / 2.2) * 375" y2="185" stroke="var(--phys-svg-muted)" stroke-dasharray="4 3" />
            <polyline :points="curvePoints" fill="none" stroke="#d97706" stroke-width="3" />
            <circle :cx="dotX" :cy="dotY" r="7" fill="#4f46e5" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text :x="42 + (1 / 2.2) * 375" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-text)">f_d = f₀ (共振)</text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>

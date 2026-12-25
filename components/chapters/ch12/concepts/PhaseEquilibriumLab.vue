<script setup lang="ts">
import { boilingPointWaterC, waterSaturationVaporPressurePa } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const pressureKpa = ref(101.3)
const boilingC = computed(() => boilingPointWaterC(pressureKpa.value * 1000))

// Vapor pressure curve (20..120 °C)
const xOf = (c: number) => 46 + ((c - 20) / 100) * 364
const yOf = (kpa: number) => 178 - (Math.min(200, kpa) / 200) * 140

const vaporPath = computed(() => {
  const pts: string[] = []
  for (let c = 20; c <= 120; c += 2) {
    const kpa = waterSaturationVaporPressurePa(c) / 1000
    if (kpa > 205) break
    pts.push(`${c === 20 ? 'M' : 'L'} ${xOf(c).toFixed(1)} ${yOf(kpa).toFixed(1)}`)
  }
  return pts.join(' ')
})

function applyPreset(kpa: number) {
  pressureKpa.value = kpa
  emit('complete')
}

function resetDefaults() {
  applyPreset(101.3)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          相平衡與汽化曲線：外壓如何決定沸點？
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          拖曳外部氣壓 P_ext，觀察水的沸點在高山降低、在壓力鍋大幅升高的規律。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 為什麼高山上水不用 100 °C 就滾，泡麵卻總是泡不軟？
      </div>
      液體沸騰的真正條件是<strong>平衡蒸氣壓等於外界氣壓</strong>（P_vapor = P_ext）。海平面 101.3 kPa 下需要加熱到 100 °C；到了高山外壓剩下一半（53 kPa），水在 83 °C 就沸騰了！壓力鍋則是反其道而行，加壓提高沸點讓食物更快熟透。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(34)">聖母峰頂 (~34 kPa)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(53)">高山 (53 kPa → 83°C)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(101.3)">海平面 (101.3 kPa → 100°C)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(180)">壓力鍋 (180 kPa)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="水的平衡蒸氣壓與沸點曲線圖">
          <line x1="46" y1="178" x2="410" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line x1="46" y1="30" x2="46" y2="178" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <text x="228" y="206" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">溫度 T (°C)</text>
          <text x="40" y="34" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">kPa</text>

          <g v-for="t in [20, 40, 60, 80, 100, 120]" :key="t">
            <text :x="xOf(t)" y="193" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">{{ t }}</text>
          </g>

          <path :d="vaporPath" fill="none" stroke="var(--phys-svg-sky-text)" stroke-width="3" />
          <text x="160" y="76" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">液態區</text>
          <text x="332" y="156" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">氣態區</text>

          <!-- Guide lines to active boiling point -->
          <line x1="46" :y1="yOf(pressureKpa)" :x2="xOf(boilingC)" :y2="yOf(pressureKpa)" stroke="var(--phys-svg-rose-text)" stroke-dasharray="4 3" stroke-width="1.5" />
          <line :x1="xOf(boilingC)" :y1="yOf(pressureKpa)" :x2="xOf(boilingC)" y2="178" stroke="var(--phys-svg-rose-text)" stroke-dasharray="4 3" stroke-width="1.5" />
          <circle :cx="xOf(boilingC)" :cy="yOf(pressureKpa)" r="6" fill="var(--phys-svg-rose-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text :x="Math.min(358, Math.max(106, xOf(boilingC)))" :y="Math.max(24, yOf(pressureKpa) - 12)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">
            沸點 {{ boilingC.toFixed(1) }} °C
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-2">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">外部氣壓 P_ext</span>
            <span class="font-mono font-bold">{{ pressureKpa.toFixed(1) }} kPa</span>
          </div>
          <USlider v-model="pressureKpa" :min="15" :max="195" :step="1" color="error" @update:model-value="emit('complete')" />
        </label>

        <div class="rounded-xl bg-slate-50 p-3.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm space-y-1.5">
          <div>對應沸點：<strong class="text-base font-mono text-rose-600 dark:text-rose-400">{{ boilingC.toFixed(1) }} °C</strong></div>
          <p class="text-slate-600 dark:text-slate-400">
            水不同於一般物質：它的「固－液熔化曲線」向左上傾斜，代表加壓反而會讓冰的熔點略微下降（滑冰與冰河底部融水效應）。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

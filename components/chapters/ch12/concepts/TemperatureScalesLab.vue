<script setup lang="ts">
import { cToF, cToK, deltaCToDeltaF, gasThermometerPressure } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const tempC = ref(25)
const tempF = computed(() => cToF(tempC.value))
const tempK = computed(() => cToK(tempC.value))
const pGas = computed(() => gasThermometerPressure(tempC.value, 100))

// SVG mapping for P-T graph: -280 °C .. 120 °C -> x: 46..406
const xOf = (c: number) => 46 + ((c + 280) / 400) * 360
const yOf = (p: number) => 176 - (p / 150) * 130

function applyPreset(c: number) {
  tempC.value = c
  emit('complete')
}

function resetDefaults() {
  applyPreset(25)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          三溫標同步轉換與絕對零度外插圖
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          拖曳攝氏溫度，同步觀察 °F、K 讀數與定容氣體壓力外插交於 −273.15 °C 的物理定義。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 人類怎麼知道宇宙存在無法再更冷的「−273.15 °C」？
      </div>
      攝氏與華氏都是人為訂定冰點與沸點的刻度；但科學家測量多種稀薄氣體在固定體積下的壓力，把直線往低溫外插時，所有氣體居然都同時在 <strong>−273.15 °C</strong> 歸零！因為壓力不能是負值，這一點便成為物理的絕對下限——<strong>0 K（絕對零度）</strong>。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(-273.15)">絕對零度 (0 K)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(-40)">°C 與 °F 相等 (−40°)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0)">純水冰點 (0 °C)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(37)">人體體溫 (37 °C)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(100)">純水沸點 (100 °C)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="定容氣體溫度計壓力外插圖">
          <!-- Axes -->
          <line x1="46" y1="176" x2="412" y2="176" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <line :x1="xOf(0)" y1="36" :x2="xOf(0)" y2="180" stroke="var(--phys-svg-grid)" stroke-width="1.5" stroke-dasharray="4 3" />

          <!-- Ticks -->
          <g v-for="t in [-273, -200, -100, 0, 100]" :key="t">
            <line :x1="xOf(t)" y1="172" :x2="xOf(t)" y2="180" stroke="var(--phys-svg-axis)" stroke-width="1.2" />
            <text :x="xOf(t)" y="195" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">{{ t }}</text>
          </g>
          <text x="229" y="212" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">溫度 T (°C)</text>
          <text x="38" y="42" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">P</text>

          <!-- Dashed extrapolation region below -100°C -->
          <line :x1="xOf(-273.15)" :y1="yOf(0)" :x2="xOf(-100)" :y2="yOf(gasThermometerPressure(-100, 100))" stroke="var(--phys-svg-indigo-text)" stroke-width="2" stroke-dasharray="5 4" />
          <!-- Solid measurement region -->
          <line :x1="xOf(-100)" :y1="yOf(gasThermometerPressure(-100, 100))" :x2="xOf(110)" :y2="yOf(gasThermometerPressure(110, 100))" stroke="var(--phys-svg-indigo-text)" stroke-width="2.5" />

          <!-- Absolute zero marker -->
          <circle :cx="xOf(-273.15)" :cy="yOf(0)" r="5" fill="var(--phys-svg-rose-text)" />
          <text :x="xOf(-273.15) + 8" :y="yOf(0) - 10" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">0 K (−273.15 °C)</text>

          <!-- Active point -->
          <line :x1="xOf(tempC)" :y1="yOf(pGas)" :x2="xOf(tempC)" y2="176" stroke="var(--phys-svg-amber-text)" stroke-dasharray="3 3" stroke-width="1.2" />
          <circle :cx="xOf(tempC)" :cy="yOf(pGas)" r="6" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <text :x="Math.min(360, Math.max(92, xOf(tempC)))" :y="Math.max(24, yOf(pGas) - 12)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
            P ≈ {{ pGas.toFixed(1) }} kPa
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <label class="block space-y-2">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">攝氏溫度 T_C</span>
            <span class="font-mono font-bold text-slate-900 dark:text-slate-100">{{ tempC.toFixed(2) }} °C</span>
          </div>
          <USlider v-model="tempC" :min="-273.15" :max="110" :step="0.5" color="primary" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">華氏溫標 (°F)</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-amber-700 dark:text-amber-300">{{ tempF.toFixed(1) }} °F</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">克氏溫標 (K)</div>
            <div class="mt-0.5 text-lg font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ tempK.toFixed(2) }} K</div>
          </div>
        </div>

        <div class="rounded-xl bg-emerald-50/70 p-3 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
          相較 0 °C 的溫差：<strong>{{ tempC.toFixed(1) }} C°</strong> ＝ <strong>{{ tempC.toFixed(1) }} K</strong> ＝ <strong>{{ deltaCToDeltaF(tempC).toFixed(1) }} F°</strong>
        </div>
      </div>
    </div>
  </section>
</template>

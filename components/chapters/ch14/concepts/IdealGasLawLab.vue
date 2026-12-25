<script setup lang="ts">
import { STP_PRESSURE_PA, STP_TEMP_K, celsiusToKelvin, formatSci, idealGasPressure } from '~/utils/ch14Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const moles = ref(1.0)
const tempC = ref(0)
const volL = ref(22.4)

const tempK = computed(() => celsiusToKelvin(tempC.value))
const pressurePa = computed(() => idealGasPressure(moles.value, tempK.value, volL.value / 1000))
const pressureAtm = computed(() => pressurePa.value / STP_PRESSURE_PA)
const pistonHeight = computed(() => Math.min(130, Math.max(28, (volL.value / 50) * 126)))

function setStp() {
  moles.value = 1.0
  tempC.value = 0
  volL.value = 22.4
  emit('complete')
}

function resetDefaults() {
  setStp()
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          互動活塞氣室：PV = nRT 與 STP 狀態
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整莫耳數 n、溫度 T（同時顯示 °C 與 K）及體積 V，即時驗證理想氣體絕對壓力 P。
        </p>
      </div>
      <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
        <UButton size="xs" color="primary" variant="soft" @click="setStp">STP 標準狀態 (22.4 L)</UButton>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 為什麼把 35 °C 變成 70 °C，氣瓶壓力不會變成兩倍？
      </div>
      <strong>PV = nRT</strong> 中的壓力必須是<strong>絕對壓力</strong>，溫度也必須使用<strong>克氏溫標 K</strong>（35 °C = 308 K，70 °C = 343 K，只增加 11%！）。在標準狀態 STP（0 °C、1 atm）下，1 mol 任何理想氣體體積皆約 <strong>22.4 L</strong>。
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 380 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="理想氣體活塞氣室示意圖">
          <!-- Cylinder -->
          <rect x="112" y="34" width="156" height="150" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2.5" />
          <!-- Gas volume -->
          <rect x="114" :y="182 - pistonHeight" width="152" :height="pistonHeight" :fill="tempC > 60 ? 'var(--phys-svg-area-rose)' : tempC < 0 ? 'var(--phys-svg-area-sky)' : 'var(--phys-svg-area-indigo)'" />
          <!-- Piston lid -->
          <rect x="110" :y="172 - pistonHeight" width="160" height="10" rx="2" fill="var(--phys-svg-axis)" />
          <text x="190" :y="182 - pistonHeight / 2" text-anchor="middle" font-size="12" font-weight="800" fill="var(--phys-svg-text)">
            V = {{ volL.toFixed(1) }} L
          </text>
          <text x="190" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            P = {{ (pressurePa / 1000).toFixed(1) }} kPa（{{ pressureAtm.toFixed(2) }} atm）
          </text>
          <text x="190" y="22" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            n = {{ moles.toFixed(1) }} mol · T = {{ tempK.toFixed(1) }} K ({{ tempC }} °C)
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-6 flex flex-col justify-center gap-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">莫耳數 n</span>
            <span class="font-mono">{{ moles.toFixed(1) }} mol</span>
          </div>
          <USlider v-model="moles" :min="0.2" :max="4.0" :step="0.1" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">溫度 T</span>
            <span class="font-mono">{{ tempC }} °C（{{ tempK.toFixed(1) }} K）</span>
          </div>
          <USlider v-model="tempC" :min="-100" :max="250" :step="5" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">體積 V</span>
            <span class="font-mono">{{ volL.toFixed(1) }} L</span>
          </div>
          <USlider v-model="volL" :min="5" :max="50" :step="0.4" color="warning" @update:model-value="emit('complete')" />
        </label>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs sm:text-sm">
          粒子總數 N = <strong class="font-mono">{{ formatSci(moles * 6.022e23, 2) }}</strong> · 參考 STP T₀ = {{ STP_TEMP_K }} K
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { buildStandingWavePolyline, computeHarmonicFrequency } from '~/utils/ch17Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const boundary = ref<'open-open' | 'open-closed'>('open-open')
const harmonicN = ref(1)
const lengthM = ref(0.656)
const tempC = ref(20)

const soundSpeed = computed(() => 331 + 0.6 * tempC.value)

const validNs = computed(() => (boundary.value === 'open-open' ? [1, 2, 3, 4] : [1, 3, 5, 7]))

watch(boundary, (b) => {
  if (b === 'open-closed' && harmonicN.value % 2 === 0) {
    harmonicN.value = 1
  }
  if (b === 'open-open' && harmonicN.value > 4) {
    harmonicN.value = 1
  }
})

const harm = computed(() => computeHarmonicFrequency(harmonicN.value, soundSpeed.value, lengthM.value, boundary.value))
const envTop = computed(() => buildStandingWavePolyline(harmonicN.value, boundary.value, 1, 46, 394, 102, 42, 120))
const envBot = computed(() => buildStandingWavePolyline(harmonicN.value, boundary.value, -1, 46, 394, 102, 42, 120))

function resetDefaults() {
  boundary.value = 'open-open'
  harmonicN.value = 1
  lengthM.value = 0.656
  tempC.value = 20
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            管柱縱波駐波室：兩端開口 vs 一端封閉
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            觀察開口處位移波腹（A）與封閉處位移波節（N），比較全諧波與奇數諧波的自然頻率。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
          背景故事 · 長笛與玻璃瓶的共鳴秘密
        </div>
        管樂器利用管內空氣柱的縱波駐波發聲：<strong>開口端</strong>空氣能自由進出，必為位移波腹；<strong>封閉端</strong>空氣被擋住無法移動，必為位移波節。這讓「一端封閉管」只需<strong>一半管長</strong>就能發出和兩端開口管一樣低的基頻，但只允許奇數諧波（n = 1, 3, 5…）！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="boundary === 'open-open' ? 'success' : 'neutral'" :variant="boundary === 'open-open' ? 'solid' : 'outline'" @click="boundary = 'open-open'; emit('complete')">
          兩端開口管（f_n = nv/2L）
        </UButton>
        <UButton size="xs" :color="boundary === 'open-closed' ? 'success' : 'neutral'" :variant="boundary === 'open-closed' ? 'solid' : 'outline'" @click="boundary = 'open-closed'; emit('complete')">
          一端封閉管（f_n = nv/4L，僅奇數）
        </UButton>
        <span class="mx-1 text-xs text-slate-400">|</span>
        <UButton
          v-for="n in validNs"
          :key="n"
          size="xs"
          :color="harmonicN === n ? 'primary' : 'neutral'"
          :variant="harmonicN === n ? 'solid' : 'outline'"
          @click="harmonicN = n; emit('complete')"
        >
          n = {{ n }}
        </UButton>
      </div>

      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
        <svg viewBox="0 0 440 205" class="w-full h-auto max-w-full select-none" aria-label="管柱空氣位移駐波包絡圖">
          <!-- Tube walls -->
          <rect x="46" y="54" width="348" height="96" fill="var(--phys-svg-area-sky)" opacity="0.25" />
          <line x1="46" y1="54" x2="394" y2="54" stroke="var(--phys-svg-axis)" stroke-width="3" />
          <line x1="46" y1="150" x2="394" y2="150" stroke="var(--phys-svg-axis)" stroke-width="3" />
          <!-- Closed cap on left if open-closed -->
          <line v-if="boundary === 'open-closed'" x1="46" y1="52" x2="46" y2="152" stroke="var(--phys-svg-rose-text)" stroke-width="6" />
          <!-- Displacement wave envelope -->
          <polyline :points="envTop" fill="none" stroke-width="2.5" class="stroke-indigo-600 dark:stroke-indigo-400" />
          <polyline :points="envBot" fill="none" stroke-width="2.5" class="stroke-indigo-600 dark:stroke-indigo-400" stroke-dasharray="5,3" />
          <line x1="46" y1="102" x2="394" y2="102" stroke="var(--phys-svg-grid)" stroke-dasharray="3,4" stroke-width="1" />
          <!-- End labels -->
          <text x="46" y="172" text-anchor="middle" class="text-[11px] font-bold" :class="boundary === 'open-closed' ? 'fill-rose-600 dark:fill-rose-400' : 'fill-emerald-700 dark:fill-emerald-400'">
            {{ boundary === 'open-closed' ? '封閉端（N）' : '開口端（A）' }}
          </text>
          <text x="394" y="172" text-anchor="middle" class="text-[11px] font-bold fill-emerald-700 dark:fill-emerald-400">
            開口端（A）
          </text>
          <text x="220" y="34" text-anchor="middle" class="text-[12px] font-bold fill-indigo-700 dark:fill-indigo-300">
            f_{{ harmonicN }} = {{ harm.frequencyHz.toFixed(1) }} Hz · λ = {{ harm.wavelengthM.toFixed(3) }} m
          </text>
          <text x="220" y="194" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
            波形寬度代表該處空氣分子的縱向位移振幅（越寬越接近波腹 A，越窄越接近波節 N）
          </text>
        </svg>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            <span>管長 L</span>
            <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ lengthM.toFixed(3) }} m</span>
          </div>
          <USlider v-model="lengthM" :min="0.2" :max="1.5" :step="0.01" color="primary" @update:model-value="emit('complete')" />
        </div>
        <div>
          <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            <span>室溫 T（聲速 {{ soundSpeed.toFixed(0) }} m/s）</span>
            <span class="font-bold text-amber-600 dark:text-amber-400">{{ tempC }} °C</span>
          </div>
          <USlider v-model="tempC" :min="-5" :max="40" :step="1" color="warning" @update:model-value="emit('complete')" />
        </div>
        <div class="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-xs flex flex-col justify-center">
          <div class="text-emerald-800 dark:text-emerald-300 font-semibold">有效邊界條件</div>
          <div class="text-slate-700 dark:text-slate-200 mt-0.5">
            {{ boundary === 'open-open' ? `L = ${harmonicN}(λ/2)` : `L = ${harmonicN}(λ/4)` }}
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

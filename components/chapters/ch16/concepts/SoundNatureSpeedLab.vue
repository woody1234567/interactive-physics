<script setup lang="ts">
import {
  GAS_PRESETS,
  SOUND_MEDIUM_PRESETS,
  computeEchoDistance,
  computeIdealGasSoundSpeed,
  type GasPreset
} from '~/utils/ch16Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const selectedGasId = ref<GasPreset['id']>('air')
const tempC = ref(20)
const roundTripMs = ref(20.0)

const selectedGas = computed(
  () => GAS_PRESETS.find((g) => g.id === selectedGasId.value) ?? GAS_PRESETS[0]
)

const gasSoundSpeed = computed(() =>
  computeIdealGasSoundSpeed(tempC.value, selectedGas.value.gamma, selectedGas.value.molecularMassU)
)

const echoDistM = computed(() => computeEchoDistance(gasSoundSpeed.value, roundTripMs.value * 1e-3))

function selectGas(id: GasPreset['id']) {
  selectedGasId.value = id
  emit('complete')
}

function resetDefaults() {
  selectedGasId.value = 'air'
  tempC.value = 20
  roundTripMs.value = 20.0
}

// Speed bar normalization (max ~6000 m/s for steel)
function barPct(speed: number) {
  return Math.min(100, (speed / 6000) * 100)
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            聲波本質與各介質聲速室：溫度、氣體種類與超音波測距
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換理想氣體種類並調整攝氏溫度，即時計算聲速 v = √(γkT/m) 與回聲測距。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 先見閃電後聞雷，還有會算距離的超音波尺
        </div>
        雷雨夜中閃電與雷聲同時產生，但光速高達 3×10⁸ m/s，聲速在 20°C 空氣中卻只有 343 m/s，所以我們能藉著「秒數」估算暴風雨有多遠。同理，裝修用的超音波測距尺與船艦聲納，都是靠發射脈衝並量測來回時間 t_RT，再用單程公式 <strong>x = v × (t_RT / 2)</strong> 精準算出牆壁或海底的距離！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="g in GAS_PRESETS"
          :key="g.id"
          size="xs"
          :color="selectedGasId === g.id ? 'primary' : 'neutral'"
          :variant="selectedGasId === g.id ? 'solid' : 'outline'"
          @click="selectGas(g.id)"
        >
          {{ g.labelZh }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-6 min-w-0 space-y-4">
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>氣體溫度 T（{{ (tempC + 273.15).toFixed(1) }} K）</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ tempC }} °C</span>
              </div>
              <USlider v-model="tempC" :min="-20" :max="60" :step="1" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>回聲來回時間 t_RT</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ roundTripMs.toFixed(1) }} ms</span>
              </div>
              <USlider v-model="roundTripMs" :min="2.0" :max="60.0" :step="0.5" color="primary" @update:model-value="emit('complete')" />
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-400">
              {{ selectedGas.descriptionZh }}（γ = {{ selectedGas.gamma.toFixed(2) }}，分子量 {{ selectedGas.molecularMassU }} u）
            </p>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3 text-center">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">目前氣體聲速 v</div>
              <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">{{ gasSoundSpeed.toFixed(1) }} m/s</div>
            </div>
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3 text-center">
              <div class="text-[11px] text-indigo-800 dark:text-indigo-300">單程測距 x</div>
              <div class="text-2xl font-extrabold text-indigo-700 dark:text-indigo-200">{{ echoDistM.toFixed(2) }} m</div>
            </div>
          </div>

          <!-- Echo schematic SVG -->
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3">
            <svg viewBox="0 0 380 100" class="w-full h-auto max-w-full select-none" aria-label="超音波測距示意圖">
              <defs>
                <marker id="ch16-echo-out" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" class="fill-indigo-600 dark:fill-indigo-400" />
                </marker>
                <marker id="ch16-echo-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" class="fill-rose-500" />
                </marker>
              </defs>
              <!-- Device -->
              <rect x="26" y="28" width="44" height="44" rx="8" class="fill-slate-700 dark:fill-slate-300" />
              <text x="48" y="54" text-anchor="middle" class="text-[10px] font-bold fill-white dark:fill-slate-900">探頭</text>
              <!-- Wall -->
              <rect x="330" y="12" width="18" height="76" rx="3" class="fill-slate-400 dark:fill-slate-600" />
              <text x="339" y="96" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">牆壁</text>
              <!-- Outgoing -->
              <line x1="78" y1="38" x2="322" y2="38" stroke-width="2" class="stroke-indigo-600 dark:stroke-indigo-400" marker-end="url(#ch16-echo-out)" />
              <text x="200" y="31" text-anchor="middle" class="text-[11px] font-semibold fill-indigo-700 dark:fill-indigo-300">去程脈衝（t_RT / 2 = {{ (roundTripMs / 2).toFixed(1) }} ms）</text>
              <!-- Returning -->
              <line x1="322" y1="62" x2="78" y2="62" stroke-width="2" stroke-dasharray="5,3" class="stroke-rose-500" marker-end="url(#ch16-echo-back)" />
              <text x="200" y="80" text-anchor="middle" class="text-[11px] font-semibold fill-rose-600 dark:fill-rose-400">反射回波 → x = {{ echoDistM.toFixed(2) }} m</text>
            </svg>
          </div>
        </div>

        <!-- Medium speed comparison chart -->
        <div class="lg:col-span-6 min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/30 p-4 space-y-2.5">
          <div class="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
            不同介質的聲速比較（氣體 &lt; 液體 &lt; 固體）
          </div>
          <div v-for="m in SOUND_MEDIUM_PRESETS" :key="m.id" class="space-y-1">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-700 dark:text-slate-300">{{ m.labelZh }}</span>
              <span class="font-bold text-slate-900 dark:text-slate-100">{{ m.speedMs }} m/s</span>
            </div>
            <div class="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                class="h-full rounded-full transition-all"
                :class="m.category === 'gas' ? 'bg-amber-500' : m.category === 'liquid' ? 'bg-sky-500' : 'bg-emerald-500'"
                :style="{ width: `${barPct(m.speedMs)}%` }"
              />
            </div>
          </div>
          <div class="pt-2 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span class="flex items-center gap-1"><span class="inline-block h-2.5 w-2.5 rounded-full bg-amber-500" />氣體</span>
            <span class="flex items-center gap-1"><span class="inline-block h-2.5 w-2.5 rounded-full bg-sky-500" />液體</span>
            <span class="flex items-center gap-1"><span class="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />固體</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

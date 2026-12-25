<script setup lang="ts">
import { computeElectricFlux, computeGaussFlux, computeSphericalShellField } from '~/utils/ch18Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'flux' | 'shell'>('flux')
const phiDeg = ref(0)
const eFieldNc = ref(500)
const areaM2 = ref(2.0)

const shellRadiusM = ref(1.0)
const gaussianRM = ref(1.5)
const shellChargeUC = ref(4.0)

const flux = computed(() => computeElectricFlux(eFieldNc.value, areaM2.value, phiDeg.value))
const shellE = computed(() => computeSphericalShellField(shellChargeUC.value * 1e-6, shellRadiusM.value, gaussianRM.value))
const enclosedFlux = computed(() =>
  gaussianRM.value < shellRadiusM.value ? 0 : computeGaussFlux(shellChargeUC.value * 1e-6)
)

const isInside = computed(() => gaussianRM.value < shellRadiusM.value)

function resetDefaults() {
  phiDeg.value = 0
  eFieldNc.value = 500
  areaM2.value = 2.0
  gaussianRM.value = 1.5
  shellChargeUC.value = 4.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電通量與高斯定律對稱探索室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            旋轉平面夾角 φ 觀察電通量 Φ_E = EA cos φ，或縮放球形高斯面檢驗殼內外電場跳變。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
          背景故事 · 用假想「泡泡」輕鬆算出對稱電場
        </div>
        高斯定律指出：穿過任何封閉假想曲面的淨電通量，永遠等於「內部包圍的淨電荷 ÷ ε₀」（<strong>Φ_E = Q / ε₀</strong>）。把球殼放進小於 R 的高斯球裡面時，包圍電荷為 0，所以電場瞬間歸零！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'flux' ? 'success' : 'neutral'" :variant="mode === 'flux' ? 'solid' : 'outline'" @click="mode = 'flux'; emit('complete')">
          平面電通量（EA cos φ）
        </UButton>
        <UButton size="xs" :color="mode === 'shell' ? 'success' : 'neutral'" :variant="mode === 'shell' ? 'solid' : 'outline'" @click="mode = 'shell'; emit('complete')">
          帶電薄球殼高斯面
        </UButton>
      </div>

      <div v-if="mode === 'flux'" class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 380 190" class="w-full h-auto max-w-full select-none" aria-label="電通量夾角示意圖">
            <defs>
              <marker id="ch18-gl-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-amber-500" />
              </marker>
              <marker id="ch18-gl-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-emerald-600" />
              </marker>
            </defs>
            <line v-for="y in [45, 75, 105, 135]" :key="y" x1="30" :y1="y" x2="350" :y2="y" stroke-width="2" class="stroke-amber-500/75" marker-end="url(#ch18-gl-e)" />
            <!-- Rotated plate centered at (190, 95) -->
            <g :transform="`rotate(${phiDeg} 190 95)`">
              <line x1="190" y1="35" x2="190" y2="155" stroke-width="6" stroke-linecap="round" class="stroke-indigo-600 dark:stroke-indigo-400" />
              <line x1="190" y1="95" x2="265" y2="95" stroke-width="2.5" class="stroke-emerald-600" marker-end="url(#ch18-gl-n)" />
              <text x="272" y="99" class="text-[11px] font-bold fill-emerald-700 dark:fill-emerald-300">法線</text>
            </g>
            <text x="190" y="180" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">
              夾角 φ = {{ phiDeg }}°（cos φ = {{ Math.cos((phiDeg * Math.PI) / 180).toFixed(2) }}）
            </text>
          </svg>
        </div>

        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>法線夾角 φ</span><span class="font-bold text-emerald-600">{{ phiDeg }}°</span></div>
            <USlider v-model="phiDeg" :min="0" :max="90" :step="1" color="success" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>電場 E</span><span class="font-bold text-amber-600">{{ eFieldNc }} N/C</span></div>
            <USlider v-model="eFieldNc" :min="100" :max="1000" :step="50" color="warning" @update:model-value="emit('complete')" />
          </div>
          <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-3 text-center">
            <div class="text-xs text-emerald-800 dark:text-emerald-300">電通量 Φ_E = EA cos φ</div>
            <div class="text-2xl font-extrabold text-emerald-700 dark:text-emerald-200">{{ flux.toFixed(0) }} N·m²/C</div>
          </div>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 380 200" class="w-full h-auto max-w-full select-none" aria-label="帶電薄球殼高斯面圖">
            <!-- Charged thin shell radius = 52 px -->
            <circle cx="190" cy="100" r="52" fill="none" stroke-width="5" class="stroke-rose-500" />
            <!-- Gaussian sphere radius scaled -->
            <circle cx="190" cy="100" :r="gaussianRM * 52" fill="none" stroke-width="2.5" stroke-dasharray="6,4" :class="isInside ? 'stroke-emerald-500' : 'stroke-indigo-500'" />
            <text x="190" y="104" text-anchor="middle" class="text-[11px] font-bold" :class="isInside ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-indigo-700 dark:fill-indigo-300'">
              {{ isInside ? 'r < R：Q_enc = 0' : `r ≥ R：Q_enc = +${shellChargeUC} μC` }}
            </text>
            <text x="190" y="190" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">紅圈：帶電薄球殼（R = 1.0 m）　虛線：假想高斯球（r = {{ gaussianRM.toFixed(2) }} m）</text>
          </svg>
        </div>

        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>高斯面半徑 r</span><span class="font-bold text-indigo-600">{{ gaussianRM.toFixed(2) }} m</span></div>
            <USlider v-model="gaussianRM" :min="0.3" :max="1.75" :step="0.05" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-3">
              <div class="text-[11px] text-emerald-800 dark:text-emerald-300">淨電通量 Φ_E</div>
              <div class="text-base font-extrabold text-emerald-700 dark:text-emerald-200">{{ (enclosedFlux / 1e5).toFixed(2) }} × 10⁵</div>
            </div>
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">場強 E</div>
              <div class="text-base font-extrabold text-indigo-800 dark:text-indigo-200">{{ (shellE / 1000).toFixed(1) }} kN/C</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

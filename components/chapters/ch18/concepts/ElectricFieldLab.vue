<script setup lang="ts">
import { computeNetElectricField, computeParallelPlateField } from '~/utils/ch18Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'point' | 'plate'>('point')
const probeX = ref(0.5)
const qLeftuC = ref(4.0)
const qRightuC = ref(-9.0)
const plateSigmaNc = ref(500) // nC/m^2

const netField = computed(() =>
  computeNetElectricField(probeX.value, 0, [
    { x: -1.0, y: 0, qC: qLeftuC.value * 1e-6 },
    { x: 1.0, y: 0, qC: qRightuC.value * 1e-6 }
  ])
)
const plateE = computed(() => computeParallelPlateField(plateSigmaNc.value * 1e-9))

// SVG x for point charges: [-2.5, 2.5] -> [35, 395]
function mapX(x: number) { return 35 + ((x + 2.5) / 5.0) * 360 }

const arrowDir = computed(() => (netField.value.ex >= 0 ? 1 : -1))
const arrowLen = computed(() => Math.min(68, Math.max(12, Math.log10(Math.max(10, netField.value.mag)) * 11)))

function resetDefaults() {
  mode.value = 'point'
  probeX.value = 0.5
  qLeftuC.value = 4.0
  qRightuC.value = -9.0
  plateSigmaNc.value = 500
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            電場探索室：點電荷疊加與平行板勻強電場
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拖曳正測試探針位置尋找零電場點，或切換至平行板模式計算勻強電場 E = σ/ε₀。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 在放入電荷前先畫出「推力地圖」
        </div>
        電場 <strong>E⃗ = F⃗ / q₀</strong> 告訴我們：只要在空間某點放下一顆微小正電荷，它每庫侖會受到多大的力、指向哪個方向。點電荷的電場隨 1/r² 衰減，而兩片平行帶電金屬板之間則能產生處處均勻的電場 <strong>E = σ/ε₀</strong>！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'point' ? 'warning' : 'neutral'" :variant="mode === 'point' ? 'solid' : 'outline'" @click="mode = 'point'; emit('complete')">
          雙點電荷一維電場
        </UButton>
        <UButton size="xs" :color="mode === 'plate' ? 'warning' : 'neutral'" :variant="mode === 'plate' ? 'solid' : 'outline'" @click="mode = 'plate'; emit('complete')">
          平行板勻強電場
        </UButton>
      </div>

      <div v-if="mode === 'point'" class="space-y-4">
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 155" class="w-full h-auto max-w-full select-none" aria-label="雙點電荷電場探針圖">
            <defs>
              <marker id="ch18-ef-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-amber-500" />
              </marker>
            </defs>
            <line x1="35" y1="82" x2="395" y2="82" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <!-- Left charge at x=-1 -->
            <circle :cx="mapX(-1)" cy="82" r="14" :class="qLeftuC >= 0 ? 'fill-rose-500' : 'fill-indigo-600'" />
            <text :x="mapX(-1)" y="86" text-anchor="middle" class="text-[10px] font-bold fill-white">q₁</text>
            <text :x="mapX(-1)" y="114" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">{{ qLeftuC >= 0 ? '+' : '' }}{{ qLeftuC }} μC</text>
            <!-- Right charge at x=+1 -->
            <circle :cx="mapX(1)" cy="82" r="14" :class="qRightuC >= 0 ? 'fill-rose-500' : 'fill-indigo-600'" />
            <text :x="mapX(1)" y="86" text-anchor="middle" class="text-[10px] font-bold fill-white">q₂</text>
            <text :x="mapX(1)" y="114" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">{{ qRightuC >= 0 ? '+' : '' }}{{ qRightuC }} μC</text>
            <!-- Probe -->
            <line
              :x1="mapX(probeX)"
              y1="52"
              :x2="mapX(probeX) + arrowDir * arrowLen"
              y2="52"
              stroke-width="3"
              class="stroke-amber-500"
              marker-end="url(#ch18-ef-arrow)"
            />
            <circle :cx="mapX(probeX)" cy="82" r="6" class="fill-emerald-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text :x="mapX(probeX)" y="38" text-anchor="middle" class="text-[11px] font-bold fill-amber-700 dark:fill-amber-300">
              E = {{ (netField.mag / 1000).toFixed(1) }} kN/C {{ netField.ex >= 0 ? '→' : '←' }}
            </text>
            <text x="215" y="142" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
              提示：q₁ = +4 μC、q₂ = −9 μC 時，試著把探針滑到左側約 x = −2.3 m 附近！
            </text>
          </svg>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>探針位置 x</span><span class="font-bold text-emerald-600 dark:text-emerald-400">{{ probeX.toFixed(2) }} m</span></div>
            <USlider v-model="probeX" :min="-2.4" :max="2.4" :step="0.05" color="success" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>q₁ (x = −1 m)</span><span class="font-bold">{{ qLeftuC }} μC</span></div>
            <USlider v-model="qLeftuC" :min="-10" :max="10" :step="1" color="error" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>q₂ (x = +1 m)</span><span class="font-bold">{{ qRightuC }} μC</span></div>
            <USlider v-model="qRightuC" :min="-10" :max="10" :step="1" color="primary" @update:model-value="emit('complete')" />
          </div>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 380 180" class="w-full h-auto max-w-full select-none" aria-label="平行板電容器勻強電場">
            <defs>
              <marker id="ch18-plate-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-amber-500" />
              </marker>
            </defs>
            <rect x="65" y="25" width="16" height="130" rx="3" class="fill-rose-500" />
            <rect x="299" y="25" width="16" height="130" rx="3" class="fill-indigo-600" />
            <text x="73" y="18" text-anchor="middle" class="text-[11px] font-bold fill-rose-600">+σ</text>
            <text x="307" y="18" text-anchor="middle" class="text-[11px] font-bold fill-indigo-600">−σ</text>
            <line v-for="yy in [45, 72, 99, 126, 145]" :key="yy" x1="88" :y1="yy" x2="290" :y2="yy" stroke-width="2" class="stroke-amber-500" marker-end="url(#ch18-plate-e)" />
            <text x="190" y="172" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-300">
              板間電場處處均勻：E = σ / ε₀
            </text>
          </svg>
        </div>

        <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div>
            <div class="flex justify-between text-xs font-medium mb-1">
              <span>面電荷密度 σ</span>
              <span class="font-bold text-amber-600 dark:text-amber-400">{{ plateSigmaNc }} nC/m²</span>
            </div>
            <USlider v-model="plateSigmaNc" :min="50" :max="2000" :step="25" color="warning" @update:model-value="emit('complete')" />
          </div>
          <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-4 text-center">
            <div class="text-xs text-amber-800 dark:text-amber-300">均勻電場強度 E</div>
            <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">{{ (plateE / 1000).toFixed(1) }} kN/C</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

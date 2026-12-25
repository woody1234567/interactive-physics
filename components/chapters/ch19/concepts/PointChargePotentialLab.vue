<script setup lang="ts">
import { computeNetPotential, computeSystemAssemblyEnergy } from '~/utils/ch19Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const q1uC = ref(4.0)
const q2uC = ref(-4.0)
const probeX = ref(0.0)
const probeY = ref(0.4)

const charges = computed(() => [
  { x: -1.0, y: 0, qC: q1uC.value * 1e-6 },
  { x: 1.0, y: 0, qC: q2uC.value * 1e-6 }
])

const v1 = computed(() => computeNetPotential(probeX.value, probeY.value, [charges.value[0]]))
const v2 = computed(() => computeNetPotential(probeX.value, probeY.value, [charges.value[1]]))
const vNet = computed(() => v1.value + v2.value)
const assemblyU = computed(() => computeSystemAssemblyEnergy(charges.value))

function mapX(x: number) { return 215 + x * 88 }
function mapY(y: number) { return 145 - y * 88 }

function resetDefaults() {
  q1uC.value = 4.0
  q2uC.value = -4.0
  probeX.value = 0.0
  probeY.value = 0.4
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            點電荷純量電位與組裝能量室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            移動探針點 P，體會電位可直接做純量代數相加 V = kq₁/r₁ + kq₂/r₂。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 不用畫箭頭也能算出來的純量地形高度
        </div>
        相較於電場需要辛苦分解 x、y 分量，電位 <strong>V = Σ kqᵢ/rᵢ</strong> 是一個單純的純量數字（含正負號）！在等量正負電荷的中垂線上，即使電場很強，總電位卻處處恰巧抵消為 <strong>0 V</strong>。
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 195" class="w-full h-auto max-w-full select-none" aria-label="雙點電荷電位疊加圖">
            <line :x1="mapX(-1)" :y1="mapY(0)" :x2="mapX(probeX)" :y2="mapY(probeY)" stroke-width="1.8" stroke-dasharray="4,3" class="stroke-rose-500/70" />
            <line :x1="mapX(1)" :y1="mapY(0)" :x2="mapX(probeX)" :y2="mapY(probeY)" stroke-width="1.8" stroke-dasharray="4,3" class="stroke-indigo-500/70" />
            <!-- Midline zero reference when opposite -->
            <line v-if="q1uC === -q2uC && q1uC !== 0" :x1="mapX(0)" y1="15" :x2="mapX(0)" y2="180" stroke="var(--phys-svg-emerald-text)" stroke-width="1.5" stroke-dasharray="5,5" />
            <circle :cx="mapX(-1)" :cy="mapY(0)" r="14" :class="q1uC >= 0 ? 'fill-rose-500' : 'fill-indigo-600'" />
            <text :x="mapX(-1)" :y="mapY(0) + 4" text-anchor="middle" class="text-[10px] font-bold fill-white">q₁</text>
            <circle :cx="mapX(1)" :cy="mapY(0)" r="14" :class="q2uC >= 0 ? 'fill-rose-500' : 'fill-indigo-600'" />
            <text :x="mapX(1)" :y="mapY(0) + 4" text-anchor="middle" class="text-[10px] font-bold fill-white">q₂</text>
            <circle :cx="mapX(probeX)" :cy="mapY(probeY)" r="7" class="fill-emerald-500 stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text :x="mapX(probeX)" :y="mapY(probeY) - 12" text-anchor="middle" class="text-[11px] font-bold fill-emerald-700 dark:fill-emerald-300">
              P：{{ (vNet / 1000).toFixed(1) }} kV
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 p-2.5">
              <div class="text-[11px] text-emerald-800 dark:text-emerald-300">總電位 V_P</div>
              <div class="text-lg font-extrabold text-emerald-700 dark:text-emerald-200">{{ (vNet / 1000).toFixed(1) }} kV</div>
            </div>
            <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-2.5">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">組裝位能 U</div>
              <div class="text-lg font-extrabold text-amber-700 dark:text-amber-200">{{ (assemblyU * 1000).toFixed(1) }} mJ</div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5">
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>探針 x</span><span class="font-bold">{{ probeX.toFixed(2) }} m</span></div>
              <USlider v-model="probeX" :min="-1.8" :max="1.8" :step="0.05" color="success" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>探針 y</span><span class="font-bold">{{ probeY.toFixed(2) }} m</span></div>
              <USlider v-model="probeY" :min="0.1" :max="1.2" :step="0.05" color="success" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>q₁ / q₂</span><span class="font-bold">{{ q1uC }} / {{ q2uC }} μC</span></div>
              <div class="grid grid-cols-2 gap-2">
                <USlider v-model="q1uC" :min="-8" :max="8" :step="1" color="error" @update:model-value="emit('complete')" />
                <USlider v-model="q2uC" :min="-8" :max="8" :step="1" color="primary" @update:model-value="emit('complete')" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

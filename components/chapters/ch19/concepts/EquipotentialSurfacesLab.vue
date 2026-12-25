<script setup lang="ts">
import { computeFieldFromGradient } from '~/utils/ch19Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const plateVoltage = ref(120)
const plateGapCm = ref(4.0)
const viewMode = ref<'plates' | 'point'>('plates')

const fieldVm = computed(() => computeFieldFromGradient(plateVoltage.value, plateGapCm.value * 0.01))
const equipotentials = computed(() => [0, 0.25, 0.5, 0.75, 1].map((u) => ({ u, v: Math.round(plateVoltage.value * (1 - u)) })))

function resetDefaults() {
  plateVoltage.value = 120
  plateGapCm.value = 4.0
  viewMode.value = 'plates'
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            等位面與電場梯度室：電力線永遠垂直等位面
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整板間電壓 V 與間距 d，體會等位線越密代表坡度（E = −ΔV/Δs）越陡峭。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 dark:bg-amber-950/30 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
          背景故事 · 就像登山地圖的等高線
        </div>
        沿著登山等高線走不需要爬升也不做功；同樣地，沿著<strong>等位面</strong>移動電荷靜電力做功為零。電力線永遠像水流下山一樣，<strong>垂直於等位面並指向電位下降方向</strong>！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="viewMode === 'plates' ? 'warning' : 'neutral'" :variant="viewMode === 'plates' ? 'solid' : 'outline'" @click="viewMode = 'plates'; emit('complete')">
          平行板（等距平面等位面）
        </UButton>
        <UButton size="xs" :color="viewMode === 'point' ? 'warning' : 'neutral'" :variant="viewMode === 'point' ? 'solid' : 'outline'" @click="viewMode = 'point'; emit('complete')">
          點電荷（同心圓等位面）
        </UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg v-if="viewMode === 'plates'" viewBox="0 0 420 190" class="w-full h-auto max-w-full select-none" aria-label="平行板等位面與電力線">
            <defs>
              <marker id="ch19-eq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-amber-500" />
              </marker>
            </defs>
            <!-- Equipotential vertical dashed lines -->
            <g v-for="eq in equipotentials" :key="eq.u">
              <line :x1="60 + eq.u * (plateGapCm * 55)" y1="28" :x2="60 + eq.u * (plateGapCm * 55)" y2="152" stroke="var(--phys-svg-indigo-text)" stroke-width="1.8" stroke-dasharray="5,4" />
              <text :x="60 + eq.u * (plateGapCm * 55)" y="170" text-anchor="middle" class="text-[10px] font-bold fill-indigo-700 dark:fill-indigo-300">{{ eq.v }} V</text>
            </g>
            <!-- Electric field arrows -->
            <line v-for="y in [55, 90, 125]" :key="y" x1="65" :y1="y" :x2="55 + plateGapCm * 55" :y2="y" stroke-width="2" class="stroke-amber-500" marker-end="url(#ch19-eq-arr)" />
            <!-- Plates -->
            <rect x="52" y="25" width="10" height="130" rx="2" class="fill-rose-500" />
            <rect :x="58 + plateGapCm * 55" y="25" width="10" height="130" rx="2" class="fill-indigo-600" />
            <text x="210" y="186" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">紫虛線：等位面　橘箭頭：電力線（處處 90° 正交）</text>
          </svg>

          <svg v-else viewBox="0 0 420 190" class="w-full h-auto max-w-full select-none" aria-label="點電荷同心圓等位面">
            <circle v-for="r in [28, 48, 72]" :key="r" cx="210" cy="95" :r="r" fill="none" stroke="var(--phys-svg-indigo-text)" stroke-width="1.8" stroke-dasharray="5,4" />
            <line v-for="a in [0, 45, 90, 135, 180, 225, 270, 315]" :key="a" x1="210" y1="95" :x2="210 + 82 * Math.cos((a * Math.PI) / 180)" :y2="95 + 82 * Math.sin((a * Math.PI) / 180)" stroke-width="1.8" class="stroke-amber-500/80" />
            <circle cx="210" cy="95" r="12" class="fill-rose-500" />
            <text x="210" y="99" text-anchor="middle" class="text-[13px] font-bold fill-white">+</text>
            <text x="210" y="182" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">越靠近正電荷，等位圓越密（電場隨 1/r² 變強）</text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>板間電位差 ΔV</span><span class="font-bold text-rose-600">{{ plateVoltage }} V</span></div>
            <USlider v-model="plateVoltage" :min="20" :max="400" :step="10" color="error" @update:model-value="emit('complete')" />
          </div>
          <div>
            <div class="flex justify-between text-xs font-medium mb-1"><span>板間距離 d</span><span class="font-bold text-indigo-600">{{ plateGapCm.toFixed(1) }} cm</span></div>
            <USlider v-model="plateGapCm" :min="1.5" :max="6.0" :step="0.1" color="primary" @update:model-value="emit('complete')" />
          </div>
          <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3 text-center">
            <div class="text-xs text-amber-800 dark:text-amber-300">電場梯度 E = |ΔV / d|</div>
            <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">{{ fieldVm.toFixed(0) }} V/m</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

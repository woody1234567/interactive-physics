<script setup lang="ts">
import {
  ATM_PA,
  MERCURY_DENSITY,
  SEAWATER_DENSITY,
  WATER_DENSITY_4C,
  calcDamTotalForce,
  calcHydrostaticPressure,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const depthM = ref(5.5)
const fluidKey = ref<'water' | 'seawater' | 'blood' | 'mercury'>('water')
const damWidthM = ref(40)

const fluids = {
  water: { label: '純水', density: WATER_DENSITY_4C, color: 'var(--phys-svg-area-sky)', stroke: 'var(--phys-svg-sky-text)' },
  seawater: { label: '海水', density: SEAWATER_DENSITY, color: 'var(--phys-svg-area-indigo)', stroke: 'var(--phys-svg-indigo-text)' },
  blood: { label: '全血', density: 1060, color: 'var(--phys-svg-area-rose)', stroke: 'var(--phys-svg-rose-text)' },
  mercury: { label: '水銀', density: MERCURY_DENSITY, color: 'var(--phys-svg-area-amber)', stroke: 'var(--phys-svg-amber-text)' }
}

const currentFluid = computed(() => fluids[fluidKey.value])
const gaugeP = computed(() => calcHydrostaticPressure(0, currentFluid.value.density, depthM.value))
const absP = computed(() => ATM_PA + gaugeP.value)
const damForceMN = computed(() => calcDamTotalForce(damWidthM.value, depthM.value, currentFluid.value.density) / 1e6)

const probeY = computed(() => 64 + (depthM.value / 20) * 140)
const arrowScale = (frac: number) => 12 + Math.min(54, (gaugeP.value / 2e5) * 42 * frac)

function applyPreset(d: number, f: 'water' | 'seawater' | 'blood' | 'mercury') {
  depthM.value = d
  fluidKey.value = f
  emit('complete')
}

function resetDefaults() {
  applyPreset(5.5, 'water')
  damWidthM.value = 40
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          靜水壓力探針：深度 h 與形狀無關性
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          拖曳深度 h 與切換不同流體，比較寬槽、窄管與水壩側面的壓力三角形變化。
        </p>
      </div>
      <UButton
        icon="i-lucide-rotate-ccw"
        variant="soft"
        color="neutral"
        size="xs"
        class="self-start sm:self-auto shrink-0"
        @click="resetDefaults"
      >
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 蓄水長 200 公里的水庫，壓力比一層 1 公分水膜大嗎？
      </div>
      多數人直覺以為水量越多、水壩受力越大，但答案其實「完全一樣」！靜止不可壓縮流體內部的壓力遵守 <strong>P₂ = P₁ + ρgh</strong>，只取決於<strong>垂直深度 h</strong> 與流體密度 ρ，與水平距離或容器形狀無關——這也是為什麼水壩永遠是「頂部薄、底部厚」的三角形剖面。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(5.5, 'water')">泳池 5.5 m</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1.35, 'blood')">站立心臟至足部 (1.35 m)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(10.3, 'water')">水深 +1 atm (10.3 m)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0.76, 'mercury')">水銀柱 0.76 m</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 245" class="h-auto w-full max-w-full select-none" role="img" aria-label="連通容器與水壩深度壓力分布圖">
          <defs>
            <marker id="ch11-c2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
          </defs>

          <!-- Surface pressure label -->
          <text x="200" y="30" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-muted)">
            水面 P₁ = P_atm = 101.3 kPa
          </text>
          <text x="200" y="46" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            ↓ h = 0 m（連通液面等高）
          </text>

          <!-- Wide tank + Narrow connected tube -->
          <path
            d="M 40 64 L 220 64 L 220 198 L 285 198 L 285 64 L 312 64 L 312 214 L 40 214 Z"
            :fill="currentFluid.color"
            :stroke="currentFluid.stroke"
            stroke-width="2"
          />

          <!-- Tilted branch -->
          <path
            d="M 312 180 L 392 64 L 414 64 L 312 214 Z"
            :fill="currentFluid.color"
            :stroke="currentFluid.stroke"
            stroke-width="1.8"
          />

          <!-- Equal depth horizontal dashed line -->
          <line x1="40" :y1="probeY" x2="368" :y2="probeY" stroke="var(--phys-svg-indigo-text)" stroke-width="1.5" stroke-dasharray="5 4" />

          <!-- Three probes at same depth h -->
          <circle cx="130" :cy="probeY" r="6" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <circle cx="298" :cy="probeY" r="6" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <circle :cx="312 + (214 - probeY) * 0.56" :cy="probeY" r="6" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />

          <!-- Dam wall pressure triangle on left wall -->
          <g v-for="frac in [0.25, 0.5, 0.75, 1]" :key="frac">
            <line
              :x1="40 + arrowScale(frac)"
              :y1="64 + 140 * frac"
              x2="42"
              :y2="64 + 140 * frac"
              stroke="var(--phys-svg-rose-text)"
              stroke-width="2"
              marker-end="url(#ch11-c2-arr)"
            />
          </g>

          <!-- Vertical depth guide -->
          <line x1="130" y1="64" x2="130" :y2="probeY" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <text x="138" :y="(64 + probeY) / 2 + 4" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            h = {{ depthM.toFixed(2) }} m
          </text>

          <text x="130" y="232" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-text)">寬容器 A</text>
          <text x="298" y="232" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-text)">細管 B</text>
          <text x="372" y="232" text-anchor="middle" font-size="10" font-weight="600" fill="var(--phys-svg-text)">斜管 C</text>
          <text x="220" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">
            同深度等壓：P_A = P_B = P_C = {{ formatCompact(absP / 1000, 1) }} kPa
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <div class="space-y-1.5">
            <div class="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
              選擇流體（ρ = {{ currentFluid.density }} kg/m³）
            </div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="(item, key) in fluids"
                :key="key"
                size="xs"
                :color="fluidKey === key ? 'primary' : 'neutral'"
                :variant="fluidKey === key ? 'solid' : 'outline'"
                @click="fluidKey = key as any; emit('complete')"
              >
                {{ item.label }}
              </UButton>
            </div>
          </div>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">探針垂直深度 h</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ depthM.toFixed(2) }} m</span>
            </div>
            <USlider v-model="depthM" :min="0" :max="20" :step="0.05" color="primary" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">假設垂直水壩寬度 W</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ damWidthM }} m</span>
            </div>
            <USlider v-model="damWidthM" :min="5" :max="100" :step="5" color="warning" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">靜水表壓 ΔP = ρgh</div>
            <div class="mt-0.5 text-base font-bold font-mono text-rose-600 dark:text-rose-400">{{ formatCompact(gaugeP / 1000, 2) }} kPa</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">絕對壓力 P₂</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ formatCompact(absP / 1000, 2) }} kPa</div>
          </div>
          <div class="col-span-2 rounded-xl bg-amber-50/70 p-3 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800/50">
            <div class="text-xs text-amber-800 dark:text-amber-300">若水深等於 {{ depthM.toFixed(1) }} m、寬 {{ damWidthM }} m，水壩總水平推力 F = ½ρgH·A</div>
            <div class="mt-0.5 text-base font-bold font-mono text-amber-900 dark:text-amber-200">{{ formatCompact(damForceMN, 2) }} MN</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

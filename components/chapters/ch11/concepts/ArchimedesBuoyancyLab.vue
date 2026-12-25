<script setup lang="ts">
import {
  WATER_DENSITY_4C,
  calcBuoyantForce,
  calcFloatingState,
  calcSubmergedFraction,
  calcWeightFromDensity,
  formatCompact
} from '~/utils/ch11Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const objDensity = ref(550)
const fluidDensity = ref(WATER_DENSITY_4C)
const blockVolumeM3 = ref(4.8)

const state = computed(() => calcFloatingState(objDensity.value, fluidDensity.value))
const subFrac = computed(() => calcSubmergedFraction(objDensity.value, fluidDensity.value))
const weightN = computed(() => calcWeightFromDensity(objDensity.value, blockVolumeM3.value))
const fbMaxN = computed(() => calcBuoyantForce(fluidDensity.value, blockVolumeM3.value))
const fbEqN = computed(() => (state.value === 'float' ? weightN.value : fbMaxN.value))

// Block vertical position inside tank (water surface at y=98)
const blockHeightPx = 68
const blockY = computed(() => {
  if (state.value === 'sink') return 148 // resting on bottom y=216
  if (state.value === 'neutral') return 118
  return 98 - blockHeightPx * (1 - subFrac.value)
})

const arrowLenW = computed(() => 18 + Math.min(48, (weightN.value / 1e5) * 40))
const arrowLenB = computed(() => 18 + Math.min(48, (fbEqN.value / 1e5) * 40))

function applyPreset(od: number, fd: number, vol = 4.8) {
  objDensity.value = od
  fluidDensity.value = fd
  blockVolumeM3.value = vol
  emit('complete')
}

function resetDefaults() {
  applyPreset(550, 1000, 4.8)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          阿基米德浮力與吃水深度模擬槽
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          自由調整物體與流體密度，即時觀察排開比例 V_disp / V、向上浮力 F_B 與沉浮平衡。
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

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 鐵塊沉底還是浮起，取決於它排開了多少水？
      </div>
      任何浸入流體的物體都會受到向上的<strong>浮力 F_B = ρ_fluid · V_disp · g</strong>，大小等於排開流體的重量。當均質物體密度小於流體時它會漂浮，且浸沒體積比例恰好等於 <strong>ρ_obj / ρ_fluid</strong>；同樣的原理也適用在空氣中——氦氣飛船就是靠排開比自己更重的空氣而升空！
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(550, 1000, 4.8)">黃松木筏 (浮 55%)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(917, 1000, 1.0)">冰塊 (浮 91.7%)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(1000, 1000, 1.0)">懸浮等密度</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(2700, 1000, 1.0)">鋁塊沉底</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(917, 1025, 1.0)">冰山在海水中</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 245" class="h-auto w-full max-w-full select-none" role="img" aria-label="阿基米德浮力水槽示意圖">
          <defs>
            <marker id="ch11-c5-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
            </marker>
            <marker id="ch11-c5-fb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>

          <!-- Tank walls -->
          <rect x="64" y="42" width="248" height="176" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <!-- Fluid -->
          <rect x="65" y="98" width="246" height="119" fill="var(--phys-svg-area-sky)" opacity="0.85" />
          <line x1="65" y1="98" x2="311" y2="98" stroke="var(--phys-svg-sky-text)" stroke-width="2" stroke-dasharray="6 3" />
          <text x="72" y="92" font-size="10" font-weight="600" fill="var(--phys-svg-sky-text)">液面</text>

          <!-- Object block -->
          <rect
            x="146"
            :y="blockY"
            width="84"
            :height="blockHeightPx"
            rx="6"
            :fill="state === 'sink' ? 'var(--phys-svg-area-rose)' : state === 'neutral' ? 'var(--phys-svg-area-indigo)' : 'var(--phys-svg-area-amber)'"
            :stroke="state === 'sink' ? 'var(--phys-svg-rose-text)' : state === 'neutral' ? 'var(--phys-svg-indigo-text)' : 'var(--phys-svg-amber-text)'"
            stroke-width="2.2"
          />
          <text x="188" :y="blockY + blockHeightPx / 2 + 4" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-text)">
            {{ objDensity }} kg/m³
          </text>

          <!-- Weight vector W (down) -->
          <line x1="176" :y1="blockY + 34" x2="176" :y2="blockY + 34 + arrowLenW" stroke="var(--phys-svg-rose-text)" stroke-width="3" marker-end="url(#ch11-c5-w)" />
          <text x="168" :y="blockY + 38 + arrowLenW" text-anchor="end" font-size="10" font-weight="700" fill="var(--phys-svg-rose-text)">W</text>

          <!-- Buoyancy vector F_B (up) -->
          <line x1="202" :y1="blockY + 34" x2="202" :y2="Math.max(18, blockY + 34 - arrowLenB)" stroke="var(--phys-svg-emerald-text)" stroke-width="3" marker-end="url(#ch11-c5-fb)" />
          <text x="210" :y="Math.max(24, blockY + 38 - arrowLenB)" font-size="10" font-weight="700" fill="var(--phys-svg-emerald-text)">F_B</text>

          <!-- Right Status Summary -->
          <rect x="326" y="42" width="102" height="176" rx="10" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="1" />
          <text x="377" y="68" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">狀態判斷</text>
          <text
            x="377"
            y="92"
            text-anchor="middle"
            font-size="14"
            font-weight="800"
            :fill="state === 'float' ? 'var(--phys-svg-emerald-text)' : state === 'neutral' ? 'var(--phys-svg-indigo-text)' : 'var(--phys-svg-rose-text)'"
          >
            {{ state === 'float' ? '漂浮' : state === 'neutral' ? '懸浮' : '下沉' }}
          </text>
          <text x="377" y="128" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">浸沒體積比例</text>
          <text x="377" y="150" text-anchor="middle" font-size="16" font-weight="800" fill="var(--phys-svg-indigo-text)">
            {{ (subFrac * 100).toFixed(1) }}%
          </text>
          <text x="377" y="180" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">露出比例</text>
          <text x="377" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="var(--phys-svg-text)">
            {{ ((1 - subFrac) * 100).toFixed(1) }}%
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">物體密度 ρ_obj</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ objDensity }} kg/m³</span>
            </div>
            <USlider v-model="objDensity" :min="150" :max="3000" :step="10" color="warning" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-sky-700 dark:text-sky-300">流體密度 ρ_fluid</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ fluidDensity }} kg/m³</span>
            </div>
            <USlider v-model="fluidDensity" :min="500" :max="2000" :step="25" color="primary" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">物體總體積 V</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ blockVolumeM3.toFixed(1) }} m³</span>
            </div>
            <USlider v-model="blockVolumeM3" :min="0.5" :max="8" :step="0.1" color="success" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">物體重量 W</div>
            <div class="mt-0.5 text-base font-bold font-mono text-rose-600 dark:text-rose-400">{{ formatCompact(weightN, 0) }} N</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">平衡浮力 F_B</div>
            <div class="mt-0.5 text-base font-bold font-mono text-emerald-700 dark:text-emerald-300">{{ formatCompact(fbEqN, 0) }} N</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { YOUNG_MODULUS_STEEL, linearExpansion, sidewalkBuckleHeight, thermalStress } from '~/utils/ch12Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'free' | 'locked' | 'buckle'>('locked')
const lengthM = ref(3.0)
const deltaTC = ref(19)

const dL = computed(() => linearExpansion(12e-6, lengthM.value, deltaTC.value))
const stressMPa = computed(() => thermalStress(YOUNG_MODULUS_STEEL, 12e-6, deltaTC.value) / 1e6)
const buckleCm = computed(() => sidewalkBuckleHeight(lengthM.value, dL.value) * 100)

function resetDefaults() {
  mode.value = 'locked'
  lengthM.value = 3.0
  deltaTC.value = 19
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          熱應力與受限結構拱起模擬室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換自由伸縮、剛性鎖死與人行道拱起三種情境，體會微小 ΔL 如何引發巨大破壞力。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 橋樑不留伸縮縫，只升溫 19 C° 會發生什麼事？
      </div>
      一根鋼樑若兩端完全被混凝土牆頂死，溫度上升時內部累積的壓應力 <strong>σ = YαΔT</strong> 高達 <strong>46 MPa（約 450 個大氣壓）</strong>，而且<strong>跟原長 L₀ 完全無關</strong>！如果換成沒有伸縮縫的人行道板，不到 0.5 mm 的伸長就能拱出 5 公分高的危險隆起。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" :color="mode === 'free' ? 'success' : 'neutral'" :variant="mode === 'free' ? 'solid' : 'outline'" @click="mode = 'free'; emit('complete')">自由膨脹（有伸縮縫）</UButton>
      <UButton size="xs" :color="mode === 'locked' ? 'error' : 'neutral'" :variant="mode === 'locked' ? 'solid' : 'outline'" @click="mode = 'locked'; emit('complete')">兩端鎖死（熱應力）</UButton>
      <UButton size="xs" :color="mode === 'buckle' ? 'warning' : 'neutral'" :variant="mode === 'buckle' ? 'solid' : 'outline'" @click="mode = 'buckle'; emit('complete')">無縫人行道（拱起）</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 210" class="h-auto w-full max-w-full select-none" role="img" aria-label="受限鋼樑熱應力與拱起示意圖">
          <!-- Ground line -->
          <line x1="24" y1="158" x2="416" y2="158" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <!-- Left fixed wall -->
          <rect x="34" y="88" width="22" height="70" fill="var(--phys-svg-grid)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
          <!-- Right wall (only for locked/buckle) -->
          <rect v-if="mode !== 'free'" x="384" y="88" width="22" height="70" fill="var(--phys-svg-grid)" stroke="var(--phys-svg-axis)" stroke-width="1.5" />

          <!-- Free expansion bar -->
          <g v-if="mode === 'free'">
            <rect x="56" y="114" :width="300 + Math.max(-24, Math.min(48, dL * 35000))" height="28" rx="4" fill="var(--phys-svg-area-emerald)" stroke="var(--phys-svg-emerald-text)" stroke-width="2" />
            <text x="220" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--phys-svg-emerald-text)">
              有伸縮縫 → 應力 σ = 0 MPa（自由伸長 {{ (dL * 1000).toFixed(2) }} mm）
            </text>
          </g>

          <!-- Locked stress bar -->
          <g v-else-if="mode === 'locked'">
            <rect x="56" y="114" width="328" height="28" rx="4" :fill="deltaTC >= 0 ? 'var(--phys-svg-area-rose)' : 'var(--phys-svg-area-indigo)'" :stroke="deltaTC >= 0 ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-indigo-text)'" stroke-width="2.2" />
            <text x="220" y="72" text-anchor="middle" font-size="12" font-weight="700" :fill="deltaTC >= 0 ? 'var(--phys-svg-rose-text)' : 'var(--phys-svg-indigo-text)'">
              {{ deltaTC >= 0 ? '壓應力' : '拉應力' }} |σ| = {{ Math.abs(stressMPa).toFixed(1) }} MPa（與 L₀ 無關）
            </text>
          </g>

          <!-- Buckled slabs -->
          <g v-else>
            <line x1="56" y1="138" x2="220" :y2="138 - Math.min(72, buckleCm * 6.5)" stroke="var(--phys-svg-amber-text)" stroke-width="14" stroke-linecap="round" />
            <line x1="220" :y1="138 - Math.min(72, buckleCm * 6.5)" x2="384" y2="138" stroke="var(--phys-svg-amber-text)" stroke-width="14" stroke-linecap="round" />
            <line x1="220" y1="138" x2="220" :y2="138 - Math.min(72, buckleCm * 6.5)" stroke="var(--phys-svg-rose-text)" stroke-dasharray="4 3" stroke-width="1.5" />
            <text x="220" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="var(--phys-svg-rose-text)">
              幾何放大拱高 y ≈ {{ buckleCm.toFixed(1) }} cm
            </text>
          </g>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">單板／鋼樑原長 L₀</span>
            <span class="font-mono">{{ lengthM.toFixed(1) }} m</span>
          </div>
          <USlider v-model="lengthM" :min="1" :max="10" :step="0.5" color="warning" @update:model-value="emit('complete')" />
        </label>

        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">溫度變化 ΔT</span>
            <span class="font-mono">{{ deltaTC >= 0 ? '+' : '' }}{{ deltaTC }} C°</span>
          </div>
          <USlider v-model="deltaTC" :min="-30" :max="50" :step="1" color="error" @update:model-value="emit('complete')" />
        </label>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">自由伸長量 ΔL</div>
            <div class="mt-0.5 text-base font-bold font-mono text-indigo-700 dark:text-indigo-300">{{ (dL * 1000).toFixed(2) }} mm</div>
          </div>
          <div class="rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
            <div class="text-xs text-slate-500 dark:text-slate-400">鎖死應力 σ</div>
            <div class="mt-0.5 text-base font-bold font-mono text-rose-600 dark:text-rose-400">{{ Math.abs(stressMPa).toFixed(1) }} MPa</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

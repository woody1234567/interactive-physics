<script setup lang="ts">
import { formatSci, netRadiationPower, radiationPower } from '~/utils/ch13Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const objTempK = ref(310)
const envTempK = ref(291)
const emissivity = ref(0.9)
const areaM2 = ref(1.7)

const pEmit = computed(() => radiationPower(emissivity.value, objTempK.value, areaM2.value))
const pAbs = computed(() => radiationPower(emissivity.value, envTempK.value, areaM2.value))
const pNet = computed(() => netRadiationPower(emissivity.value, areaM2.value, objTempK.value, envTempK.value))

const maxP = computed(() => Math.max(10, pEmit.value, pAbs.value))

function applyPreset(t: number, t0: number, e: number, a: number) {
  objTempK.value = t
  envTempK.value = t0
  emissivity.value = e
  areaM2.value = a
  emit('complete')
}

function resetDefaults() {
  applyPreset(310, 291, 0.9, 1.7)
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          史蒂芬-波茲曼淨輻射平衡：P_net = eσA(T⁴ − T₀⁴)
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          即時對照向外放射功率與環境吸收功率，感受 T⁴ 四次方非線性爆發威力。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 溫度只加倍，輻射功率為何暴增 16 倍？
      </div>
      公式 <strong>P = eσT⁴A</strong> 藏著驚人的四次方關係！記得兩大鐵律：① 溫度必須使用<strong>絕對溫標 K</strong>，② 淨輻射功率是 <strong>(T⁴ − T₀⁴)</strong>，絕對不等於 (T − T₀)⁴。當物體與環境同溫（T = T₀）時，進出功率剛好抵消。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(291, 291, 0.9, 3.5)">未點火暖爐平衡 (P_net = 0)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(310, 293, 0.95, 1.7)">人體於室溫散熱</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(600, 300, 1.0, 1.0)">溫度加倍對照 (16×)</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 205" class="h-auto w-full max-w-full select-none" role="img" aria-label="輻射放出與吸收功率平衡條圖">
          <line x1="48" y1="164" x2="392" y2="164" stroke="var(--phys-svg-axis)" stroke-width="1.8" />
          <!-- Emit Bar -->
          <rect x="92" :y="164 - (pEmit / maxP) * 116" width="76" :height="(pEmit / maxP) * 116" rx="4" fill="var(--phys-svg-area-rose)" stroke="var(--phys-svg-rose-text)" stroke-width="2" />
          <text x="130" y="182" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-rose-text)">放出 P_emit</text>
          <text x="130" :y="Math.max(24, 156 - (pEmit / maxP) * 116)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-rose-text)">{{ formatSci(pEmit, 1) }} W</text>

          <!-- Absorb Bar -->
          <rect x="272" :y="164 - (pAbs / maxP) * 116" width="76" :height="(pAbs / maxP) * 116" rx="4" fill="var(--phys-svg-area-sky)" stroke="var(--phys-svg-sky-text)" stroke-width="2" />
          <text x="310" y="182" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-sky-text)">吸收 P_abs</text>
          <text x="310" :y="Math.max(24, 156 - (pAbs / maxP) * 116)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-sky-text)">{{ formatSci(pAbs, 1) }} W</text>

          <text x="220" y="199" text-anchor="middle" font-size="11" font-weight="700" :fill="pNet > 0 ? 'var(--phys-svg-amber-text)' : pNet < 0 ? 'var(--phys-svg-indigo-text)' : 'var(--phys-svg-emerald-text)'">
            淨功率 P_net = {{ pNet >= 0 ? '+' : '' }}{{ formatSci(pNet, 1) }} W（{{ pNet > 0 ? '淨放熱' : pNet < 0 ? '淨吸熱' : '熱平衡' }}）
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-3.5">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">物體溫度 T</span>
            <span class="font-mono">{{ objTempK }} K ({{ (objTempK - 273.15).toFixed(0) }} °C)</span>
          </div>
          <USlider v-model="objTempK" :min="200" :max="800" :step="5" color="error" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-sky-700 dark:text-sky-300">環境溫度 T₀</span>
            <span class="font-mono">{{ envTempK }} K ({{ (envTempK - 273.15).toFixed(0) }} °C)</span>
          </div>
          <USlider v-model="envTempK" :min="200" :max="800" :step="5" color="primary" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">放射率 e</span>
            <span class="font-mono">{{ emissivity.toFixed(2) }}</span>
          </div>
          <USlider v-model="emissivity" :min="0.05" :max="1" :step="0.05" color="warning" @update:model-value="emit('complete')" />
        </label>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  DIFFUSION_PRESETS,
  ballisticTransitTime,
  diffusionTransitTime,
  fickDiffusedMass,
  formatSci
} from '~/utils/ch14Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const presetId = ref('leaf')
const areaFactor = ref(1.0)
const lengthFactor = ref(1.0)
const timeSec = ref(3600)

const preset = computed(() => DIFFUSION_PRESETS.find((p) => p.id === presetId.value) ?? DIFFUSION_PRESETS[0])
const effA = computed(() => preset.value.defaultA * areaFactor.value)
const effL = computed(() => preset.value.defaultL * lengthFactor.value)
const massKg = computed(() =>
  fickDiffusedMass(preset.value.D, effA.value, preset.value.defaultDeltaC, effL.value, timeSec.value)
)
const tDiff = computed(() => diffusionTransitTime(effL.value, preset.value.D))
const tBal = computed(() => ballisticTransitTime(effL.value, 500))

function resetDefaults() {
  presetId.value = 'leaf'
  areaFactor.value = 1.0
  lengthFactor.value = 1.0
  timeSec.value = 3600
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          菲克擴散定律模擬器：m = (DAΔC)t / L
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          切換不同擴散情境，比較純擴散穿透時間 L²/(2D) 與分子直線飛行時間 L/v_rms 的驚人落差。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
        背景故事 · 香水分子飛得比聲速快，為什麼擴散整間房還是這麼慢？
      </div>
      因為在空氣中，分子每秒碰撞數十億次，只能走極曲折的鋸齒狀隨機漫步！純擴散距離加倍，時間就暴增為 <strong>4 倍（t ∝ L²）</strong>。因此植物葉片氣孔與人體肺泡必須同時最大化總面積 A、最小化厚度 L！
    </div>

    <div class="flex flex-wrap gap-1.5">
      <UButton
        v-for="item in DIFFUSION_PRESETS"
        :key="item.id"
        size="xs"
        :color="presetId === item.id ? 'success' : 'neutral'"
        :variant="presetId === item.id ? 'solid' : 'outline'"
        @click="presetId = item.id; emit('complete')"
      >
        {{ item.nameZh }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-6 space-y-4">
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-emerald-700 dark:text-emerald-300">截面積倍率 A / A₀</span>
            <span class="font-mono">{{ areaFactor.toFixed(1) }}×</span>
          </div>
          <USlider v-model="areaFactor" :min="0.2" :max="4" :step="0.2" color="success" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-rose-700 dark:text-rose-300">擴散距離倍率 L / L₀</span>
            <span class="font-mono">{{ lengthFactor.toFixed(1) }}×</span>
          </div>
          <USlider v-model="lengthFactor" :min="0.2" :max="4" :step="0.2" color="error" @update:model-value="emit('complete')" />
        </label>
      </div>

      <div class="min-w-0 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-xl bg-emerald-50/70 p-3.5 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50">
          <div class="text-xs text-emerald-700 dark:text-emerald-300">1 小時擴散質量 m</div>
          <div class="mt-1 text-lg font-extrabold font-mono text-emerald-900 dark:text-emerald-200">{{ formatSci(massKg, 2) }} kg</div>
        </div>
        <div class="rounded-xl bg-slate-50 p-3.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
          <div class="text-xs text-slate-500">擴散常數 D</div>
          <div class="mt-1 text-lg font-extrabold font-mono text-slate-900 dark:text-slate-100">{{ formatSci(preset.D, 2) }} m²/s</div>
        </div>
        <div class="rounded-xl bg-rose-50/70 p-3.5 border border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/50">
          <div class="text-xs text-rose-700 dark:text-rose-300">純擴散穿透時間 L²/(2D)</div>
          <div class="mt-1 text-base font-bold font-mono text-rose-800 dark:text-rose-200">{{ formatSci(tDiff, 2) }} s</div>
        </div>
        <div class="rounded-xl bg-indigo-50/70 p-3.5 border border-indigo-200 dark:bg-indigo-950/30 dark:border-indigo-800/50">
          <div class="text-xs text-indigo-700 dark:text-indigo-300">直線無碰撞飛行 L/500</div>
          <div class="mt-1 text-base font-bold font-mono text-indigo-800 dark:text-indigo-200">{{ formatSci(tBal, 2) }} s</div>
        </div>
      </div>
    </div>
  </section>
</template>

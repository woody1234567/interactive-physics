<script setup lang="ts">
import { blackbodyGlowColor } from '~/utils/ch13Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const tempK = ref(1200)
const eLeft = ref(0.95)
const eRight = ref(0.15)
const splitCube = ref(false)

const glowColor = computed(() => blackbodyGlowColor(tempK.value))
const areaFactor = computed(() => (splitCube.value ? 4 / 3 : 1))
const glowLabel = computed(() => {
  if (tempK.value < 750) return '主要為不可見紅外線'
  if (tempK.value < 1100) return '開始發出暗紅可見光'
  if (tempK.value < 1600) return '橘紅色熱光'
  if (tempK.value < 2500) return '明亮白熾光'
  return '耀眼黃白／藍白光'
})

function resetDefaults() {
  tempK.value = 1200
  eLeft.value = 0.95
  eRight.value = 0.15
  splitCube.value = false
  emit('complete')
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          黑體發光顏色、放射率與表面積對照室
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          比較深色高放射率表面與銀白鏡面的吸收／反射比例，並觀察發光色隨溫度變化。
        </p>
      </div>
      <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
        重設預設值
      </UButton>
    </div>

    <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        背景故事 · 良吸收體一定也是良放射體！
      </div>
      熱輻射透過電磁波穿越真空。物體的<strong>放射率 e（0 ≤ e ≤ 1）</strong>同時決定了它「吸收」與「放射」的能力：黑色表面幾乎全盤吸收（e ≈ 1），拋光銀面則把大部分輻射反射掉（e ≈ 0.1）。溫度升高至約 1000 K 開始泛紅光，1700 K 則發出明亮白熾光！
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 440 215" class="h-auto w-full max-w-full select-none" role="img" aria-label="雙物體放射率與黑體發光對照圖">
          <!-- Left high-e block -->
          <rect x="44" y="54" width="124" height="96" rx="12" :fill="glowColor" :opacity="0.35 + eLeft * 0.65" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <text x="106" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">e = {{ eLeft.toFixed(2) }}</text>
          <text x="106" y="116" text-anchor="middle" font-size="10" fill="#ffffff">吸收 {{ (eLeft * 100).toFixed(0) }}% / 反射 {{ ((1 - eLeft) * 100).toFixed(0) }}%</text>
          <text x="106" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">深色／粗糙表面</text>

          <!-- Right low-e block (can split into two!) -->
          <g v-if="!splitCube">
            <rect x="272" y="54" width="124" height="96" rx="12" :fill="glowColor" :opacity="0.2 + eRight * 0.8" stroke="var(--phys-svg-axis)" stroke-width="2" />
          </g>
          <g v-else>
            <rect x="262" y="54" width="58" height="96" rx="8" :fill="glowColor" :opacity="0.2 + eRight * 0.8" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <rect x="344" y="54" width="58" height="96" rx="8" :fill="glowColor" :opacity="0.2 + eRight * 0.8" stroke="var(--phys-svg-axis)" stroke-width="2" />
          </g>
          <text x="334" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
            拋光銀面 (e = {{ eRight.toFixed(2) }}) · 面積 {{ splitCube ? '4/3×' : '1×' }}
          </text>
          <text x="220" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
            T = {{ tempK }} K → {{ glowLabel }}
          </text>
          <text x="220" y="200" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
            左／右輻射功率比：{{ ((eLeft / Math.max(0.05, eRight)) / areaFactor).toFixed(2) }}×
          </text>
        </svg>
      </div>

      <div class="min-w-0 lg:col-span-5 flex flex-col justify-center gap-4">
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-amber-700 dark:text-amber-300">表面絕對溫度 T</span>
            <span class="font-mono">{{ tempK }} K</span>
          </div>
          <USlider v-model="tempK" :min="300" :max="4000" :step="50" color="warning" @update:model-value="emit('complete')" />
        </label>
        <label class="block space-y-1.5">
          <div class="flex justify-between text-xs sm:text-sm">
            <span class="font-semibold text-indigo-700 dark:text-indigo-300">左側放射率 e₁</span>
            <span class="font-mono">{{ eLeft.toFixed(2) }}</span>
          </div>
          <USlider v-model="eLeft" :min="0.05" :max="1.0" :step="0.05" color="primary" @update:model-value="emit('complete')" />
        </label>
        <UButton size="xs" :color="splitCube ? 'success' : 'neutral'" :variant="splitCube ? 'solid' : 'outline'" @click="splitCube = !splitCube; emit('complete')">
          {{ splitCube ? '已對切右側正方體（暴露面積 × 4/3）' : '將右側正方體對切（觀察面積效應）' }}
        </UButton>
      </div>
    </div>
  </section>
</template>

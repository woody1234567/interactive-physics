<script setup lang="ts">
import { computeDiffractionAngleDeg } from '~/utils/ch17Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const shape = ref<'circular' | 'slit'>('circular')
const freqHz = ref(1500)
const openingM = ref(0.30)

const wavelengthM = computed(() => 343 / freqHz.value)
const diff = computed(() => computeDiffractionAngleDeg(wavelengthM.value, openingM.value, shape.value))

// Draw cone half-angle in SVG
const coneAngleRad = computed(() => {
  const deg = diff.value.angleDeg === null ? 84 : diff.value.angleDeg
  return (deg * Math.PI) / 180
})

const coneTop = computed(() => ({
  x: 110 + 280 * Math.cos(coneAngleRad.value),
  y: 105 - 280 * Math.sin(coneAngleRad.value)
}))
const coneBot = computed(() => ({
  x: 110 + 280 * Math.cos(coneAngleRad.value),
  y: 105 + 280 * Math.sin(coneAngleRad.value)
}))

// Opening gap in px
const gapHalfPx = computed(() => Math.min(46, Math.max(10, openingM.value * 70)))

function resetDefaults() {
  shape.value = 'circular'
  freqHz.value = 1500
  openingM.value = 0.30
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            聲波繞射擴散室：為何高音需要小單體（Tweeter）？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            比較單狹縫與圓孔開口，調整頻率 f 與開口寬度 D，即時觀察第一暗紋繞射錐角 θ。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 站在門外斜角仍聽得見音樂
        </div>
        為什麼走在走廊上還沒到達房門口，就能先聽見裡面傳出的低音鼓聲？這是<strong>繞射</strong>的傑作！決定擴散範圍的關鍵不是頻率或門寬本身，而是<strong>波長與開口尺寸的比值 λ / D</strong>。高頻聲音波長很短，若從大圓孔射出就會像手電筒光束一樣只直射前方。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="shape === 'circular' ? 'primary' : 'neutral'" :variant="shape === 'circular' ? 'solid' : 'outline'" @click="shape = 'circular'; emit('complete')">
          圓形喇叭口（sin θ = 1.22λ/D）
        </UButton>
        <UButton size="xs" :color="shape === 'slit' ? 'primary' : 'neutral'" :variant="shape === 'slit' ? 'solid' : 'outline'" @click="shape = 'slit'; emit('complete')">
          矩形門縫／單狹縫（sin θ = λ/D）
        </UButton>
        <span class="mx-1 text-xs text-slate-400">|</span>
        <UButton size="xs" variant="soft" color="warning" @click="freqHz = 1500; openingM = 0.30; shape = 'circular'; emit('complete')">1500 Hz（68°）</UButton>
        <UButton size="xs" variant="soft" color="error" @click="freqHz = 8500; openingM = 0.30; shape = 'circular'; emit('complete')">8500 Hz（9.4°）</UButton>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 210" class="w-full h-auto max-w-full select-none" aria-label="繞射擴散錐角示意圖">
            <defs>
              <clipPath id="ch17-diff-clip">
                <rect x="110" y="10" width="310" height="190" />
              </clipPath>
            </defs>
            <!-- Cone fill -->
            <g clip-path="url(#ch17-diff-clip)">
              <polygon
                :points="`110,105 ${coneTop.x.toFixed(1)},${coneTop.y.toFixed(1)} ${coneBot.x.toFixed(1)},${coneBot.y.toFixed(1)}`"
                fill="var(--phys-svg-area-indigo)"
                opacity="0.7"
              />
              <line x1="110" y1="105" :x2="coneTop.x" :y2="coneTop.y" stroke-width="2" class="stroke-indigo-600 dark:stroke-indigo-400" stroke-dasharray="5,3" />
              <line x1="110" y1="105" :x2="coneBot.x" :y2="coneBot.y" stroke-width="2" class="stroke-indigo-600 dark:stroke-indigo-400" stroke-dasharray="5,3" />
            </g>
            <!-- Center axis -->
            <line x1="35" y1="105" x2="415" y2="105" stroke="var(--phys-svg-axis)" stroke-width="1.2" stroke-dasharray="3,4" />
            <!-- Incoming plane waves -->
            <line v-for="wx in [42, 60, 78, 96]" :key="wx" :x1="wx" y1="35" :x2="wx" y2="175" stroke-width="2" class="stroke-sky-500/60 dark:stroke-sky-400/60" />
            <!-- Wall with opening -->
            <rect x="104" y="10" width="12" :height="Math.max(5, 95 - gapHalfPx)" rx="2" class="fill-slate-600 dark:fill-slate-400" />
            <rect x="104" :y="105 + gapHalfPx" width="12" :height="Math.max(5, 95 - gapHalfPx)" rx="2" class="fill-slate-600 dark:fill-slate-400" />
            <text x="195" y="99" class="text-[12px] font-bold fill-indigo-700 dark:fill-indigo-300">
              θ = {{ diff.angleDeg === null ? '> 90°（全擴散）' : `${diff.angleDeg.toFixed(1)}°` }}
            </text>
            <text x="265" y="198" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
              主要聲能集中於中央 ±θ 夾角內（λ/D = {{ diff.ratio.toFixed(2) }}）
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">繞射角 θ</div>
              <div class="text-2xl font-extrabold text-indigo-800 dark:text-indigo-200">
                {{ diff.angleDeg === null ? '全擴散' : `${diff.angleDeg.toFixed(1)}°` }}
              </div>
            </div>
            <div class="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/35 p-3">
              <div class="text-[11px] text-amber-800 dark:text-amber-300">比值 λ / D</div>
              <div class="text-2xl font-extrabold text-amber-700 dark:text-amber-200">{{ diff.ratio.toFixed(2) }}</div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>聲波頻率 f（λ = {{ wavelengthM.toFixed(3) }} m）</span>
                <span class="font-bold text-indigo-600 dark:text-indigo-400">{{ freqHz }} Hz</span>
              </div>
              <USlider v-model="freqHz" :min="400" :max="10000" :step="100" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>開口寬度／直徑 D</span>
                <span class="font-bold text-amber-600 dark:text-amber-400">{{ openingM.toFixed(2) }} m</span>
              </div>
              <USlider v-model="openingM" :min="0.05" :max="1.2" :step="0.01" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div class="text-xs font-semibold text-slate-700 dark:text-slate-200 pt-1">
              擴散特性：{{ diff.dispersionLabel }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

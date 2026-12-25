<script setup lang="ts">
import {
  buildPolylinePoints,
  computeVariableForceWork,
  evaluateVariableForce,
  type VariableForceProfile
} from '~/utils/ch06Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const profile = ref<VariableForceProfile>('compound-bow')
const sEnd = ref(0.5)
const nRects = ref(12)
const springK = ref(250)

const calc = computed(() =>
  computeVariableForceWork(profile.value, sEnd.value, nRects.value, springK.value)
)

const yDomain = computed(() => {
  if (profile.value === 'mixed-step') return { min: -120, max: 180 }
  return { min: 0, max: 210 }
})

const pad = { left: 48, right: 20, top: 20, bottom: 34 }
const plotW = 440 - pad.left - pad.right
const plotH = 250 - pad.top - pad.bottom

function sx(s: number): number {
  return pad.left + (s / 0.5) * plotW
}

function sy(f: number): number {
  const { min, max } = yDomain.value
  return pad.top + ((max - f) / (max - min)) * plotH
}

const curvePoints = computed(() => {
  const pts: Array<[number, number]> = []
  for (let i = 0; i <= 100; i++) {
    const s = (i / 100) * 0.5
    pts.push([sx(s), sy(evaluateVariableForce(profile.value, s, springK.value))])
  }
  return buildPolylinePoints(pts)
})

const zeroY = computed(() => sy(0))
const errorPct = computed(() => {
  if (Math.abs(calc.value.exactWork) < 1e-6) return 0
  return Math.abs((calc.value.riemannWork - calc.value.exactWork) / calc.value.exactWork) * 100
})

function mark() {
  emit('complete')
}

function resetDefaults() {
  profile.value = 'compound-bow'
  sEnd.value = 0.5
  nRects.value = 12
  springK.value = 250
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            變力做功與面積逼近：為什麼複合弓能省力瞄準？
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            切換力曲線與黎曼和矩形數量 N，親眼見證「曲線下有號面積」收斂為精確總功。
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

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 複合弓的聰明曲線
        </div>
        真實世界中，施力很少永遠固定。拉開彈簧時力越拉越大；射箭選手拉開高科技複合弓時，拉力卻會在中段衝上 180 N 高峰，滿弓前反而降到 108 N！因為總儲能取決於 <strong>F–s 曲線下的總面積</strong>，這讓射手可以用較小的力量穩定瞄準，卻依然賦予箭矢驚人的動能。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="profile === 'compound-bow' ? 'primary' : 'neutral'" :variant="profile === 'compound-bow' ? 'solid' : 'outline'" @click="profile = 'compound-bow'; mark()">
          複合弓曲線
        </UButton>
        <UButton size="xs" :color="profile === 'spring' ? 'primary' : 'neutral'" :variant="profile === 'spring' ? 'solid' : 'outline'" @click="profile = 'spring'; mark()">
          線性彈簧 F = ks
        </UButton>
        <UButton size="xs" :color="profile === 'mixed-step' ? 'primary' : 'neutral'" :variant="profile === 'mixed-step' ? 'solid' : 'outline'" @click="profile = 'mixed-step'; mark()">
          含負功區間階梯力
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-4 lg:col-span-5">
          <div class="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>拉動距離上限 s</span>
                <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ sEnd.toFixed(2) }} m</span>
              </div>
              <input v-model.number="sEnd" type="range" min="0.05" max="0.5" step="0.01" class="phys-slider" @input="mark">
            </div>

            <div class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>切分矩形數量 N</span>
                <span class="font-mono text-amber-700 dark:text-amber-300">{{ nRects }} 格</span>
              </div>
              <input v-model.number="nRects" type="range" min="2" max="40" step="1" class="phys-slider-amber" @input="mark">
            </div>

            <div v-if="profile === 'spring'" class="space-y-1">
              <div class="flex justify-between text-xs font-semibold">
                <span>彈簧常數 k</span>
                <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ springK }} N/m</span>
              </div>
              <input v-model.number="springK" type="range" min="100" max="400" step="10" class="phys-slider-emerald" @input="mark">
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] text-slate-500 dark:text-slate-400">矩形估算功（黎曼和）</div>
              <div class="font-mono text-lg font-bold text-amber-700 dark:text-amber-300">{{ calc.riemannWork.toFixed(2) }} J</div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div class="text-[11px] text-slate-500 dark:text-slate-400">精確面積（參考積分）</div>
              <div class="font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300">{{ calc.exactWork.toFixed(2) }} J</div>
            </div>
          </div>

          <p class="text-xs text-slate-600 dark:text-slate-400">
            目前相對誤差：<span class="font-mono font-semibold">{{ errorPct.toFixed(2) }}%</span>。試著將 N 調高至 30 以上，觀察矩形如何緊密貼合曲線。
          </p>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 250" class="w-full h-auto max-w-full select-none" role="img" aria-label="變力對位移曲線與黎曼和逼近圖">
            <!-- Grid lines -->
            <line :x1="pad.left" :y1="zeroY" :x2="440 - pad.right" :y2="zeroY" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
            <line :x1="pad.left" :y1="pad.top" :x2="pad.left" :y2="250 - pad.bottom" stroke="var(--phys-svg-axis)" stroke-width="1.5" />

            <!-- Riemann Rectangles -->
            <rect
              v-for="(r, idx) in calc.rects"
              :key="idx"
              :x="sx(r.x)"
              :y="r.force >= 0 ? sy(r.force) : zeroY"
              :width="Math.max(1, (r.dx / 0.5) * plotW)"
              :height="Math.abs(sy(r.force) - zeroY)"
              :fill="r.force >= 0 ? 'var(--phys-svg-area-amber)' : 'var(--phys-svg-area-rose)'"
              :stroke="r.force >= 0 ? '#d97706' : '#e11d48'"
              stroke-width="0.8"
              opacity="0.85"
            />

            <!-- Smooth Curve -->
            <polyline :points="curvePoints" fill="none" stroke="#4f46e5" stroke-width="2.5" stroke-linejoin="round" />

            <!-- Axis Labels -->
            <text x="240" y="242" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              位移 s (m)
            </text>
            <text x="16" y="128" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)" transform="rotate(-90 16 128)">
              F cos θ (N)
            </text>
            <text v-for="tick in [0, 0.1, 0.2, 0.3, 0.4, 0.5]" :key="tick" :x="sx(tick)" :y="231" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">
              {{ tick.toFixed(1) }}
            </text>
            <text :x="pad.left - 6" :y="sy(yDomain.max) + 4" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">
              {{ yDomain.max }}
            </text>
            <text :x="pad.left - 6" :y="zeroY + 4" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">
              0
            </text>
            <text v-if="yDomain.min < 0" :x="pad.left - 6" :y="sy(yDomain.min) + 4" text-anchor="end" font-size="10" fill="var(--phys-svg-muted)">
              {{ yDomain.min }}
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>

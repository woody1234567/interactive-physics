<script setup lang="ts">
import { angleToRad, computeArcLength, radToAngle } from '~/utils/ch08Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const thetaDeg = ref(60)
const radiusM = ref(2.0)

const thetaRad = computed(() => angleToRad(thetaDeg.value, 'deg'))
const thetaRev = computed(() => radToAngle(thetaRad.value, 'rev'))
const arcLength = computed(() => computeArcLength(radiusM.value, thetaRad.value))

const svgR = computed(() => 36 + (radiusM.value / 5) * 44)
const cx = 220
const cy = 115
const endPt = computed(() => {
  const rad = -thetaRad.value
  return {
    x: cx + svgR.value * Math.cos(rad),
    y: cy + svgR.value * Math.sin(rad)
  }
})
const arcPath = computed(() => {
  if (thetaDeg.value <= 0) return ''
  if (thetaDeg.value >= 359.5) return ''
  const large = thetaDeg.value > 180 ? 1 : 0
  return `M ${cx + svgR.value} ${cy} A ${svgR.value} ${svgR.value} 0 ${large} 0 ${endPt.value.x} ${endPt.value.y}`
})

function mark() {
  emit('complete')
}

function resetDefaults() {
  thetaDeg.value = 60
  radiusM.value = 2.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            角位移與弧度換算圓盤：θ = s / r
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整角度與半徑，同步觀察度（deg）、圈（rev）、弧度（rad）與弧長 s 的幾何關係。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 同步衛星間距與日全食的巧合
        </div>
        軌道半徑 4.23 × 10⁷ m 的兩顆同步衛星只要相隔 2°，彼此距離就超過 1480 公里！而月球直徑比太陽小了約 400 倍，但離我們也近了約 400 倍，因此兩者的張角（s/r）都約為 <strong>0.009 rad</strong>，才能在地球上演出完美的日全食。
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>轉動角度 θ</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ thetaDeg }}°</span>
            </div>
            <input v-model.number="thetaDeg" type="range" min="0" max="360" step="1" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>圓盤半徑 r</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ radiusM.toFixed(1) }} m</span>
            </div>
            <input v-model.number="radiusM" type="range" min="0.5" max="5.0" step="0.1" class="phys-slider-amber" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">弧度 (rad)</div>
              <div class="font-mono text-base font-bold">{{ thetaRad.toFixed(3) }} rad</div>
            </div>
            <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
              <div class="text-[11px] text-amber-700 dark:text-amber-300">圈數 (rev)</div>
              <div class="font-mono text-base font-bold">{{ thetaRev.toFixed(3) }} rev</div>
            </div>
          </div>
          <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
            <div class="text-[11px] text-emerald-700 dark:text-emerald-300">弧長 s = rθ（θ 必用 rad）</div>
            <div class="font-mono text-xl font-extrabold text-emerald-900 dark:text-emerald-100">{{ arcLength.toFixed(2) }} m</div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 230" class="w-full h-auto max-w-full select-none">
            <circle :cx="cx" :cy="cy" :r="svgR" fill="var(--phys-svg-surface)" stroke="var(--phys-svg-grid)" stroke-width="2" />
            <line :x1="cx" :y1="cy" :x2="cx + svgR" :y2="cy" stroke="var(--phys-svg-muted)" stroke-width="2" stroke-dasharray="4 3" />
            <line :x1="cx" :y1="cy" :x2="endPt.x" :y2="endPt.y" stroke="#4f46e5" stroke-width="3" />
            <path v-if="arcPath" :d="arcPath" fill="none" stroke="#059669" stroke-width="4" />
            <circle v-if="thetaDeg >= 359.5" :cx="cx" :cy="cy" :r="svgR" fill="none" stroke="#059669" stroke-width="4" />
            <circle :cx="cx" :cy="cy" r="4" fill="var(--phys-svg-axis)" />
            <circle :cx="endPt.x" :cy="endPt.y" r="6" fill="#059669" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text x="220" y="216" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              1 rad ≈ 57.3°（此時弧長 s 剛好等於半徑 r）
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>

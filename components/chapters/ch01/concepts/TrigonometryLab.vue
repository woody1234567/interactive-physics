<script setup lang="ts">
import {
  computeGradeAngleDeg,
  computeHorizonDistance,
  solveRightTriangleFromAngleAndAdjacent,
  solveRightTriangleFromSides
} from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mode = ref<'free' | 'building' | 'lake' | 'horizon'>('building')

// Free & Building parameters
const angleDeg = ref(50)
const adjacent = ref(67.2)

// Lake parameters
const lakeDist = ref(14.0)
const lakeDepth = ref(2.25)
const lakeProbeDist = ref(22.0)

// Horizon parameters
const eyeHeight = ref(1.6)

const activeTriangle = computed(() => {
  if (mode.value === 'lake') {
    return solveRightTriangleFromSides(lakeDepth.value, lakeDist.value)
  }
  return solveRightTriangleFromAngleAndAdjacent(angleDeg.value, adjacent.value)
})

const farLakeDepth = computed(() => {
  const tri = solveRightTriangleFromSides(lakeDepth.value, lakeDist.value)
  return lakeProbeDist.value * tri.tanVal
})

const horizonMeters = computed(() => computeHorizonDistance(eyeHeight.value))
const grade12Deg = computed(() => computeGradeAngleDeg(12))

// Compute SVG triangle vertices fitting neatly inside 380×240
const svgTri = computed(() => {
  const baseLeftX = 56
  const baseY = 198
  const maxW = 240
  const maxH = 148
  const ratio = activeTriangle.value.opposite / Math.max(1e-6, activeTriangle.value.adjacent)

  let w = maxW
  let h = w * ratio
  if (h > maxH) {
    h = maxH
    w = h / Math.max(1e-6, ratio)
  }
  w = Math.max(40, w)
  h = Math.max(24, h)

  return {
    x0: baseLeftX,
    y0: baseY,
    x1: baseLeftX + w,
    y1: baseY,
    x2: baseLeftX + w,
    y2: baseY - h,
    w,
    h
  }
})

function switchMode(next: 'free' | 'building' | 'lake' | 'horizon') {
  mode.value = next
  if (next === 'building') {
    angleDeg.value = 50
    adjacent.value = 67.2
  } else if (next === 'free') {
    angleDeg.value = 35
    adjacent.value = 100
  }
  emit('complete')
}

function resetDefaults() {
  mode.value = 'building'
  angleDeg.value = 50
  adjacent.value = 67.2
  lakeDist.value = 14.0
  lakeDepth.value = 2.25
  lakeProbeDist.value = 22.0
  eyeHeight.value = 1.6
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            直角三角形三角函數與畢氏定理工作台
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            自由切換情境，即時觀察對邊 hₒ、鄰邊 hₐ、斜邊 h 如何隨角度 θ 連動。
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

      <!-- Background Story -->
      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 不用爬到樓頂也能測樓高！
        </div>
        陽光把一棟摩天大樓的影子投在地面上，只要在地上量出影長和陽光仰角，就能利用直角三角形的比例算出樓高。
        同樣的原理還能讓救生員推估遠方湖水深度，甚至算出人站在海邊能看見多遠的地平線。
      </div>

      <!-- Mode Buttons -->
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="mode === 'building' ? 'primary' : 'neutral'" :variant="mode === 'building' ? 'solid' : 'outline'" @click="switchMode('building')">
          大樓影子測高（tan θ）
        </UButton>
        <UButton size="xs" :color="mode === 'lake' ? 'primary' : 'neutral'" :variant="mode === 'lake' ? 'solid' : 'outline'" @click="switchMode('lake')">
          湖底坡度測深（tan⁻¹）
        </UButton>
        <UButton size="xs" :color="mode === 'horizon' ? 'primary' : 'neutral'" :variant="mode === 'horizon' ? 'solid' : 'outline'" @click="switchMode('horizon')">
          地平線視距（畢氏定理）
        </UButton>
        <UButton size="xs" :color="mode === 'free' ? 'primary' : 'neutral'" :variant="mode === 'free' ? 'solid' : 'outline'" @click="switchMode('free')">
          自由探索
        </UButton>
      </div>

      <!-- Main Split Layout -->
      <div v-if="mode !== 'horizon'" class="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <!-- SVG Right Triangle -->
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 380 240" class="h-auto w-full max-w-full select-none" role="img" aria-label="直角三角形三角函數示意圖">
            <!-- Shaded Triangle -->
            <polygon
              :points="`${svgTri.x0},${svgTri.y0} ${svgTri.x1},${svgTri.y1} ${svgTri.x2},${svgTri.y2}`"
              fill="var(--phys-svg-area-indigo)"
              fill-opacity="0.55"
            />

            <!-- Right Angle Marker -->
            <path
              :d="`M ${svgTri.x1 - 14} ${svgTri.y1} L ${svgTri.x1 - 14} ${svgTri.y1 - 14} L ${svgTri.x1} ${svgTri.y1 - 14}`"
              fill="none"
              stroke="var(--phys-svg-axis)"
              stroke-width="1.5"
            />

            <!-- Adjacent Side (ha) -->
            <line :x1="svgTri.x0" :y1="svgTri.y0" :x2="svgTri.x1" :y2="svgTri.y1" stroke="var(--phys-svg-emerald-text)" stroke-width="3.5" stroke-linecap="round" />
            <!-- Opposite Side (ho) -->
            <line :x1="svgTri.x1" :y1="svgTri.y1" :x2="svgTri.x2" :y2="svgTri.y2" stroke="var(--phys-svg-amber-text)" stroke-width="3.5" stroke-linecap="round" />
            <!-- Hypotenuse (h) -->
            <line :x1="svgTri.x0" :y1="svgTri.y0" :x2="svgTri.x2" :y2="svgTri.y2" stroke="var(--phys-svg-indigo-text)" stroke-width="3.5" stroke-linecap="round" />

            <!-- Angle Arc -->
            <path
              :d="`M ${svgTri.x0 + 28} ${svgTri.y0} A 28 28 0 0 0 ${svgTri.x0 + 28 * Math.cos((activeTriangle.angleDeg * Math.PI) / 180)} ${svgTri.y0 - 28 * Math.sin((activeTriangle.angleDeg * Math.PI) / 180)}`"
              fill="none"
              stroke="var(--phys-svg-rose-text)"
              stroke-width="2"
            />
            <text :x="svgTri.x0 + 36" :y="svgTri.y0 - 9" font-size="11.5" font-weight="700" fill="var(--phys-svg-rose-text)">
              θ = {{ activeTriangle.angleDeg.toFixed(1) }}°
            </text>

            <!-- Edge Labels -->
            <text :x="(svgTri.x0 + svgTri.x1) / 2" :y="svgTri.y0 + 22" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--phys-svg-emerald-text)">
              鄰邊 hₐ = {{ activeTriangle.adjacent.toFixed(1) }} m
            </text>
            <text :x="svgTri.x1 + 8" :y="(svgTri.y1 + svgTri.y2) / 2 + 4" text-anchor="start" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
              hₒ = {{ activeTriangle.opposite.toFixed(1) }} m
            </text>
            <text
              :x="(svgTri.x0 + svgTri.x2) / 2 - 8"
              :y="(svgTri.y0 + svgTri.y2) / 2 - 8"
              text-anchor="end"
              font-size="11"
              font-weight="700"
              fill="var(--phys-svg-indigo-text)"
            >
              斜邊 h = {{ activeTriangle.hypotenuse.toFixed(1) }} m
            </text>
          </svg>
        </div>

        <!-- Controls & Readouts -->
        <div class="min-w-0 lg:col-span-5 space-y-4">
          <div v-if="mode === 'lake'" class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>離岸測量距離 hₐ</span>
                <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ lakeDist.toFixed(1) }} m</span>
              </div>
              <input v-model.number="lakeDist" type="range" min="5" max="30" step="0.5" class="phys-slider-emerald" @input="emit('complete')">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>測得水深 hₒ</span>
                <span class="font-mono text-amber-700 dark:text-amber-300">{{ lakeDepth.toFixed(2) }} m</span>
              </div>
              <input v-model.number="lakeDepth" type="range" min="0.5" max="10" step="0.05" class="phys-slider-amber" @input="emit('complete')">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>預測遠處離岸距離</span>
                <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ lakeProbeDist.toFixed(1) }} m</span>
              </div>
              <input v-model.number="lakeProbeDist" type="range" min="10" max="50" step="1" class="phys-slider" @input="emit('complete')">
            </div>
            <UAlert
              color="primary"
              variant="soft"
              icon="i-lucide-waves"
              :title="`斜角 θ = tan⁻¹(${lakeDepth.toFixed(2)} / ${lakeDist.toFixed(1)}) = ${activeTriangle.angleDeg.toFixed(2)}°`"
              :description="`若湖底維持同樣坡度，離岸 ${lakeProbeDist.toFixed(1)} m 處的水深將為 ${farLakeDepth.toFixed(2)} m。`"
            />
          </div>

          <div v-else class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>仰角 θ</span>
                <span class="font-mono text-rose-700 dark:text-rose-300">{{ angleDeg.toFixed(1) }}°</span>
              </div>
              <input v-model.number="angleDeg" type="range" min="10" max="75" step="0.5" class="phys-slider" @input="emit('complete')">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>{{ mode === 'building' ? '影子長度 hₐ' : '鄰邊長度 hₐ' }}</span>
                <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ adjacent.toFixed(1) }} m</span>
              </div>
              <input v-model.number="adjacent" type="range" min="20" max="150" step="0.2" class="phys-slider-emerald" @input="emit('complete')">
            </div>
          </div>

          <!-- Trig Ratios KPI Grid -->
          <div class="grid grid-cols-2 gap-2.5 text-center">
            <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">sin θ = hₒ / h</div>
              <div class="mt-0.5 font-mono text-base font-bold text-indigo-700 dark:text-indigo-300">
                {{ activeTriangle.sinVal.toFixed(3) }}
              </div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">cos θ = hₐ / h</div>
              <div class="mt-0.5 font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">
                {{ activeTriangle.cosVal.toFixed(3) }}
              </div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">tan θ = hₒ / hₐ</div>
              <div class="mt-0.5 font-mono text-base font-bold text-amber-700 dark:text-amber-300">
                {{ activeTriangle.tanVal.toFixed(3) }}
              </div>
            </div>
            <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">餘角 (90° − θ)</div>
              <div class="mt-0.5 font-mono text-base font-bold text-slate-800 dark:text-slate-200">
                {{ activeTriangle.complementDeg.toFixed(1) }}°
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 text-xs font-mono text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-200">
            畢氏定理驗證：h² = {{ activeTriangle.hSquared.toFixed(0) }} ≈ hₒ² + hₐ² = {{ activeTriangle.sumLegSquares.toFixed(0) }}
          </div>
        </div>
      </div>

      <!-- Horizon Distance Mode -->
      <div v-else class="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 380 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="地球弧面與地平線視距直角三角形">
            <!-- Earth Arc -->
            <circle cx="150" cy="300" r="195" fill="var(--phys-svg-area-sky)" stroke="var(--phys-svg-sky-text)" stroke-width="2" />
            <!-- Tangent Line of Sight (d) -->
            <line x1="150" y1="68" x2="296" y2="171" stroke="var(--phys-svg-amber-text)" stroke-width="3" stroke-dasharray="6 3" />
            <!-- Radius to Eye (R + h) -->
            <line x1="150" y1="212" x2="150" y2="68" stroke="var(--phys-svg-indigo-text)" stroke-width="2.5" />
            <!-- Radius to Horizon (R) -->
            <line x1="150" y1="212" x2="296" y2="171" stroke="var(--phys-svg-emerald-text)" stroke-width="2.5" />
            <!-- Eye dot -->
            <circle cx="150" cy="68" r="5" fill="var(--phys-svg-amber-text)" />
            <!-- Horizon dot -->
            <circle cx="296" cy="171" r="5" fill="var(--phys-svg-emerald-text)" />
            <!-- Labels -->
            <text x="150" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--phys-svg-text)">
              觀察者眼睛（離海面 h = {{ eyeHeight.toFixed(1) }} m）
            </text>
            <text x="234" y="108" font-size="11.5" font-weight="700" fill="var(--phys-svg-amber-text)">
              視距 d = {{ (horizonMeters / 1000).toFixed(2) }} km
            </text>
            <text x="304" y="168" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">
              切點 90°
            </text>
            <text x="150" y="148" text-anchor="middle" font-size="11" fill="var(--phys-svg-indigo-text)">
              地心方向 (R + h)
            </text>
          </svg>
        </div>

        <div class="min-w-0 lg:col-span-5 space-y-4">
          <div class="space-y-1">
            <div class="flex justify-between text-xs sm:text-sm font-medium">
              <span>觀察高度 h（從海邊站立到觀景台）</span>
              <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">{{ eyeHeight.toFixed(1) }} m</span>
            </div>
            <input v-model.number="eyeHeight" type="range" min="1" max="150" step="0.5" class="phys-slider" @input="emit('complete')">
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
              <div class="text-[11px] font-semibold text-amber-800 dark:text-amber-300">地平線視距 (km)</div>
              <div class="mt-0.5 font-mono text-xl font-extrabold text-slate-900 dark:text-slate-100">
                {{ (horizonMeters / 1000).toFixed(2) }} km
              </div>
            </div>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div class="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">相當於英里 (mi)</div>
              <div class="mt-0.5 font-mono text-xl font-extrabold text-slate-900 dark:text-slate-100">
                {{ (horizonMeters / 1609.34).toFixed(2) }} mi
              </div>
            </div>
          </div>

          <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            公式來自畢氏定理：<span class="font-mono">(R + h)² = R² + d²</span>，整理得 <span class="font-mono">d = √(2Rh + h²)</span>（地球半徑 <span class="font-mono">R = 6.38 × 10⁶ m</span>）。另舉一例：標示 12% 的山路坡度，對應仰角為 <span class="font-mono">tan⁻¹(0.12) = {{ grade12Deg.toFixed(2) }}°</span>。
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

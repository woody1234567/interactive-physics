<script setup lang="ts">
import {
  addVectors,
  computeVectorSvgScale,
  formatCompassDirection,
  negateVector,
  subtractVectors,
  triangleInequalityBounds,
  vectorAngleDeg,
  vectorFromPolar,
  vectorMagnitude
} from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const opMode = ref<'add' | 'sub'>('add')
const magA = ref(275)
const angA = ref(0)
const magB = ref(125)
const angB = ref(125) // 55° N of W

const vecA = computed(() => vectorFromPolar(magA.value, angA.value))
const vecB = computed(() => vectorFromPolar(magB.value, angB.value))
const effectiveB = computed(() => (opMode.value === 'add' ? vecB.value : negateVector(vecB.value)))
const vecR = computed(() =>
  opMode.value === 'add' ? addVectors(vecA.value, vecB.value) : subtractVectors(vecA.value, vecB.value)
)

const magR = computed(() => vectorMagnitude(vecR.value))
const angR = computed(() => vectorAngleDeg(vecR.value))
const bounds = computed(() => triangleInequalityBounds(magA.value, magB.value))
const boundPercent = computed(() => {
  const span = bounds.value.max - bounds.value.min
  if (span < 1e-6) return 100
  return Math.max(0, Math.min(100, ((magR.value - bounds.value.min) / span) * 100))
})

// Dynamic centered SVG mapping
const svgCx = 200
const svgCy = 150
const scale = computed(() => {
  const pts = [
    { x: 0, y: 0 },
    vecA.value,
    vecB.value,
    effectiveB.value,
    vecR.value
  ]
  return computeVectorSvgScale(pts, 125, 100)
})

function sx(x: number): number {
  return svgCx + x * scale.value
}
function sy(y: number): number {
  return svgCy - y * scale.value
}

function applyPreset(preset: 'colinear' | 'perp' | 'general' | 'cancel') {
  if (preset === 'colinear') {
    opMode.value = 'add'
    magA.value = 275; angA.value = 0; magB.value = 125; angB.value = 0
  } else if (preset === 'perp') {
    opMode.value = 'add'
    magA.value = 275; angA.value = 0; magB.value = 125; angB.value = 90
  } else if (preset === 'general') {
    opMode.value = 'add'
    magA.value = 275; angA.value = 0; magB.value = 125; angB.value = 125
  } else {
    opMode.value = 'add'
    magA.value = 200; angA.value = 0; magB.value = 200; angB.value = 180
  }
  emit('complete')
}

function setOp(mode: 'add' | 'sub') {
  opMode.value = mode
  emit('complete')
}

function resetDefaults() {
  applyPreset('general')
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            頭尾相接（Tail-to-Head）向量加減畫布
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            把第二支箭頭接在第一支箭頭尖端；向量減法就是先將 B⃗ 反向變成 −B⃗ 再相加。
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
      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 走了 275 m 又走 125 m，為什麼不是 400 m？
        </div>
        當兩段位移方向不同時，總位移不能直接用純量相加；只有同方向共線時才會等於 <span class="font-mono font-semibold">A + B</span>。
        透過把兩支箭頭頭尾相接，從起點拉向終點的那支箭頭就是合向量 <span class="font-mono font-semibold">R⃗</span>！
      </div>

      <!-- Operation & Preset Controls -->
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-2">
          <UButton size="xs" :color="opMode === 'add' ? 'primary' : 'neutral'" :variant="opMode === 'add' ? 'solid' : 'outline'" @click="setOp('add')">
            加法 R⃗ = A⃗ + B⃗
          </UButton>
          <UButton size="xs" :color="opMode === 'sub' ? 'error' : 'neutral'" :variant="opMode === 'sub' ? 'solid' : 'outline'" @click="setOp('sub')">
            減法 R⃗ = A⃗ − B⃗ = A⃗ + (−B⃗)
          </UButton>
        </div>

        <div class="flex flex-wrap gap-2">
          <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('colinear')">同向共線</UButton>
          <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('perp')">垂直 90°</UButton>
          <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('general')">一般斜角</UButton>
          <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('cancel')">完全抵消</UButton>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <!-- SVG Canvas -->
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 400 300" class="h-auto w-full max-w-full select-none" role="img" aria-label="頭尾相接向量加減幾何圖">
            <defs>
              <marker id="ch01-gv-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
              </marker>
              <marker id="ch01-gv-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
              </marker>
              <marker id="ch01-gv-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
              </marker>
              <marker id="ch01-gv-bghost" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-muted)" />
              </marker>
            </defs>

            <!-- Grid Cross -->
            <line x1="16" :y1="svgCy" x2="384" :y2="svgCy" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <line :x1="svgCx" y1="16" :x2="svgCx" y2="284" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <text x="386" :y="svgCy - 6" text-anchor="end" font-size="11" fill="var(--phys-svg-muted)">東 (+x)</text>
            <text :x="svgCx + 6" y="24" font-size="11" fill="var(--phys-svg-muted)">北 (+y)</text>

            <!-- Ghost +B when subtracting -->
            <line
              v-if="opMode === 'sub'"
              :x1="sx(vecA.x)"
              :y1="sy(vecA.y)"
              :x2="sx(vecA.x + vecB.x)"
              :y2="sy(vecA.y + vecB.y)"
              stroke="var(--phys-svg-muted)"
              stroke-width="2"
              stroke-dasharray="4 4"
              marker-end="url(#ch01-gv-bghost)"
            />

            <!-- Vector A -->
            <line
              :x1="sx(0)"
              :y1="sy(0)"
              :x2="sx(vecA.x)"
              :y2="sy(vecA.y)"
              stroke="var(--phys-svg-indigo-text)"
              stroke-width="3"
              marker-end="url(#ch01-gv-a)"
            />

            <!-- Effective B (tail at head of A) -->
            <line
              :x1="sx(vecA.x)"
              :y1="sy(vecA.y)"
              :x2="sx(vecA.x + effectiveB.x)"
              :y2="sy(vecA.y + effectiveB.y)"
              stroke="var(--phys-svg-amber-text)"
              stroke-width="3"
              marker-end="url(#ch01-gv-b)"
            />

            <!-- Resultant R -->
            <line
              v-if="magR > 1"
              :x1="sx(0)"
              :y1="sy(0)"
              :x2="sx(vecR.x)"
              :y2="sy(vecR.y)"
              stroke="var(--phys-svg-emerald-text)"
              stroke-width="3.5"
              marker-end="url(#ch01-gv-r)"
            />

            <!-- Origin Dot -->
            <circle :cx="sx(0)" :cy="sy(0)" r="4.5" fill="var(--phys-svg-axis)" />

            <!-- Legend -->
            <g transform="translate(14, 14)">
              <text x="0" y="10" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">● A⃗ ({{ magA.toFixed(0) }} m)</text>
              <text x="0" y="26" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">
                ● {{ opMode === 'add' ? 'B⃗' : '−B⃗' }} ({{ magB.toFixed(0) }} m)
              </text>
              <text x="0" y="42" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">● R⃗ ({{ magR.toFixed(1) }} m)</text>
            </g>
          </svg>
        </div>

        <!-- Sliders & Results -->
        <div class="min-w-0 lg:col-span-5 space-y-4">
          <div class="space-y-2.5 rounded-xl border border-indigo-200/70 bg-indigo-50/40 p-3.5 dark:border-indigo-900/50 dark:bg-indigo-950/25">
            <div class="text-xs font-bold text-indigo-800 dark:text-indigo-300">向量 A⃗</div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs"><span>大小 A</span><span class="font-mono font-bold">{{ magA }} m</span></div>
              <input v-model.number="magA" type="range" min="40" max="300" step="5" class="phys-slider" @input="emit('complete')">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs"><span>方向角 θₐ</span><span class="font-mono font-bold">{{ angA }}°</span></div>
              <input v-model.number="angA" type="range" min="0" max="355" step="5" class="phys-slider" @input="emit('complete')">
            </div>
          </div>

          <div class="space-y-2.5 rounded-xl border border-amber-200/70 bg-amber-50/40 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/25">
            <div class="text-xs font-bold text-amber-800 dark:text-amber-300">向量 B⃗</div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs"><span>大小 B</span><span class="font-mono font-bold">{{ magB }} m</span></div>
              <input v-model.number="magB" type="range" min="40" max="300" step="5" class="phys-slider-amber" @input="emit('complete')">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs"><span>方向角 θᵦ</span><span class="font-mono font-bold">{{ angB }}°</span></div>
              <input v-model.number="angB" type="range" min="0" max="355" step="5" class="phys-slider-amber" @input="emit('complete')">
            </div>
          </div>

          <!-- Resultant KPI -->
          <div class="rounded-xl border border-emerald-300 bg-emerald-50/60 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/35 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                合向量 R⃗ = {{ opMode === 'add' ? 'A⃗ + B⃗' : 'A⃗ − B⃗' }}
              </span>
              <span class="font-mono text-sm font-extrabold text-emerald-900 dark:text-emerald-200">
                {{ magR.toFixed(1) }} m
              </span>
            </div>
            <div class="text-xs text-slate-700 dark:text-slate-300">
              方向：<span class="font-mono font-semibold">{{ magR < 0.5 ? '零向量（無方向）' : formatCompassDirection(angR) }}</span>
            </div>

            <!-- Triangle Inequality Bar -->
            <div class="pt-1 space-y-1">
              <div class="flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
                <span>|A−B| = {{ bounds.min }} m</span>
                <span>A+B = {{ bounds.max }} m</span>
              </div>
              <div class="relative h-2.5 w-full rounded-full bg-emerald-200/70 dark:bg-emerald-900/60">
                <div
                  class="absolute top-1/2 h-4 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-700 ring-2 ring-white dark:bg-emerald-300 dark:ring-slate-900"
                  :style="{ left: `${boundPercent}%` }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

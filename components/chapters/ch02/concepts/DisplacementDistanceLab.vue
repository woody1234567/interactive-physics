<script setup lang="ts">
import { computeTripDisplacementAndDistance, formatSigned } from '~/utils/ch02Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const x0 = ref(0)
const x1 = ref(1600)
const x2 = ref(800)

const trip = computed(() => computeTripDisplacementAndDistance([x0.value, x1.value, x2.value]))

// SVG coordinate mapping: -1200 m .. 2000 m -> 40 .. 380
const minM = -1200
const maxM = 2000
function sx(val: number): number {
  return 36 + ((val - minM) / (maxM - minM)) * 348
}

function applyPreset(p0: number, p1: number, p2: number) {
  x0.value = p0
  x1.value = p1
  x2.value = p2
  emit('complete')
}

function resetDefaults() {
  applyPreset(0, 1600, 800)
}

const ticks = [-1000, -500, 0, 500, 1000, 1500, 2000]
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
          一維數線：位移 Δx 與總路程比較
        </h2>
        <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          調整起點 x₀、折返點 x₁ 與終點 x₂，體會「只有初末位置」與「完整軌跡長度」的差異。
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

    <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
      <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
        背景故事 · 蜜蜂採蜜回來，算不算「移動」了？
      </div>
      一隻蜜蜂離巢飛了 2 km 採蜜後又飛回原來的蜂巢。計步器會記下滿滿的「路程」，但若只問牠最後相對於起點偏離了多遠，答案卻是 0！在直線運動中，我們規定向右為正（+x）、向左為負（−x），用 <strong>位移（Displacement）Δx = x − x₀</strong> 同時傳達最短距離與方向。
    </div>

    <div class="flex flex-wrap gap-2">
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0, 1600, 800)">折返跑半程 (0→1600→800)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(0, 1000, 0)">蜜蜂返巢 (位移 = 0)</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(500, 1000, -500)">反向越過原點</UButton>
      <UButton size="xs" color="neutral" variant="soft" @click="applyPreset(-400, 400, 1400)">單向直線不折返</UButton>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <!-- Interactive SVG -->
      <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <svg viewBox="0 0 420 220" class="h-auto w-full max-w-full select-none" role="img" aria-label="一維位移與路程示意圖">
          <defs>
            <marker id="ch02-c1-disp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
            </marker>
            <marker id="ch02-c1-seg1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
            </marker>
            <marker id="ch02-c1-seg2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
            </marker>
          </defs>

          <!-- Main Number Line -->
          <line x1="20" y1="138" x2="402" y2="138" stroke="var(--phys-svg-axis)" stroke-width="2" />
          <text x="404" y="142" font-size="11" font-weight="700" fill="var(--phys-svg-text)">+x</text>
          <text x="6" y="142" font-size="11" font-weight="700" fill="var(--phys-svg-muted)">−</text>

          <!-- Ticks -->
          <g v-for="t in ticks" :key="t">
            <line :x1="sx(t)" y1="132" :x2="sx(t)" y2="144" stroke="var(--phys-svg-axis)" stroke-width="1.2" />
            <text
              :x="sx(t)"
              y="159"
              text-anchor="middle"
              font-size="10"
              :font-weight="t === 0 ? 700 : 400"
              :fill="t === 0 ? 'var(--phys-svg-text)' : 'var(--phys-svg-muted)'"
            >
              {{ t }}
            </text>
          </g>
          <text x="210" y="176" text-anchor="middle" font-size="11" fill="var(--phys-svg-muted)">位置 x (m)</text>

          <!-- Segment 1: x0 -> x1 -->
          <line
            v-if="Math.abs(x1 - x0) > 10"
            :x1="sx(x0)"
            y1="96"
            :x2="sx(x1)"
            y2="96"
            stroke="var(--phys-svg-amber-text)"
            stroke-width="2.5"
            marker-end="url(#ch02-c1-seg1)"
          />
          <text :x="(sx(x0) + sx(x1)) / 2" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-amber-text)">
            ① {{ Math.abs(x1 - x0) }} m
          </text>

          <!-- Segment 2: x1 -> x2 -->
          <line
            v-if="Math.abs(x2 - x1) > 10"
            :x1="sx(x1)"
            y1="62"
            :x2="sx(x2)"
            y2="62"
            stroke="var(--phys-svg-emerald-text)"
            stroke-width="2.5"
            marker-end="url(#ch02-c1-seg2)"
          />
          <text :x="(sx(x1) + sx(x2)) / 2" y="53" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-emerald-text)">
            ② {{ Math.abs(x2 - x1) }} m
          </text>

          <!-- Vertical guide lines -->
          <line :x1="sx(x0)" y1="96" :x2="sx(x0)" y2="138" stroke="var(--phys-svg-grid)" stroke-dasharray="3 3" stroke-width="1.2" />
          <line :x1="sx(x1)" y1="62" :x2="sx(x1)" y2="138" stroke="var(--phys-svg-grid)" stroke-dasharray="3 3" stroke-width="1.2" />
          <line :x1="sx(x2)" y1="62" :x2="sx(x2)" y2="138" stroke="var(--phys-svg-grid)" stroke-dasharray="3 3" stroke-width="1.2" />

          <!-- Net Displacement Arrow -->
          <line
            v-if="Math.abs(trip.displacement) > 10"
            :x1="sx(x0)"
            y1="196"
            :x2="sx(x2)"
            y2="196"
            stroke="var(--phys-svg-indigo-text)"
            stroke-width="3.5"
            marker-end="url(#ch02-c1-disp)"
          />
          <circle v-else :cx="sx(x0)" cy="196" r="5" fill="var(--phys-svg-indigo-text)" />
          <text :x="(sx(x0) + sx(x2)) / 2" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">
            位移 Δx = {{ formatSigned(trip.displacement, 0) }} m
          </text>

          <!-- Dots on number line -->
          <circle :cx="sx(x0)" cy="138" r="6" fill="var(--phys-svg-amber-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <circle :cx="sx(x1)" cy="138" r="5" fill="var(--phys-svg-emerald-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
          <circle :cx="sx(x2)" cy="138" r="6" fill="var(--phys-svg-indigo-text)" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />

          <!-- Labels for points -->
          <text :x="sx(x0)" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">x₀</text>
          <text :x="sx(x2)" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-indigo-text)">x</text>
          <text x="210" y="24" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
            總路程 = |x₁ − x₀| + |x₂ − x₁| = {{ trip.distance }} m
          </text>
        </svg>
      </div>

      <!-- Controls + Readouts -->
      <div class="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-amber-700 dark:text-amber-300">起點位置 x₀</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ formatSigned(x0, 0) }} m</span>
            </div>
            <USlider v-model="x0" :min="-1000" :max="1800" :step="100" color="warning" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-emerald-700 dark:text-emerald-300">中途折返點 x₁</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ formatSigned(x1, 0) }} m</span>
            </div>
            <USlider v-model="x1" :min="-1000" :max="1800" :step="100" color="success" @update:model-value="emit('complete')" />
          </label>

          <label class="block space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-semibold text-indigo-700 dark:text-indigo-300">終點位置 x₂</span>
              <span class="font-mono text-slate-700 dark:text-slate-200">{{ formatSigned(x2, 0) }} m</span>
            </div>
            <USlider v-model="x2" :min="-1000" :max="1800" :step="100" color="primary" @update:model-value="emit('complete')" />
          </label>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/35">
            <div class="text-xs text-indigo-700 dark:text-indigo-300">位移 Δx（向量）</div>
            <div class="mt-1 font-mono text-lg font-bold text-indigo-900 dark:text-indigo-100">
              {{ formatSigned(trip.displacement, 0) }} m
            </div>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div class="text-xs text-amber-800 dark:text-amber-300">總路程（純量）</div>
            <div class="mt-1 font-mono text-lg font-bold text-amber-900 dark:text-amber-100">
              {{ trip.distance }} m
            </div>
          </div>
        </div>

        <UAlert
          :color="Math.abs(trip.displacement) === trip.distance ? 'success' : 'primary'"
          variant="subtle"
          :icon="Math.abs(trip.displacement) === trip.distance ? 'i-lucide-check-circle-2' : 'i-lucide-info'"
          :title="Math.abs(trip.displacement) === trip.distance ? '未折返：路程＝位移大小！' : '發生折返：路程大於位移大小'"
          :description="
            trip.displacement === 0
              ? '起點與終點重合，雖然有走動，位移仍為 0 m。'
              : `|Δx| = ${Math.abs(trip.displacement)} m，而總路程為 ${trip.distance} m。`
          "
        />
      </div>
    </div>
  </section>
</template>

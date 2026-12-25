<script setup lang="ts">
import {
  computeVectorSvgScale,
  formatCompassDirection,
  getQuadrantLabel,
  sumVectors,
  vectorAngleDeg,
  vectorFromPolar,
  vectorMagnitude
} from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

interface VecEntry {
  id: string
  label: string
  mag: number
  angleDeg: number
  enabled: boolean
  colorVar: string
}

const entries = ref<VecEntry[]>([
  { id: 'A', label: 'A⃗', mag: 145, angleDeg: 70, enabled: true, colorVar: 'var(--phys-svg-indigo-text)' },
  { id: 'B', label: 'B⃗', mag: 105, angleDeg: 325, enabled: true, colorVar: 'var(--phys-svg-amber-text)' },
  { id: 'C', label: 'C⃗', mag: 80, angleDeg: 180, enabled: false, colorVar: 'var(--phys-svg-rose-text)' }
])

const activeVectors = computed(() =>
  entries.value
    .filter((e) => e.enabled)
    .map((e) => ({
      ...e,
      vec: vectorFromPolar(e.mag, e.angleDeg)
    }))
)

const totalVec = computed(() => sumVectors(activeVectors.value.map((a) => a.vec)))
const totalMag = computed(() => vectorMagnitude(totalVec.value))
const totalAngle = computed(() => vectorAngleDeg(totalVec.value))
const rawAtanDeg = computed(() => {
  if (Math.abs(totalVec.value.x) < 1e-6) return totalVec.value.y >= 0 ? 90 : -90
  return (Math.atan(totalVec.value.y / totalVec.value.x) * 180) / Math.PI
})
const needsQuadrantFix = computed(() => totalVec.value.x < -1e-6)

// Build cumulative chain points for tail-to-head SVG
const chainSegments = computed(() => {
  let curX = 0
  let curY = 0
  return activeVectors.value.map((item) => {
    const start = { x: curX, y: curY }
    curX += item.vec.x
    curY += item.vec.y
    const end = { x: curX, y: curY }
    return { ...item, start, end }
  })
})

const svgCx = 190
const svgCy = 155
const scale = computed(() => {
  const pts = [{ x: 0, y: 0 }, ...chainSegments.value.map((s) => s.end)]
  return computeVectorSvgScale(pts, 125, 80)
})

function sx(x: number): number {
  return svgCx + x * scale.value
}
function sy(y: number): number {
  return svgCy - y * scale.value
}

function applyPreset(name: 'jogger' | 'golf' | 'equilibrium') {
  if (name === 'jogger') {
    entries.value = [
      { id: 'A', label: 'A⃗', mag: 145, angleDeg: 70, enabled: true, colorVar: 'var(--phys-svg-indigo-text)' },
      { id: 'B', label: 'B⃗', mag: 105, angleDeg: 325, enabled: true, colorVar: 'var(--phys-svg-amber-text)' },
      { id: 'C', label: 'C⃗', mag: 80, angleDeg: 180, enabled: false, colorVar: 'var(--phys-svg-rose-text)' }
    ]
  } else if (name === 'golf') {
    entries.value = [
      { id: 'A', label: 'A⃗', mag: 50, angleDeg: 0, enabled: true, colorVar: 'var(--phys-svg-indigo-text)' },
      { id: 'B', label: 'B⃗', mag: 21, angleDeg: 20, enabled: true, colorVar: 'var(--phys-svg-amber-text)' },
      { id: 'C', label: 'C⃗', mag: 5, angleDeg: 90, enabled: true, colorVar: 'var(--phys-svg-rose-text)' }
    ]
  } else {
    entries.value = [
      { id: 'A', label: 'A⃗', mag: 21, angleDeg: 120, enabled: true, colorVar: 'var(--phys-svg-indigo-text)' },
      { id: 'B', label: 'B⃗', mag: 15, angleDeg: 0, enabled: true, colorVar: 'var(--phys-svg-amber-text)' },
      { id: 'C', label: 'C⃗', mag: 19, angleDeg: 256, enabled: true, colorVar: 'var(--phys-svg-rose-text)' }
    ]
  }
  emit('complete')
}

function toggleThird() {
  entries.value[2]!.enabled = !entries.value[2]!.enabled
  emit('complete')
}

function resetDefaults() {
  applyPreset('jogger')
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            多向量分量合成器（Rₓ = ΣAₓ，Rᵧ = ΣAᵧ）
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            將每個向量拆解成正負純量分量後直接相加，並自動檢查第二／三象限的 +180° 修正。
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
          背景故事 · 當三四股力量同時拉扯物體
        </div>
        想像一名慢跑者先朝北偏東跑一段，再朝東偏南拐彎；或是三條繩子同時拉住一個節點。
        與其拿量角器在紙上慢慢畫，分量法把二維幾何拆成「只看東西方向的加減法」與「只看南北方向的加減法」，精準又輕鬆！
      </div>

      <!-- Presets -->
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('jogger')">慢跑兩段位移</UButton>
        <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('golf')">高爾夫三推桿</UButton>
        <UButton size="xs" color="neutral" variant="soft" @click="applyPreset('equilibrium')">三力近似平衡</UButton>
        <UButton
          size="xs"
          :color="entries[2]!.enabled ? 'error' : 'primary'"
          variant="outline"
          @click="toggleThird"
        >
          {{ entries[2]!.enabled ? '移除第 3 個向量 C⃗' : '加入第 3 個向量 C⃗' }}
        </UButton>
      </div>

      <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <!-- SVG Resultant Diagram -->
        <div class="min-w-0 lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 380 310" class="h-auto w-full max-w-full select-none" role="img" aria-label="多向量頭尾相接與分量合成圖">
            <defs>
              <marker id="ch01-ca-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-emerald-text)" />
              </marker>
              <marker id="ch01-ca-A" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
              </marker>
              <marker id="ch01-ca-B" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-amber-text)" />
              </marker>
              <marker id="ch01-ca-C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-rose-text)" />
              </marker>
            </defs>

            <!-- Grid Axes -->
            <line x1="18" :y1="svgCy" x2="362" :y2="svgCy" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <line :x1="svgCx" y1="18" :x2="svgCx" y2="292" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <text x="364" :y="svgCy - 6" text-anchor="end" font-size="11" fill="var(--phys-svg-muted)">東 (+x)</text>
            <text :x="svgCx + 6" y="26" font-size="11" fill="var(--phys-svg-muted)">北 (+y)</text>

            <!-- Resultant Rx, Ry Right Triangle Guides -->
            <line :x1="sx(0)" :y1="sy(0)" :x2="sx(totalVec.x)" :y2="sy(0)" stroke="var(--phys-svg-emerald-text)" stroke-width="1.8" stroke-dasharray="4 3" />
            <line :x1="sx(totalVec.x)" :y1="sy(0)" :x2="sx(totalVec.x)" :y2="sy(totalVec.y)" stroke="var(--phys-svg-emerald-text)" stroke-width="1.8" stroke-dasharray="4 3" />

            <!-- Vector Chain -->
            <g v-for="seg in chainSegments" :key="seg.id">
              <line
                :x1="sx(seg.start.x)"
                :y1="sy(seg.start.y)"
                :x2="sx(seg.end.x)"
                :y2="sy(seg.end.y)"
                :stroke="seg.colorVar"
                stroke-width="2.8"
                :marker-end="`url(#ch01-ca-${seg.id})`"
              />
              <text
                :x="(sx(seg.start.x) + sx(seg.end.x)) / 2"
                :y="(sy(seg.start.y) + sy(seg.end.y)) / 2 - 8"
                text-anchor="middle"
                font-size="11"
                font-weight="700"
                :fill="seg.colorVar"
              >
                {{ seg.label }}
              </text>
            </g>

            <!-- Resultant R -->
            <line
              v-if="totalMag > 1"
              :x1="sx(0)"
              :y1="sy(0)"
              :x2="sx(totalVec.x)"
              :y2="sy(totalVec.y)"
              stroke="var(--phys-svg-emerald-text)"
              stroke-width="3.5"
              marker-end="url(#ch01-ca-r)"
            />

            <circle :cx="sx(0)" :cy="sy(0)" r="4" fill="var(--phys-svg-axis)" />
          </svg>
        </div>

        <!-- Right: Vector Sliders -->
        <div class="min-w-0 lg:col-span-6 space-y-3">
          <div
            v-for="entry in entries.filter((e) => e.enabled)"
            :key="entry.id"
            class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
          >
            <div class="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
              <span>向量 {{ entry.label }}</span>
              <span class="font-mono">大小 {{ entry.mag }} · 角度 {{ entry.angleDeg }}°</span>
            </div>
            <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input v-model.number="entry.mag" type="range" min="0" max="200" step="1" class="phys-slider" :aria-label="`${entry.label} 大小`" @input="emit('complete')">
              <input v-model.number="entry.angleDeg" type="range" min="0" max="355" step="1" class="phys-slider-amber" :aria-label="`${entry.label} 角度`" @input="emit('complete')">
            </div>
          </div>

          <!-- Responsive Component Breakdown Table -->
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th class="py-1.5 pr-2">向量</th>
                  <th class="py-1.5 pr-2 text-right">x 分量</th>
                  <th class="py-1.5 text-right">y 分量</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                <tr v-for="item in activeVectors" :key="item.id">
                  <td class="py-1.5 pr-2 font-sans font-bold text-slate-800 dark:text-slate-200">{{ item.label }}</td>
                  <td class="py-1.5 pr-2 text-right">{{ item.vec.x >= 0 ? '+' : '' }}{{ item.vec.x.toFixed(1) }}</td>
                  <td class="py-1.5 text-right">{{ item.vec.y >= 0 ? '+' : '' }}{{ item.vec.y.toFixed(1) }}</td>
                </tr>
                <tr class="bg-emerald-50/70 dark:bg-emerald-950/35 font-bold text-emerald-800 dark:text-emerald-300">
                  <td class="py-2 pr-2 font-sans">合向量 R⃗</td>
                  <td class="py-2 pr-2 text-right">{{ totalVec.x >= 0 ? '+' : '' }}{{ totalVec.x.toFixed(1) }}</td>
                  <td class="py-2 text-right">{{ totalVec.y >= 0 ? '+' : '' }}{{ totalVec.y.toFixed(1) }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Summary KPI -->
          <div class="rounded-xl border border-emerald-300 bg-emerald-50/60 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/35 space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-emerald-800 dark:text-emerald-300">{{ getQuadrantLabel(totalVec) }}</span>
              <span class="font-mono text-base font-extrabold text-emerald-900 dark:text-emerald-200">
                R = {{ totalMag.toFixed(1) }}
              </span>
            </div>
            <div class="text-xs text-slate-700 dark:text-slate-300">
              正確方向角：<span class="font-mono font-bold">{{ totalAngle.toFixed(1) }}°</span>（{{ formatCompassDirection(totalAngle) }}）
            </div>
            <div class="text-[11px] font-mono text-slate-600 dark:text-slate-400">
              計算機 tan⁻¹(Rᵧ/Rₓ) = {{ rawAtanDeg.toFixed(1) }}°
              <span v-if="needsQuadrantFix" class="font-bold text-rose-700 dark:text-rose-300"> → 因 Rₓ &lt; 0，需 +180° 修正！</span>
              <span v-else class="text-emerald-700 dark:text-emerald-300"> → Rₓ ≥ 0，位於右側象限</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

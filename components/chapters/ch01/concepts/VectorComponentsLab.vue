<script setup lang="ts">
import {
  getQuadrantLabel,
  rotateVectorToAxes,
  vectorFromPolar,
  vectorMagnitude
} from '~/utils/ch01Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const mag = ref(175)
const angleDeg = ref(50)
const axisRotDeg = ref(0)

const vec = computed(() => vectorFromPolar(mag.value, angleDeg.value))
const rotVec = computed(() => rotateVectorToAxes(vec.value, axisRotDeg.value))

const originalLenCheck = computed(() => vectorMagnitude(vec.value))
const rotatedLenCheck = computed(() => vectorMagnitude(rotVec.value))

const cx = 190
const cy = 140
const scale = computed(() => 105 / Math.max(175, mag.value))

function sx(x: number): number {
  return cx + x * scale.value
}
function sy(y: number): number {
  return cy - y * scale.value
}

// Rotated unit axis endpoints (length 125 px in SVG)
const rotAxis = computed(() => {
  const rad = (axisRotDeg.value * Math.PI) / 180
  const ux = Math.cos(rad)
  const uy = Math.sin(rad)
  const vx = -Math.sin(rad)
  const vy = Math.cos(rad)
  return {
    xp1x: cx - ux * 125,
    xp1y: cy + uy * 125,
    xp2x: cx + ux * 125,
    xp2y: cy - uy * 125,
    yp1x: cx - vx * 110,
    yp1y: cy + vy * 110,
    yp2x: cx + vx * 110,
    yp2y: cy - vy * 110,
    // Projection foot onto rotated x' axis
    footXx: cx + rotVec.value.x * ux * scale.value,
    footXy: cy - rotVec.value.x * uy * scale.value
  }
})

function preset(m: number, a: number, r: number) {
  mag.value = m
  angleDeg.value = a
  axisRotDeg.value = r
  emit('complete')
}

function resetDefaults() {
  preset(175, 50, 0)
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            向量正交分解、單位向量與座標軸旋轉
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            旋轉參考座標系 (x′, y′)，觀察分量數值隨軸向改變，但向量本體與總長度完全不變！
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
      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 換個角度看問題，計算立刻變簡單
        </div>
        任何斜向向量都能拆解成兩條彼此垂直的「直角投影」，就像飛機斜向爬升時，地面影子的移動速度是它的水平分量。
        在斜面運動中，物理學家更喜歡把座標軸「轉到與斜面平行」：向量本身完全沒動，但分量數值立刻變得簡潔好算！
      </div>

      <!-- Quick Presets -->
      <div class="flex flex-wrap gap-2">
        <UButton size="xs" color="neutral" variant="soft" @click="preset(175, 50, 0)">第一象限分解 (175 m, 50°)</UButton>
        <UButton size="xs" color="neutral" variant="soft" @click="preset(180, 34, 0)">飛機爬升 (180, 34°)</UButton>
        <UButton size="xs" color="neutral" variant="soft" @click="preset(450, 270, 35)">−y 向量 + 軸旋轉 35°</UButton>
        <UButton size="xs" color="neutral" variant="soft" @click="preset(120, 145, 0)">第二象限負分量</UButton>
      </div>

      <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <!-- SVG Coordinate Plane -->
        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 380 280" class="h-auto w-full max-w-full select-none" role="img" aria-label="向量分量分解與旋轉座標軸圖">
            <defs>
              <marker id="ch01-vc-main" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--phys-svg-indigo-text)" />
              </marker>
            </defs>

            <!-- Original (x, y) Axes -->
            <line x1="25" :y1="cy" x2="355" :y2="cy" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <line :x1="cx" y1="20" :x2="cx" y2="260" stroke="var(--phys-svg-grid)" stroke-width="1.5" />
            <text x="357" :y="cy + 4" font-size="11" fill="var(--phys-svg-muted)">+x</text>
            <text :x="cx + 6" y="24" font-size="11" fill="var(--phys-svg-muted)">+y</text>

            <!-- Rotated (x', y') Axes when rotated != 0 -->
            <g v-if="axisRotDeg !== 0">
              <line
                :x1="rotAxis.xp1x"
                :y1="rotAxis.xp1y"
                :x2="rotAxis.xp2x"
                :y2="rotAxis.xp2y"
                stroke="var(--phys-svg-amber-text)"
                stroke-width="1.8"
                stroke-dasharray="5 3"
              />
              <line
                :x1="rotAxis.yp1x"
                :y1="rotAxis.yp1y"
                :x2="rotAxis.yp2x"
                :y2="rotAxis.yp2y"
                stroke="var(--phys-svg-amber-text)"
                stroke-width="1.8"
                stroke-dasharray="5 3"
              />
              <text :x="rotAxis.xp2x + 4" :y="rotAxis.xp2y + 4" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">+x′</text>
              <text :x="rotAxis.yp2x + 4" :y="rotAxis.yp2y + 4" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">+y′</text>
              <!-- Projection guide to rotated x' -->
              <line
                :x1="sx(vec.x)"
                :y1="sy(vec.y)"
                :x2="rotAxis.footXx"
                :y2="rotAxis.footXy"
                stroke="var(--phys-svg-amber-text)"
                stroke-width="1.5"
                stroke-dasharray="3 3"
              />
            </g>

            <!-- Original Component Projections -->
            <line :x1="cx" :y1="cy" :x2="sx(vec.x)" :y2="cy" stroke="var(--phys-svg-emerald-text)" stroke-width="3" />
            <line :x1="sx(vec.x)" :y1="cy" :x2="sx(vec.x)" :y2="sy(vec.y)" stroke="var(--phys-svg-rose-text)" stroke-width="3" stroke-dasharray="4 3" />

            <!-- Main Vector Arrow -->
            <line
              :x1="cx"
              :y1="cy"
              :x2="sx(vec.x)"
              :y2="sy(vec.y)"
              stroke="var(--phys-svg-indigo-text)"
              stroke-width="3.5"
              marker-end="url(#ch01-vc-main)"
            />
            <circle :cx="cx" :cy="cy" r="4" fill="var(--phys-svg-axis)" />

            <!-- Labels -->
            <text
              :x="(cx + sx(vec.x)) / 2"
              :y="vec.y >= 0 ? cy + 16 : cy - 8"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--phys-svg-emerald-text)"
            >
              Aₓ = {{ vec.x.toFixed(1) }}
            </text>
            <text
              :x="vec.x >= 0 ? sx(vec.x) + 8 : sx(vec.x) - 8"
              :y="(cy + sy(vec.y)) / 2 + 4"
              :text-anchor="vec.x >= 0 ? 'start' : 'end'"
              font-size="11"
              font-weight="700"
              fill="var(--phys-svg-rose-text)"
            >
              Aᵧ = {{ vec.y.toFixed(1) }}
            </text>
          </svg>
        </div>

        <!-- Controls & Comparison Readout -->
        <div class="min-w-0 lg:col-span-5 space-y-4">
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>向量大小 A</span>
                <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">{{ mag }}</span>
              </div>
              <input v-model.number="mag" type="range" min="40" max="450" step="5" class="phys-slider" @input="emit('complete')">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>向量角度 θ（自 +x 逆時針）</span>
                <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">{{ angleDeg }}°</span>
              </div>
              <input v-model.number="angleDeg" type="range" min="0" max="355" step="5" class="phys-slider" @input="emit('complete')">
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-xs font-medium">
                <span>旋轉座標軸角度 φ（逆時針）</span>
                <span class="font-mono font-bold text-amber-700 dark:text-amber-300">{{ axisRotDeg }}°</span>
              </div>
              <input v-model.number="axisRotDeg" type="range" min="0" max="90" step="5" class="phys-slider-amber" @input="emit('complete')">
            </div>
          </div>

          <!-- Unit Vector Expression -->
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/35 space-y-1">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-semibold text-indigo-800 dark:text-indigo-300">單位向量表示</span>
              <UBadge color="neutral" variant="subtle" size="xs">{{ getQuadrantLabel(vec) }}</UBadge>
            </div>
            <div class="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              A⃗ = ({{ vec.x >= 0 ? '+' : '' }}{{ vec.x.toFixed(1) }}) x̂ + ({{ vec.y >= 0 ? '+' : '' }}{{ vec.y.toFixed(1) }}) ŷ
            </div>
          </div>

          <!-- Comparison Table -->
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th class="py-1.5 pr-2">座標系</th>
                  <th class="py-1.5 pr-2">x 分量</th>
                  <th class="py-1.5 pr-2">y 分量</th>
                  <th class="py-1.5">還原長度</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                <tr>
                  <td class="py-2 pr-2 font-sans font-semibold text-slate-800 dark:text-slate-200">原軸 (x, y)</td>
                  <td class="py-2 pr-2 text-emerald-700 dark:text-emerald-300">{{ vec.x.toFixed(1) }}</td>
                  <td class="py-2 pr-2 text-rose-700 dark:text-rose-300">{{ vec.y.toFixed(1) }}</td>
                  <td class="py-2 font-bold">{{ originalLenCheck.toFixed(1) }}</td>
                </tr>
                <tr>
                  <td class="py-2 pr-2 font-sans font-semibold text-amber-800 dark:text-amber-300">旋轉 {{ axisRotDeg }}°</td>
                  <td class="py-2 pr-2 text-amber-700 dark:text-amber-300">{{ rotVec.x.toFixed(1) }}</td>
                  <td class="py-2 pr-2 text-amber-700 dark:text-amber-300">{{ rotVec.y.toFixed(1) }}</td>
                  <td class="py-2 font-bold">{{ rotatedLenCheck.toFixed(1) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

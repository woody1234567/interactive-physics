<script setup lang="ts">
import { computeCoulombForceMag, computeCoulombForceVec } from '~/utils/ch18Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const q1uC = ref(4.0)
const q2uC = ref(-6.0)
const q3uC = ref(3.0)
const r12 = ref(0.4)
const showThird = ref(true)

const target = computed(() => ({ x: r12.value, y: 0, qC: q2uC.value * 1e-6 }))
const fFrom1 = computed(() => computeCoulombForceVec(target.value, { x: 0, y: 0, qC: q1uC.value * 1e-6 }))
const fFrom3 = computed(() =>
  showThird.value
    ? computeCoulombForceVec(target.value, { x: r12.value, y: 0.35, qC: q3uC.value * 1e-6 })
    : { fx: 0, fy: 0, mag: 0 }
)
const fNet = computed(() => {
  const fx = fFrom1.value.fx + fFrom3.value.fx
  const fy = fFrom1.value.fy + fFrom3.value.fy
  return { fx, fy, mag: Math.hypot(fx, fy) }
})
const f12Simple = computed(() => computeCoulombForceMag(q1uC.value * 1e-6, q2uC.value * 1e-6, r12.value))

// SVG coords: (0,0) at (110, 140), scale 280 px per m
const scale = 280
const p1 = { x: 110, y: 140 }
const p2 = computed(() => ({ x: 110 + r12.value * scale, y: 140 }))
const p3 = computed(() => ({ x: 110 + r12.value * scale, y: 140 - 0.35 * scale }))

function arrowEnd(fx: number, fy: number) {
  const m = Math.hypot(fx, fy)
  if (m < 1e-6) return p2.value
  const len = Math.min(72, 16 + m * 14)
  return { x: p2.value.x + (fx / m) * len, y: p2.value.y - (fy / m) * len }
}

const f1End = computed(() => arrowEnd(fFrom1.value.fx, fFrom1.value.fy))
const f3End = computed(() => arrowEnd(fFrom3.value.fx, fFrom3.value.fy))
const netEnd = computed(() => arrowEnd(fNet.value.fx, fNet.value.fy))

function resetDefaults() {
  q1uC.value = 4.0
  q2uC.value = -6.0
  q3uC.value = 3.0
  r12.value = 0.4
  showThird.value = true
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            庫侖定律與靜電力向量疊加室
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整電荷量與距離 r₁₂，即時觀察作用於 q₂ 的個別分力與二維淨合力向量。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto shrink-0">
          <UButton size="xs" :color="showThird ? 'primary' : 'neutral'" variant="soft" @click="showThird = !showThird; emit('complete')">
            {{ showThird ? '隱藏 q₃' : '加入 q₃（二維疊加）' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設預設值
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/35 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">
          背景故事 · 距離平方反比與向量合成
        </div>
        庫侖發現兩點電荷間的靜電力大小為 <strong>F = k|q₁||q₂|/r²</strong>，形式與萬有引力驚人地相似，卻同時存在「吸引」與「排斥」兩種方向。遇到三顆以上的電荷時，先個別算出每個分力的方向與大小，再用向量相加找出淨合力！
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <div class="lg:col-span-7 min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3 sm:p-4">
          <svg viewBox="0 0 430 220" class="w-full h-auto max-w-full select-none" aria-label="庫侖力向量疊加示意圖">
            <defs>
              <marker id="ch18-f1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-sky-500" />
              </marker>
              <marker id="ch18-f3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-amber-500" />
              </marker>
              <marker id="ch18-fnet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" class="fill-rose-500" />
              </marker>
            </defs>
            <line :x1="p1.x" :y1="p1.y" :x2="p2.x" :y2="p2.y" stroke="var(--phys-svg-grid)" stroke-dasharray="4,4" stroke-width="1.5" />
            <line v-if="showThird" :x1="p3.x" :y1="p3.y" :x2="p2.x" :y2="p2.y" stroke="var(--phys-svg-grid)" stroke-dasharray="4,4" stroke-width="1.5" />

            <!-- Force arrows on q2 -->
            <line :x1="p2.x" :y1="p2.y" :x2="f1End.x" :y2="f1End.y" stroke-width="2.2" class="stroke-sky-500" marker-end="url(#ch18-f1)" />
            <line v-if="showThird && fFrom3.mag > 1e-6" :x1="p2.x" :y1="p2.y" :x2="f3End.x" :y2="f3End.y" stroke-width="2.2" class="stroke-amber-500" marker-end="url(#ch18-f3)" />
            <line v-if="fNet.mag > 1e-6" :x1="p2.x" :y1="p2.y" :x2="netEnd.x" :y2="netEnd.y" stroke-width="3.2" class="stroke-rose-500" marker-end="url(#ch18-fnet)" />

            <!-- Charges -->
            <circle :cx="p1.x" :cy="p1.y" r="14" :class="q1uC >= 0 ? 'fill-rose-500' : 'fill-indigo-600'" class="stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text :x="p1.x" :y="p1.y + 4" text-anchor="middle" class="text-[10px] font-bold fill-white">q₁</text>
            <text :x="p1.x" :y="p1.y + 29" text-anchor="middle" class="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">{{ q1uC >= 0 ? '+' : '' }}{{ q1uC }} μC</text>

            <circle :cx="p2.x" :cy="p2.y" r="14" :class="q2uC >= 0 ? 'fill-rose-500' : 'fill-indigo-600'" class="stroke-white dark:stroke-slate-900" stroke-width="2" />
            <text :x="p2.x" :y="p2.y + 4" text-anchor="middle" class="text-[10px] font-bold fill-white">q₂</text>
            <text :x="p2.x" :y="p2.y + 29" text-anchor="middle" class="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">{{ q2uC >= 0 ? '+' : '' }}{{ q2uC }} μC</text>

            <g v-if="showThird">
              <circle :cx="p3.x" :cy="p3.y" r="13" :class="q3uC >= 0 ? 'fill-rose-500' : 'fill-indigo-600'" class="stroke-white dark:stroke-slate-900" stroke-width="2" />
              <text :x="p3.x" :y="p3.y + 4" text-anchor="middle" class="text-[10px] font-bold fill-white">q₃</text>
              <text :x="p3.x + 20" :y="p3.y + 4" class="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">{{ q3uC >= 0 ? '+' : '' }}{{ q3uC }} μC</text>
            </g>

            <text x="215" y="206" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">
              藍箭頭：F₁₂　橘箭頭：F₃₂　紅粗箭頭：q₂ 所受淨合力 F_net
            </text>
          </svg>
        </div>

        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/70 dark:bg-sky-950/35 p-2.5">
              <div class="text-[11px] text-sky-700 dark:text-sky-300">|F₁₂|</div>
              <div class="text-lg font-extrabold text-sky-800 dark:text-sky-200">{{ f12Simple.toFixed(2) }} N</div>
            </div>
            <div class="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/35 p-2.5">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">淨合力 |F_net|</div>
              <div class="text-lg font-extrabold text-rose-700 dark:text-rose-300">{{ fNet.mag.toFixed(2) }} N</div>
            </div>
          </div>

          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>q₁ 電量</span><span class="font-bold">{{ q1uC }} μC</span></div>
              <USlider v-model="q1uC" :min="-8" :max="8" :step="1" color="primary" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>q₂ 電量（受力目標）</span><span class="font-bold">{{ q2uC }} μC</span></div>
              <USlider v-model="q2uC" :min="-8" :max="8" :step="1" color="error" @update:model-value="emit('complete')" />
            </div>
            <div v-if="showThird">
              <div class="flex justify-between text-xs font-medium mb-1"><span>q₃ 電量</span><span class="font-bold">{{ q3uC }} μC</span></div>
              <USlider v-model="q3uC" :min="-8" :max="8" :step="1" color="warning" @update:model-value="emit('complete')" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-medium mb-1"><span>間距 r₁₂</span><span class="font-bold">{{ r12.toFixed(2) }} m</span></div>
              <USlider v-model="r12" :min="0.2" :max="0.7" :step="0.02" color="success" @update:model-value="emit('complete')" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

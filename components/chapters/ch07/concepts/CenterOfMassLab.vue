<script setup lang="ts">
import { computeCenterOfMass1D, computeCenterOfMassVelocity } from '~/utils/ch07Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const tab = ref<'position' | 'velocity'>('position')
const m1 = ref(5)
const x1 = ref(2)
const m2 = ref(12)
const x2 = ref(6)

const tProg = ref(0.2)
const xcm = computed(() =>
  computeCenterOfMass1D([
    { m: m1.value, x: x1.value },
    { m: m2.value, x: x2.value }
  ])
)
const vcm = computed(() => computeCenterOfMassVelocity(0.25, 5.0, 0.8, 0))

function xToSvg(x: number): number {
  return 40 + (x / 8) * 360
}

// Collision demo for CM velocity invariance
const cmDemo = computed(() => {
  const t = tProg.value
  const tCol = 0.45
  const r = 10
  if (t <= tCol) {
    const dt = tCol - t
    const p1 = 200 - r - dt * 5.0 * 32
    const p2 = 200 + r
    return { p1, p2, cm: (0.25 * p1 + 0.8 * p2) / 1.05 }
  }
  const dt = t - tCol
  const p1 = 200 - r + dt * -2.619 * 32
  const p2 = 200 + r + dt * 2.381 * 32
  return { p1, p2, cm: (0.25 * p1 + 0.8 * p2) / 1.05 }
})

function mark() {
  emit('complete')
}

function resetDefaults() {
  tab.value = 'position'
  m1.value = 5
  x1.value = 2
  m2.value = 12
  x2.value = 6
  tProg.value = 0.2
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            質心實驗室：平衡點與永不轉彎的隱形點
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            調整質量分布觀察質心 x_cm 的位置偏移，並拖動碰撞時間軸驗證 v_cm 恆定不變。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-emerald-400 bg-emerald-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-emerald-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          背景故事 · 球棒的平衡點與恆定前進的質心
        </div>
        想用一根手指平托球棒，手指必須靠向較粗重的那一端，那就是<strong>質心（cm）</strong>。更神奇的是，當兩顆球在光滑桌面上迎面彈開時，它們各自急劇反轉變速，但它們共同的質心卻像完全沒發生過碰撞一樣，始終維持等速直線前進！
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" :color="tab === 'position' ? 'primary' : 'neutral'" :variant="tab === 'position' ? 'solid' : 'outline'" @click="tab = 'position'; mark()">
          一維質心位置
        </UButton>
        <UButton size="xs" :color="tab === 'velocity' ? 'primary' : 'neutral'" :variant="tab === 'velocity' ? 'solid' : 'outline'" @click="tab = 'velocity'; mark()">
          碰撞中質心速度不變
        </UButton>
      </div>

      <div v-if="tab === 'position'" class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>m₁ 質量 / 位置</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ m1 }} kg @ {{ x1.toFixed(1) }} m</span>
            </div>
            <input v-model.number="m1" type="range" min="1" max="20" step="1" class="phys-slider" @input="mark">
            <input v-model.number="x1" type="range" min="0" max="8" step="0.5" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>m₂ 質量 / 位置</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ m2 }} kg @ {{ x2.toFixed(1) }} m</span>
            </div>
            <input v-model.number="m2" type="range" min="1" max="20" step="1" class="phys-slider-amber" @input="mark">
            <input v-model.number="x2" type="range" min="0" max="8" step="0.5" class="phys-slider-amber" @input="mark">
          </div>
          <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3 dark:bg-emerald-950/30 dark:border-emerald-900">
            <div class="text-[11px] text-emerald-700 dark:text-emerald-300">質心位置 x_cm</div>
            <div class="font-mono text-xl font-extrabold text-emerald-900 dark:text-emerald-100">{{ xcm.toFixed(2) }} m</div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40 flex items-center">
          <svg viewBox="0 0 440 165" class="w-full h-auto max-w-full select-none">
            <line x1="40" y1="95" x2="400" y2="95" stroke="var(--phys-svg-axis)" stroke-width="4" />
            <g v-for="t in [0, 2, 4, 6, 8]" :key="t">
              <line :x1="xToSvg(t)" y1="95" :x2="xToSvg(t)" y2="103" stroke="var(--phys-svg-axis)" stroke-width="1.5" />
              <text :x="xToSvg(t)" y="118" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">{{ t }}m</text>
            </g>
            <!-- Fulcrum at CM -->
            <polygon :points="`${xToSvg(xcm)},95 ${xToSvg(xcm)-12},120 ${xToSvg(xcm)+12},120`" fill="#059669" />
            <text :x="xToSvg(xcm)" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">
              cm = {{ xcm.toFixed(2) }} m
            </text>
            <!-- Masses -->
            <circle :cx="xToSvg(x1)" :cy="80 - m1 * 0.8" :r="10 + m1 * 0.8" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />
            <circle :cx="xToSvg(x2)" :cy="80 - m2 * 0.8" :r="10 + m2 * 0.8" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2" />
          </svg>
        </div>
      </div>

      <div v-else class="space-y-4">
        <div class="space-y-1">
          <div class="flex justify-between text-xs font-semibold">
            <span>碰撞時間軸（t = 0.45 瞬間發生彈性正撞）</span>
            <span class="font-mono text-emerald-700 dark:text-emerald-300">v_cm 恆為 +{{ vcm.toFixed(2) }} m/s</span>
          </div>
          <input v-model.number="tProg" type="range" min="0" max="1" step="0.01" class="phys-slider-emerald" @input="mark">
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 440 140" class="w-full h-auto max-w-full select-none">
            <line x1="20" y1="88" x2="420" y2="88" stroke="var(--phys-svg-axis)" stroke-width="2" />
            <circle :cx="cmDemo.p1" cy="72" r="12" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2" />
            <circle :cx="cmDemo.p2" cy="72" r="16" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2" />
            <!-- CM marker -->
            <line :x1="cmDemo.cm" y1="30" :x2="cmDemo.cm" y2="108" stroke="#059669" stroke-width="2" stroke-dasharray="4 3" />
            <circle :cx="cmDemo.cm" cy="72" r="6" fill="#059669" stroke="var(--phys-svg-point-stroke)" stroke-width="2" />
            <text :x="cmDemo.cm" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-emerald-text)">cm</text>
            <text x="220" y="128" text-anchor="middle" font-size="11" fill="var(--phys-svg-text)">
              {{ tProg < 0.45 ? '撞前：m₁ 逼近 m₂，質心等速向右' : '撞後：m₁ 反彈向左，質心依然等速向右！' }}
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>

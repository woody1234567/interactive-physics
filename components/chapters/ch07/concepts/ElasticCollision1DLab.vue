<script setup lang="ts">
import { computeElasticCollision1D } from '~/utils/ch07Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const m1 = ref(0.25)
const m2 = ref(0.8)
const v01 = ref(5.0)
const tSim = ref(0)
const isPlaying = ref(false)
let rafId: number | null = null
let lastTs = 0

const result = computed(() => computeElasticCollision1D(m1.value, v01.value, m2.value, 0))

// Ball positions in [0..1] sim time: collision happens at t = 0.45
const ballX = computed(() => {
  const collideX = 215
  const r1 = 14 + Math.min(18, m1.value * 8)
  const r2 = 14 + Math.min(18, m2.value * 8)
  const tCol = 0.45
  if (tSim.value <= tCol) {
    const dt = tCol - tSim.value
    return {
      x1: collideX - r1 - dt * v01.value * 36,
      x2: collideX + r2,
      r1,
      r2
    }
  }
  const dt = tSim.value - tCol
  return {
    x1: Math.max(24, Math.min(416, collideX - r1 + dt * result.value.vf1 * 36)),
    x2: Math.max(24, Math.min(416, collideX + r2 + dt * result.value.vf2 * 36)),
    r1,
    r2
  }
})

function mark() {
  emit('complete')
}

function preset(a: number, b: number, v = 5) {
  m1.value = a
  m2.value = b
  v01.value = v
  tSim.value = 0
  mark()
}

function tick(ts: number) {
  if (!isPlaying.value) return
  if (!lastTs) lastTs = ts
  tSim.value += (ts - lastTs) / 1600
  lastTs = ts
  if (tSim.value >= 1) {
    tSim.value = 1
    isPlaying.value = false
    rafId = null
    return
  }
  rafId = requestAnimationFrame(tick)
}

function togglePlay() {
  if (isPlaying.value) {
    isPlaying.value = false
    if (rafId !== null) cancelAnimationFrame(rafId)
    rafId = null
  } else {
    if (tSim.value >= 0.99) tSim.value = 0
    isPlaying.value = true
    lastTs = 0
    rafId = requestAnimationFrame(tick)
    mark()
  }
}

function resetDefaults() {
  isPlaying.value = false
  if (rafId !== null) cancelAnimationFrame(rafId)
  rafId = null
  m1.value = 0.25
  m2.value = 0.8
  v01.value = 5.0
  tSim.value = 0
}

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
})
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            一維彈性正向碰撞：撞球定桿與質量極限
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            探索 m₁ = m₂、m₁ ≪ m₂ 與 m₁ ≫ m₂ 三種經典情況，同步驗證動量與動能雙守恆。
          </p>
        </div>
        <div class="flex flex-wrap gap-2 self-start sm:self-auto">
          <UButton :icon="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" color="primary" size="xs" @click="togglePlay">
            {{ isPlaying ? '暫停' : '播放碰撞' }}
          </UButton>
          <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" @click="resetDefaults">
            重設
          </UButton>
        </div>
      </div>

      <div class="rounded-xl border-l-4 border-amber-400 bg-amber-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          背景故事 · 撞球定桿 vs. 保齡球撞乒乓球
        </div>
        當母球正向彈性撞擊質量相同的靜止子球時，母球會神奇地瞬間「定住」、把全部速度交出去！但如果換成小鋼珠撞大鐵球（反彈飛回），或是重保齡球撞乒乓球（乒乓球以將近 2 倍初速噴飛！），結果截然不同。
      </div>

      <div class="flex flex-wrap gap-2">
        <UButton size="xs" variant="soft" color="neutral" @click="preset(0.25, 0.8)">預設（0.25 vs 0.80 kg）</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(1.0, 1.0)">等質量定桿 (m₁ = m₂)</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(0.05, 5.0)">輕撞重 (m₁ ≪ m₂)</UButton>
        <UButton size="xs" variant="soft" color="neutral" @click="preset(5.0, 0.05)">重撞輕 (m₁ ≫ m₂)</UButton>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>入射球 m₁</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ m1.toFixed(2) }} kg</span>
            </div>
            <input v-model.number="m1" type="range" min="0.05" max="5" step="0.05" class="phys-slider" @input="tSim = 0; mark()">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>靜止球 m₂</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ m2.toFixed(2) }} kg</span>
            </div>
            <input v-model.number="m2" type="range" min="0.05" max="5" step="0.05" class="phys-slider-amber" @input="tSim = 0; mark()">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>初速 v₀₁</span>
              <span class="font-mono">{{ v01.toFixed(1) }} m/s</span>
            </div>
            <input v-model.number="v01" type="range" min="1" max="8" step="0.5" class="phys-slider-emerald" @input="tSim = 0; mark()">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">撞後 v_f1</div>
              <div class="font-mono text-base font-bold">{{ result.vf1.toFixed(2) }} m/s</div>
            </div>
            <div class="rounded-xl bg-amber-50/60 border border-amber-200 p-3 dark:bg-amber-950/30 dark:border-amber-900">
              <div class="text-[11px] text-amber-700 dark:text-amber-300">撞後 v_f2</div>
              <div class="font-mono text-base font-bold">{{ result.vf2.toFixed(2) }} m/s</div>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-7 space-y-3">
          <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <svg viewBox="0 0 440 160" class="w-full h-auto max-w-full select-none">
              <line x1="16" y1="120" x2="424" y2="120" stroke="var(--phys-svg-axis)" stroke-width="2" />
              <circle :cx="ballX.x1" :cy="120 - ballX.r1" :r="ballX.r1" fill="var(--phys-svg-area-indigo)" stroke="#4f46e5" stroke-width="2.5" />
              <text :x="ballX.x1" :y="124 - ballX.r1" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-indigo-text)">m₁</text>
              <circle :cx="ballX.x2" :cy="120 - ballX.r2" :r="ballX.r2" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2.5" />
              <text :x="ballX.x2" :y="124 - ballX.r2" text-anchor="middle" font-size="10" font-weight="700" fill="var(--phys-svg-amber-text)">m₂</text>
              <text x="220" y="148" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
                {{ tSim < 0.45 ? '碰撞前（點擊播放觀看撞擊瞬間）' : '碰撞後' }}
              </text>
            </svg>
          </div>
          <div class="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 dark:bg-slate-800/70">
                <tr>
                  <th class="px-3 py-2 font-semibold">守恆量</th>
                  <th class="px-3 py-2 font-semibold">碰撞前</th>
                  <th class="px-3 py-2 font-semibold">碰撞後</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800 font-mono">
                <tr>
                  <td class="px-3 py-2 font-sans font-medium">總動量 P</td>
                  <td class="px-3 py-2">{{ result.pInitial.toFixed(3) }} kg·m/s</td>
                  <td class="px-3 py-2 text-emerald-700 dark:text-emerald-300 font-semibold">{{ result.pFinal.toFixed(3) }} kg·m/s</td>
                </tr>
                <tr>
                  <td class="px-3 py-2 font-sans font-medium">總動能 K</td>
                  <td class="px-3 py-2">{{ result.kInitial.toFixed(3) }} J</td>
                  <td class="px-3 py-2 text-emerald-700 dark:text-emerald-300 font-semibold">{{ result.kFinal.toFixed(3) }} J</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

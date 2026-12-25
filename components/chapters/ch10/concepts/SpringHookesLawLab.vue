<script setup lang="ts">
import { computeCutSpringConstant, computeHookesLaw, computeVerticalEquilibriumStretch } from '~/utils/ch10Phys'

const emit = defineEmits<{ (e: 'complete'): void }>()

const kBase = ref(320)
const segments = ref(1)
const displacementCm = ref(2.0)

const kEff = computed(() => computeCutSpringConstant(kBase.value, segments.value))
const hooke = computed(() => computeHookesLaw(kEff.value, displacementCm.value / 100))
const eqStretch = computed(() => computeVerticalEquilibriumStretch(1.0, kEff.value) * 100)

// Build zigzag spring SVG path from x=40 to endX
const endX = computed(() => 190 + displacementCm.value * 16)
const springPath = computed(() => {
  const start = 40
  const len = Math.max(40, endX.value - start)
  const coils = 10
  const step = len / (coils * 2)
  let d = `M ${start} 90`
  for (let i = 1; i < coils * 2; i++) {
    const x = start + i * step
    const y = i % 2 === 1 ? 74 : 106
    d += ` L ${x.toFixed(1)} ${y}`
  }
  d += ` L ${endX.value.toFixed(1)} 90`
  return d
})

function mark() {
  emit('complete')
}

function resetDefaults() {
  kBase.value = 320
  segments.value = 1
  displacementCm.value = 2.0
}
</script>

<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            虎克定律與理想彈簧實驗台：Fₓ = −kx
          </h2>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            拉動或壓縮彈簧，並試著將彈簧「剪短成多段」，觀察勁度常數 k 如何成倍變硬。
          </p>
        </div>
        <UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs" class="self-start sm:self-auto shrink-0" @click="resetDefaults">
          重設預設值
        </UButton>
      </div>

      <div class="rounded-xl border-l-4 border-indigo-400 bg-indigo-50/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-indigo-950/35 dark:text-slate-300">
        <div class="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          背景故事 · 輪胎氣壓計與剪短變硬的彈簧
        </div>
        量測胎壓時，氣體把彈簧壓縮得越多，讀數就越高——這就是虎克定律的線形比例。有趣的是，把同一條均勻彈簧對半剪開，剩下的半段在相同拉力下只會伸長一半，代表它變得<strong>硬兩倍（k → 2k）</strong>！
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6 items-center">
        <div class="min-w-0 space-y-3 lg:col-span-5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>原始彈簧常數 k</span>
              <span class="font-mono text-indigo-700 dark:text-indigo-300">{{ kBase }} N/m</span>
            </div>
            <input v-model.number="kBase" type="range" min="100" max="600" step="20" class="phys-slider" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>切分等份數 N（取 1 小段）</span>
              <span class="font-mono text-amber-700 dark:text-amber-300">{{ segments }} 段（k_eff = {{ kEff }} N/m）</span>
            </div>
            <input v-model.number="segments" type="range" min="1" max="4" step="1" class="phys-slider-amber" @input="mark">
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-semibold">
              <span>位移 x（正＝拉伸，負＝壓縮）</span>
              <span class="font-mono text-emerald-700 dark:text-emerald-300">{{ displacementCm.toFixed(1) }} cm</span>
            </div>
            <input v-model.number="displacementCm" type="range" min="-5" max="5" step="0.2" class="phys-slider-emerald" @input="mark">
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div class="rounded-xl bg-indigo-50/60 border border-indigo-200 p-3 dark:bg-indigo-950/35 dark:border-indigo-900">
              <div class="text-[11px] text-indigo-700 dark:text-indigo-300">施加外力 F_app</div>
              <div class="font-mono text-base font-bold">{{ hooke.appliedForce.toFixed(1) }} N</div>
            </div>
            <div class="rounded-xl bg-rose-50/60 border border-rose-200 p-3 dark:bg-rose-950/30 dark:border-rose-900">
              <div class="text-[11px] text-rose-700 dark:text-rose-300">恢復力 Fₓ = −kx</div>
              <div class="font-mono text-base font-bold">{{ hooke.restoringForce.toFixed(1) }} N</div>
            </div>
          </div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400">
            若改為鉛直掛 1.0 kg 重物，靜平衡伸長量 d₀ = mg/k_eff ≈ <strong class="font-mono">{{ eqStretch.toFixed(2) }} cm</strong>。
          </p>
        </div>

        <div class="min-w-0 lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
          <svg viewBox="0 0 380 175" class="w-full h-auto max-w-full select-none">
            <line x1="40" y1="45" x2="40" y2="135" stroke="var(--phys-svg-axis)" stroke-width="5" />
            <line x1="190" y1="40" x2="190" y2="140" stroke="var(--phys-svg-muted)" stroke-dasharray="4 3" />
            <text x="190" y="32" text-anchor="middle" font-size="10" fill="var(--phys-svg-muted)">平衡點 x = 0</text>
            <path :d="springPath" fill="none" stroke="#4f46e5" stroke-width="3" stroke-linejoin="round" />
            <rect :x="endX" y="66" width="44" height="48" rx="6" fill="var(--phys-svg-area-amber)" stroke="#d97706" stroke-width="2.5" />
            <text :x="endX + 22" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="var(--phys-svg-amber-text)">m</text>
            <text x="190" y="160" text-anchor="middle" font-size="11" font-weight="600" fill="var(--phys-svg-text)">
              {{ displacementCm > 0 ? '拉伸 → 恢復力向左拉回 (−x)' : displacementCm < 0 ? '壓縮 → 恢復力向右推回 (+x)' : '位於平衡點，恢復力為 0' }}
            </text>
          </svg>
        </div>
      </div>
    </section>
  </div>
</template>
